# Emotion AI — Production NLP Emotion Classification Platform

A production-ready NLP web application built with **Next.js 15 (App Router)** and **FastAPI**, serving an NLP model trained on multi-class emotional texts (88.97% test accuracy). The entire full-stack application is deployed as a single, unified deployment on **Vercel** with co-located Python Serverless Functions.

---

## 1. Project Architecture & Highlights

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Python 3.12, FastAPI, Scikit-learn (`1.6.1`), Joblib.
- **Deployment**: Single unified Vercel deployment with serverless Python functions under `/api/`.
- **Zero External AI APIs**: Uses the trained model artifact (`emotion_model.pkl`) directly.
- **Co-located**: Both Next.js frontend and FastAPI inference API run on the exact same domain.

```
emotion-ai/
├── app/
│   ├── layout.tsx              # Root HTML & theme wrapper
│   ├── page.tsx                # Clean hero & interactive analyzer
│   └── globals.css             # Tailwind & theme variables
├── api/
│   ├── index.py                # FastAPI inference server & health checks
│   └── emotion_model.pkl       # Trained ML artifacts (Model, Vectorizer, Stopwords)
├── components/
│   ├── Navbar.tsx              # Clean brand header and links
│   ├── EmotionAnalyzer.tsx     # Interactive input, presets, and validation
│   ├── PredictionResult.tsx    # Emotion card, meter, and probability distribution
│   └── ModelArchitecture.tsx   # Comprehensive ML specs & preprocessing pipeline
├── data/
│   └── README.md               # Dataset schema and documentation
├── lib/
│   ├── api.ts                  # Typed client for /api/predict and /api/health
│   ├── emotions.ts             # 6 emotion classes metadata, styling, and presets
│   └── utils.ts                # Tailwind merge helper
├── train.txt                   # Complete training dataset (16,000+ labeled rows)
├── requirements.txt            # Python dependencies for Vercel
├── .python-version             # Python version (3.12)
├── vercel.json                 # Vercel serverless function rewrites
├── next.config.ts              # Local dev proxy & production routing
└── package.json                # Node.js project manifest & scripts
```

---

## 2. Machine Learning Specifications

### Primary Model
- **Classifier**: `LogisticRegression(max_iter=1000)`
- **Feature Extractor**: `CountVectorizer()` (Bag of Words, 13,361 features)
- **Test Set Accuracy**: **~88.97%** (outperforming Multinomial Naive Bayes at 84% and TF-IDF at 78%)

### 6 Detected Emotion Classes
| Class ID | Emotion | Representative Characteristics |
|---|---|---|
| `0` | **Sadness** | Sorrow, grief, feeling low or defeated |
| `1` | **Anger** | Frustration, rage, resentment, hostility |
| `2` | **Love** | Romantic affection, tenderness, devotion |
| `3` | **Surprise** | Astonishment, amazement, shock |
| `4` | **Fear** | Terror, anxiety, dread, apprehension |
| `5` | **Joy** | Happiness, celebration, optimism, warmth |

### Deterministic Preprocessing Sequence
The inference pipeline mirrors the training notebook:
1. **Lowercasing**: `text.lower()`
2. **Punctuation Removal**: Strips all characters in `string.punctuation`
3. **Digit Removal**: Strips numeric characters
4. **Emoji / Non-ASCII Filtering**: Preserves ASCII characters
5. **Stopwords Removal**: Filters words against the exact 198 embedded NLTK stopwords set saved with the model artifact.

---

## 3. Local Development

### Prerequisites
- Node.js (v18+ or v22+)
- Python (3.10, 3.11, or 3.12+)

### Step 1: Install Dependencies
```bash
# Install frontend dependencies
npm install

# Install backend Python dependencies
pip install -r requirements.txt
```

### Step 2: Start the FastAPI Backend
```bash
# Runs the API server on port 8000
npm run dev:api
# Or: uvicorn api.index:app --reload --port 8000
```

### Step 3: Start the Next.js Frontend
In a second terminal window:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Next.js will automatically proxy all `/api/*` requests to FastAPI on `http://127.0.0.1:8000`.

---

## 4. API Reference & cURL Examples

### Health Check
```bash
curl -X GET "http://localhost:3000/api/health"
```
**Response**:
```json
{
  "status": "healthy",
  "model_loaded": true,
  "model_type": "LogisticRegression + CountVectorizer",
  "classes": {
    "0": "sadness",
    "1": "anger",
    "2": "love",
    "3": "surprise",
    "4": "fear",
    "5": "joy"
  },
  "vocabulary_size": 13361
}
```

### Emotion Prediction
```bash
curl -X POST "http://localhost:3000/api/predict" \
     -H "Content-Type: application/json" \
     -d '{"text": "I feel so grateful and happy today!"}'
```
**Response**:
```json
{
  "emotion": "joy",
  "confidence": 98.11,
  "probabilities": {
    "sadness": 0.8,
    "anger": 0.55,
    "love": 0.2,
    "surprise": 0.08,
    "fear": 0.27,
    "joy": 98.11
  },
  "cleaned_text": "feel grateful happy today"
}
```

---

## 5. Deployment on Vercel

The application is fully configured for zero-friction Vercel deployment:

1. Push your repository to **GitHub**:
   ```bash
   git init
   git add .
   git commit -m "feat: complete Emotion AI Next.js + FastAPI application"
   git remote add origin https://github.com/akshatx03x/Emotion-Prediction-Model.git
   git push -u origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new).
3. Import your GitHub repository.
4. Vercel will automatically detect **Next.js** as the frontend framework and `@vercel/python` for `api/index.py`.
5. No custom environment variables are required! Click **Deploy**.
6. Once deployed:
   - Frontend is available at `https://<your-project>.vercel.app/`
   - Inference API is live at `https://<your-project>.vercel.app/api/predict`
   - Health check is live at `https://<your-project>.vercel.app/api/health`
