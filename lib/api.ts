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

export function formatConfidence(score: number): string {
  if (typeof score !== "number" || isNaN(score)) return "0.0%";
  return `${Math.min(100, Math.max(0, score)).toFixed(1)}%`;
}

export async function fetchHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch("/api/health", {
      method: "GET",
      headers: {
        "Accept": "application/json",
      },
      signal: signal || controller.signal,
      cache: "no-store",
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ detail: "Health check failed" }));
      throw new ApiError(errorData.detail || "Health check failed", res.status);
    }

    return res.json();
  } catch (err: any) {
    if (err.name === "AbortError") {
      throw new ApiError("Health check request timed out.", 408);
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function predictEmotion(text: string, signal?: AbortSignal): Promise<PredictResponse> {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new ApiError("Please enter some text to analyze.", 400);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch("/api/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({ text: trimmed }),
      signal: signal || controller.signal,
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
  } catch (err: any) {
    if (err.name === "AbortError") {
      throw new ApiError("Prediction request timed out. Please try again.", 408);
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}
