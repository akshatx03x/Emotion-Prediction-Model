import { Navbar } from "@/components/Navbar";
import { EmotionAnalyzer } from "@/components/EmotionAnalyzer";
import { ModelArchitecture } from "@/components/ModelArchitecture";
import { ArrowRight, Check } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#090a0f] text-slate-100">
      {/* Navigation */}
      <Navbar />

      <main className="flex-1">
        {/* Sleek Dark Hero Section (Viedoc layout) */}
        <section className="relative px-6 pt-16 pb-16 sm:pt-24 sm:pb-20 lg:px-8 border-b border-slate-800/80">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Heading & Description */}
              <div className="lg:col-span-6 space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                  Understand the emotion behind every sentence.
                </h1>

                <p className="text-lg sm:text-xl text-slate-400 leading-relaxed max-w-xl">
                  A simple and accurate tool to analyze your text and instantly uncover feelings of Joy, Sadness, Anger, Fear, Love, or Surprise.
                </p>

                {/* Main Action Button */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#analyzer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-base font-semibold text-slate-950 shadow-md hover:bg-slate-200 transition-all active:scale-[0.98]"
                  >
                    <span>Get started now</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href="#analyzer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#12151e] px-7 py-3.5 text-base font-medium text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
                  >
                    <span>Test sample text</span>
                  </a>
                </div>

                {/* Friendly benefits */}
                <div className="flex items-center gap-6 pt-4 text-sm text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Real-time response</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>6 core emotions</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Free to use</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Clean Monitor Window Preview */}
              <div className="lg:col-span-6">
                <div className="relative mx-auto rounded-3xl border border-slate-800 bg-[#12151e] p-5 sm:p-7 shadow-2xl shadow-black/50">
                  {/* Window Controls */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3.5 mb-5">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-slate-700" />
                      <div className="h-3 w-3 rounded-full bg-slate-700" />
                      <div className="h-3 w-3 rounded-full bg-slate-700" />
                    </div>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Live Preview
                    </span>
                    <span className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                      Active
                    </span>
                  </div>

                  {/* Clean Example Output */}
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-[#090a0f] p-4 border border-slate-800">
                      <span className="text-xs font-medium text-slate-400">
                        Input sentence:
                      </span>
                      <p className="mt-1 text-sm font-semibold text-white">
                        &ldquo;I am feeling really happy and joyful today after receiving the great news!&rdquo;
                      </p>
                    </div>

                    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                            Detected Emotion
                          </span>
                          <h3 className="text-2xl font-bold text-white capitalize mt-0.5">
                            Joy
                          </h3>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-medium text-slate-400">Confidence</span>
                          <div className="text-2xl font-bold text-white">98.1%</div>
                        </div>
                      </div>

                      <div className="mt-3.5 h-2 w-full rounded-full bg-emerald-950 overflow-hidden">
                        <div className="h-full rounded-full bg-emerald-500 w-[98.1%]" />
                      </div>
                    </div>

                    <a
                      href="#analyzer"
                      className="block text-center rounded-xl bg-slate-800 hover:bg-slate-700 text-white py-3 text-sm font-semibold transition-colors"
                    >
                      Try with your own sentence below &darr;
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Emotion Categories Bar */}
        <div className="border-b border-slate-800/80 bg-[#0c0e14] py-6 px-6">
          <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-around gap-4 text-center">
            <span className="text-sm font-semibold text-slate-300">Joy</span>
            <span className="text-slate-600">•</span>
            <span className="text-sm font-semibold text-slate-300">Sadness</span>
            <span className="text-slate-600">•</span>
            <span className="text-sm font-semibold text-slate-300">Anger</span>
            <span className="text-slate-600">•</span>
            <span className="text-sm font-semibold text-slate-300">Fear</span>
            <span className="text-slate-600">•</span>
            <span className="text-sm font-semibold text-slate-300">Love</span>
            <span className="text-slate-600">•</span>
            <span className="text-sm font-semibold text-slate-300">Surprise</span>
          </div>
        </div>

        {/* Interactive Text Analyzer */}
        <EmotionAnalyzer />

        {/* How It Works & Information */}
        <ModelArchitecture />
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-slate-800/80 bg-[#090a0f] py-10 text-sm text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-2 font-semibold text-white">
            <span>emotion</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
            <span className="text-slate-500 font-normal">| Text Analysis Platform</span>
          </div>

          <div className="text-sm text-slate-500">
            Natural Language Processing Emotion Classifier
          </div>
        </div>
      </footer>
    </div>
  );
}
