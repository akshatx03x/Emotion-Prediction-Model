"use client";

import React from "react";
import { EMOTIONS, EmotionType } from "@/lib/emotions";
import { PredictResponse } from "@/lib/api";
import { CheckCircle2, BarChart2 } from "lucide-react";

interface PredictionResultProps {
  result: PredictResponse;
  originalText: string;
}

export function PredictionResult({ result, originalText }: PredictionResultProps) {
  const emotionKey = (result.emotion?.toLowerCase() || "joy") as EmotionType;
  const meta = EMOTIONS[emotionKey] || EMOTIONS.joy;
  const EmotionIcon = meta.icon;

  const sortedProbabilities = Object.entries(result.probabilities || {})
    .map(([key, val]) => ({
      key: key.toLowerCase() as EmotionType,
      value: val,
      meta: EMOTIONS[key.toLowerCase() as EmotionType] || EMOTIONS.joy,
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="space-y-6 pt-4">
      {/* Primary Result Banner */}
      <div className={`rounded-2xl border p-6 sm:p-7 ${meta.badgeBg} transition-all`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#090a0f] border border-slate-700/60 shadow-sm text-white">
              <EmotionIcon className="h-7 w-7" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Detected Emotion
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/90 px-2.5 py-0.5 text-xs font-medium text-slate-300 border border-slate-700/60">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  Primary Match
                </span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight text-white capitalize mt-1">
                {meta.label}
              </h3>
              <p className="text-sm text-slate-300 mt-1 max-w-md">
                {meta.description}
              </p>
            </div>
          </div>

          {/* Confidence Meter */}
          <div className="sm:text-right rounded-xl bg-[#090a0f] p-4 border border-slate-800 shadow-xs">
            <div className="text-xs font-medium text-slate-400">
              Model Confidence
            </div>
            <div className="text-3xl font-bold text-white mt-0.5">
              {result.confidence.toFixed(1)}%
            </div>
            <div className="mt-2 h-2 w-full sm:w-40 rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full ${meta.barColor} transition-all duration-700`}
                style={{ width: `${Math.min(100, Math.max(0, result.confidence))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Probability Distribution & Preprocessing Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Probability Bars (7 cols) */}
        <div className="md:col-span-7 rounded-2xl border border-slate-800 bg-[#12151e] p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <BarChart2 className="h-5 w-5 text-slate-400" />
              <h4 className="text-base font-semibold text-white">
                Probability Breakdown
              </h4>
            </div>
            <span className="text-xs text-slate-400">
              All 6 Classes
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {sortedProbabilities.map((item) => {
              const ItemIcon = item.meta.icon;
              const isTop = item.key === emotionKey;

              return (
                <div key={item.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <ItemIcon className="h-4 w-4 text-slate-400" />
                      <span className={`capitalize ${isTop ? "font-bold text-white" : "font-medium text-slate-300"}`}>
                        {item.meta.label}
                      </span>
                      {isTop && (
                        <span className="rounded-full bg-slate-800 text-slate-200 px-2 py-0.5 text-[11px] font-semibold border border-slate-700">
                          Top
                        </span>
                      )}
                    </div>
                    <span className="font-semibold text-white">
                      {item.value.toFixed(1)}%
                    </span>
                  </div>

                  <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isTop ? item.meta.barColor : "bg-slate-600"
                      }`}
                      style={{ width: `${Math.min(100, Math.max(0, item.value))}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* NLP Text Comparison (5 cols) */}
        <div className="md:col-span-5 rounded-2xl border border-slate-800 bg-[#12151e] p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h4 className="text-base font-semibold text-white border-b border-slate-800 pb-4">
              Text Transformation
            </h4>

            <div className="mt-4 space-y-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Original Sentence
                </span>
                <p className="mt-1.5 rounded-xl border border-slate-800 bg-[#090a0f] p-3.5 text-sm text-slate-200 leading-relaxed">
                  &ldquo;{originalText}&rdquo;
                </p>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Cleaned &amp; Vectorized Words
                </span>
                <p className="mt-1.5 rounded-xl border border-slate-800 bg-[#090a0f] p-3.5 text-sm text-emerald-300 leading-relaxed font-mono">
                  {result.cleaned_text || "(raw tokens preserved)"}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-[#090a0f] border border-slate-800 p-3 text-xs text-slate-400">
            <strong>Preprocessing:</strong> Lowercased, stripped punctuation &amp; numbers, removed non-ASCII, and filtered through 198 embedded stopwords.
          </div>
        </div>
      </div>
    </div>
  );
}
