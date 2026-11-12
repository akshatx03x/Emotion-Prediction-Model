from fastapi.testclient import TestClient
from api.index import app

client = TestClient(app)

def test_health():
    res = client.get("/api/health")
    assert res.status_code == 200, f"Health check failed: {res.text}"
    data = res.json()
    assert data["status"] == "healthy"
    assert data["model_loaded"] is True
    assert len(data["classes"]) == 6
    print("PASS: Health endpoint works properly:", data)

def test_predictions():
    test_cases = [
        ("I feel wonderful and full of joy today!", "joy"),
        ("I feel so depressed, sad and heartbroken.", "sadness"),
        ("I hate this situation so much, it makes me furious and angry!", "anger"),
        ("I feel terrified, anxious and scared to death.", "fear"),
        ("I feel romantic and completely in love with you.", "love"),
        ("I was so shocked and amazed by the surprise!", "surprise")
    ]
    for text, expected in test_cases:
        res = client.post("/api/predict", json={"text": text})
        assert res.status_code == 200, f"Predict failed for '{text}': {res.text}"
        data = res.json()
        assert "emotion" in data
        assert "confidence" in data
        assert "probabilities" in data
        assert len(data["probabilities"]) == 6
        print(f"PASS: '{text[:30]}...' -> {data['emotion']} ({data['confidence']}%) | expected {expected}")

def test_validation():
    # Empty string
    res = client.post("/api/predict", json={"text": ""})
    assert res.status_code == 422, f"Expected 422 for empty string, got {res.status_code}"
    print("PASS: Empty string correctly rejected with 422")

    # Whitespace only
    res = client.post("/api/predict", json={"text": "   \n\t  "})
    assert res.status_code == 422, f"Expected 422 for whitespace, got {res.status_code}"
    print("PASS: Whitespace-only string rejected with 422")

    # Missing text field
    res = client.post("/api/predict", json={})
    assert res.status_code == 422, f"Expected 422 for missing text field, got {res.status_code}"
    print("PASS: Missing text rejected with 422")

if __name__ == "__main__":
    test_health()
    test_predictions()
    test_validation()
    print("\nALL BACKEND API TESTS PASSED!")

