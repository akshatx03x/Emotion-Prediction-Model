import joblib
import string

artifact = joblib.load('emotion_model.pkl')
model = artifact['model']
vectorizer = artifact['vectorizer']
labels = artifact['emotion_labels']
stopwords = artifact['stopwords']

print(f"Loaded artifact successfully.")
print(f"Labels mapping: {labels}")

def preprocess(text: str) -> str:
    # 1. Lowercase
    text = text.lower()
    # 2. Remove punctuation
    text = text.translate(str.maketrans('', '', string.punctuation))
    # 3. Remove numbers
    text = ''.join([c for c in text if not c.isdigit()])
    # 4. Remove emojis (keep ascii)
    text = ''.join([c for c in text if c.isascii()])
    # 5. Remove stopwords
    words = text.split()
    cleaned = [w for w in words if w not in stopwords]
    return ' '.join(cleaned)

test_sentences = [
    "I am feeling really happy and joyful today!",
    "I feel so sad and depressed, everything is falling apart.",
    "I am furious and outraged by this terrible treatment!",
    "I love you so much, you mean the world to me.",
    "I was so terrified and scared when the lights went out.",
    "What a sudden and unexpected surprise, I cannot believe it!"
]

for s in test_sentences:
    cleaned = preprocess(s)
    vec = vectorizer.transform([cleaned])
    probs = model.predict_proba(vec)[0]
    pred_idx = model.predict(vec)[0]
    pred_label = labels[pred_idx]
    confidence = round(probs[pred_idx] * 100, 2)
    all_probs = {labels[i]: round(probs[i] * 100, 2) for i in range(len(probs))}
    print(f"Text: {s}")
    print(f"Prediction: {pred_label} ({confidence}%)")
    print(f"All scores: {all_probs}\n")

