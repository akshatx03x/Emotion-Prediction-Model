"use client";

import React from "react";
import { EMOTIONS, EmotionType } from "@/lib/emotions";
import { MessageCircle, BarChart3, Check } from "lucide-react";

export function ModelArchitecture() {
  const emotionKeys = Object.keys(EMOTIONS) as EmotionType[];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16" id="about">
      {/* Section Title */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          How emotion classification works
        </h2>
        <p className="mt-3 text-base sm:text-lg text-slate-400 leading-relaxed">
          Trained on thousands of real-world sentences to accurately identify nuanced emotional patterns.
        </p>
      </div>

      {/* 3 Benefit / Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="rounded-3xl border border-slate-800 bg-[#12151e] p-8 shadow-xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#090a0f] border border-slate-800 text-white mb-5">
            <MessageCircle className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Text Preprocessing</h3>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Every input is cleaned and normalized by removing punctuation, digits, and noise words to focus on meaningful sentiment.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-[#12151e] p-8 shadow-xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#090a0f] border border-slate-800 text-white mb-5">
            <BarChart3 className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Probability Scoring</h3>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Instead of a simple guess, the system evaluates all six emotions and provides exact confidence percentages for each.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-[#12151e] p-8 shadow-xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#090a0f] border border-slate-800 text-white mb-5">
            <Check className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Instant Classification</h3>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Calculated within milliseconds directly in memory, delivering instant feedback right as you type or paste sentences.
          </p>
        </div>
      </div>

      {/* 6 Supported Emotion Cards */}
      <div id="emotions" className="rounded-3xl border border-slate-800 bg-[#12151e] p-8 sm:p-12 shadow-xs">
        <div className="max-w-xl mb-8">
          <h3 className="text-2xl font-bold text-white">
            Six Supported Emotions
          </h3>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            Our model accurately differentiates between six distinct emotional expressions:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {emotionKeys.map((key) => {
            const meta = EMOTIONS[key];
            const Icon = meta.icon;

            return (
              <div
                key={key}
                className="flex items-start gap-4 rounded-2xl border border-slate-800/90 bg-[#090a0f] p-5 transition-all hover:border-slate-700"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#12151e] border border-slate-800 shadow-2xs">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white capitalize">
                    {meta.label}
                  </h4>
                  <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                    {meta.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
