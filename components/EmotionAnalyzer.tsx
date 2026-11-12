"use client";

import React, { useState } from "react";
import {
  RotateCcw,
  AlertCircle,
  Loader2,
  ArrowRight,
  MessageSquare
} from "lucide-react";
import { predictEmotion, PredictResponse, ApiError } from "@/lib/api";
import { SAMPLE_PROMPTS } from "@/lib/emotions";
import { PredictionResult } from "@/components/PredictionResult";

export function EmotionAnalyzer() {
  const [inputText, setInputText] = useState("");
  const [analyzedText, setAnalyzedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictResponse | null>(null);

  const characterCount = inputText.length;
  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
  const maxCharacters = 1000;

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const trimmed = inputText.trim();
    if (!trimmed) {
      setError("Please enter a sentence before analyzing.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const data = await predictEmotion(trimmed);
      setResult(data);
      setAnalyzedText(trimmed);
    } catch (err: any) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Unable to connect to the classification service.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInputText("");
    setError(null);
  };

  const handleSelectSample = (sample: string) => {
    setInputText(sample);
    setError(null);
  };

  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 py-12" id="analyzer">
      {/* Analyzer Card */}
      <div className="rounded-3xl border border-slate-800 bg-[#12151e] p-6 sm:p-10 shadow-2xl shadow-black/40">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#090a0f] border border-slate-800 text-white">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                Text Emotion Analyzer
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Enter any sentence or choose an example below to evaluate its emotional tone.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-400 font-medium">
            <span>{wordCount} words</span>
            <span>•</span>
            <span>{characterCount}/{maxCharacters} chars</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleAnalyze} className="mt-6 space-y-5">
          <div>
            <label htmlFor="text-input" className="sr-only">
              Sentence to analyze
            </label>
            <textarea
              id="text-input"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Type or paste any sentence here (e.g. 'I am so excited and happy to share this milestone with everyone!')..."
              rows={4}
              maxLength={maxCharacters}
              disabled={loading}
              className="w-full resize-none rounded-2xl border border-slate-800 bg-[#090a0f] p-4 sm:p-5 text-base text-white placeholder-slate-500 transition-all focus:border-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-700 leading-relaxed disabled:opacity-60"
            />
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs sm:text-sm text-slate-400">
              Instant emotion detection powered by natural language processing
            </span>

            <div className="flex items-center gap-3 self-end sm:self-auto">
              {inputText && (
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-[#090a0f] px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:border-slate-700 transition-colors disabled:opacity-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Clear</span>
                </button>
              )}

              <button
                type="submit"
                disabled={loading || !inputText.trim()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-2.5 text-sm font-semibold text-slate-950 shadow-md hover:bg-slate-200 transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-slate-950" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <span>Analyze Emotion</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Error Alert */}
        {error && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-900/40 bg-rose-950/20 p-4 text-sm text-rose-300">
            <AlertCircle className="h-5 w-5 shrink-0 text-rose-400 mt-0.5" />
            <div className="flex-1 font-medium">{error}</div>
          </div>
        )}

        {/* Sample Sentences Chips */}
        <div className="mt-7 pt-5 border-t border-slate-800">
          <p className="text-xs sm:text-sm font-semibold text-slate-300 mb-3">
            Quick Examples:
          </p>
          <div className="flex flex-wrap gap-2.5">
            {SAMPLE_PROMPTS.map((sample) => (
              <button
                key={sample.emotion}
                type="button"
                onClick={() => handleSelectSample(sample.text)}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#090a0f] px-3.5 py-1.5 text-xs sm:text-sm text-slate-300 hover:text-white hover:border-slate-700 transition-all"
              >
                <span className="font-bold text-white capitalize">{sample.emotion}:</span>
                <span className="text-slate-400 truncate max-w-[200px] sm:max-w-xs">
                  &ldquo;{sample.text}&rdquo;
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Loading state indicator */}
      {loading && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-[#12151e] p-8 text-center shadow-sm">
          <Loader2 className="mx-auto h-6 w-6 animate-spin text-slate-300 mb-3" />
          <p className="text-sm font-semibold text-white">
            Processing sentence...
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Running tokenization, stopword removal, and computing class probabilities
          </p>
        </div>
      )}

      {/* Prediction Output */}
      {result && !loading && (
        <div className="mt-6">
          <PredictionResult result={result} originalText={analyzedText} />
        </div>
      )}
    </section>
  );
}
