export interface PredictResponse {
  emotion: string;
  confidence: number;
  probabilities: Record<string, number>;
  cleaned_text: string;
}

export interface HealthResponse {
  status: string;
  model_loaded: boolean;
  model_type: string;
  classes: Record<string, string>;
  vocabulary_size: number;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = "ApiError";
  }
}

export async function fetchHealth(): Promise<HealthResponse> {
  const res = await fetch("/api/health", {
    method: "GET",
    headers: {
      "Accept": "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ detail: "Health check failed" }));
    throw new ApiError(errorData.detail || "Health check failed", res.status);
  }

  return res.json();
}

export async function predictEmotion(text: string): Promise<PredictResponse> {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new ApiError("Please enter some text to analyze.", 400);
  }

  const res = await fetch("/api/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({ text: trimmed }),
  });

  if (!res.ok) {
    let message = "Prediction request failed.";
    try {
      const err = await res.json();
      if (err.detail) {
        if (Array.isArray(err.detail)) {
          message = err.detail.map((d: any) => d.msg || d).join(", ");
        } else {
          message = String(err.detail);
        }
      }
    } catch {
      message = `Server returned error (${res.status})`;
    }
    throw new ApiError(message, res.status);
  }

  return res.json();
}

