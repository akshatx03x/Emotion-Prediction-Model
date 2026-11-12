import os
import string
import joblib
from typing import Dict, Any, Optional
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator

# ---------------------------------------------------------
# App Initialization & CORS
# ---------------------------------------------------------
app = FastAPI(
    title="Emotion AI Inference API",
    description="NLP Emotion Classification API powered by Logistic Regression + CountVectorizer",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------
# Model Loading & Global State
# ---------------------------------------------------------
MODEL_PATH = os.path.join(os.path.dirname(__file__), "emotion_model.pkl")
if not os.path.exists(MODEL_PATH):
    # Fallback to root level if deployed in a flat structure
    MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "emotion_model.pkl")

model = None
vectorizer = None
emotion_labels = {}
stopwords_set = set()

def load_artifacts():
    global model, vectorizer, emotion_labels, stopwords_set
    if not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(f"Model artifact not found at {MODEL_PATH}")
    
    artifact = joblib.load(MODEL_PATH)
    model = artifact["model"]
    vectorizer = artifact["vectorizer"]
    emotion_labels = artifact["emotion_labels"]
    stopwords_set = artifact.get("stopwords", set())
    print(f"Artifacts successfully loaded from {MODEL_PATH}")
    print(f"Labels mapping: {emotion_labels}")

try:
    load_artifacts()
except Exception as e:
    print(f"Warning: Failed to load model artifacts on import: {e}")

# ---------------------------------------------------------
# Preprocessing Logic (Exact Notebook Pipeline)
# ---------------------------------------------------------
def preprocess_text(text: str) -> str:
    """
    Applies the exact preprocessing steps from NLP_with_export_cell.ipynb:
    1. Lowercasing
    2. Punctuation removal (string.punctuation)
    3. Number removal
    4. Emoji removal (keep only ASCII characters)
    5. Stopwords removal (using the exact stopwords set saved in the model artifact)
    """
    # 1. Lowercase
    txt = text.lower()
    
    # 2. Remove punctuation
    txt = txt.translate(str.maketrans("", "", string.punctuation))
    
    # 3. Remove digits
    txt = "".join([c for c in txt if not c.isdigit()])
    
    # 4. Remove emojis (keep ascii)
    txt = "".join([c for c in txt if c.isascii()])
    
    # 5. Remove stopwords
    words = txt.split()
    cleaned = [w for w in words if w not in stopwords_set]
    
    # If all tokens were stopwords (e.g. "I am so"), keep original words to prevent empty input
    if not cleaned and words:
        return " ".join(words)
        
    return " ".join(cleaned)

# ---------------------------------------------------------
# Request & Response Schemas
# ---------------------------------------------------------
class PredictRequest(BaseModel):
    text: str = Field(..., description="Raw text to classify for emotion", min_length=1, max_length=5000)

    @field_validator("text")
    def text_must_not_be_blank(cls, v: str) -> str:
        stripped = v.strip()
        if not stripped:
            raise ValueError("Text input cannot be empty or whitespace only")
        return stripped

class PredictResponse(BaseModel):
    emotion: str
    confidence: float
    probabilities: Dict[str, float]
    cleaned_text: str

class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    model_type: str
    classes: Dict[int, str]
    vocabulary_size: int

# ---------------------------------------------------------
# Routes (Handling both /api/... and /... for Vercel rewrites)
# ---------------------------------------------------------
@app.get("/api/health", response_model=HealthResponse)
@app.get("/health", response_model=HealthResponse)
def health_check():
    is_loaded = model is not None and vectorizer is not None
    return HealthResponse(
        status="healthy" if is_loaded else "degraded",
        model_loaded=is_loaded,
        model_type="LogisticRegression + CountVectorizer",
        classes=emotion_labels if is_loaded else {},
        vocabulary_size=len(getattr(vectorizer, "vocabulary_", {})) if is_loaded else 0
    )

@app.post("/api/predict", response_model=PredictResponse)
@app.post("/predict", response_model=PredictResponse)
def predict_emotion(request: PredictRequest):
    if model is None or vectorizer is None:
        try:
            load_artifacts()
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail=f"Model artifact is not available: {str(e)}"
            )

    try:
        raw_text = request.text
        cleaned = preprocess_text(raw_text)

        # Handle edge case where input contains no alphanumeric characters
        if not cleaned.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Text does not contain any valid alphanumeric words for classification"
            )

        # Vectorize using saved CountVectorizer
        vec = vectorizer.transform([cleaned])

        # Get probabilities via predict_proba
        probabilities_array = model.predict_proba(vec)[0]
        predicted_idx = int(model.predict(vec)[0])
        predicted_label = emotion_labels.get(predicted_idx, "unknown")
        confidence = round(float(probabilities_array[predicted_idx]) * 100, 2)

        # Build full probability distribution across all 6 classes
        all_probabilities = {
            emotion_labels.get(i, f"class_{i}"): round(float(prob) * 100, 2)
            for i, prob in enumerate(probabilities_array)
        }

        return PredictResponse(
            emotion=predicted_label,
            confidence=confidence,
            probabilities=all_probabilities,
            cleaned_text=cleaned
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Prediction error: {str(e)}"
        )

