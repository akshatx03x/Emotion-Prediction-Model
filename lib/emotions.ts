import {
  Smile,
  Frown,
  Flame,
  Shield,
  Heart,
  AlertCircle,
  LucideIcon
} from "lucide-react";

export type EmotionType = "joy" | "sadness" | "anger" | "fear" | "love" | "surprise";

export interface EmotionMeta {
  key: EmotionType;
  label: string;
  icon: LucideIcon;
  badgeBg: string;
  badgeText: string;
  barColor: string;
  cardBorder: string;
  description: string;
}

export const EMOTIONS: Record<EmotionType, EmotionMeta> = {
  joy: {
    key: "joy",
    label: "Joy",
    icon: Smile,
    badgeBg: "bg-emerald-500/10 border-emerald-500/30",
    badgeText: "text-emerald-400",
    barColor: "bg-emerald-500",
    cardBorder: "border-emerald-500/30",
    description: "Happiness, celebration, satisfaction, and delight."
  },
  sadness: {
    key: "sadness",
    label: "Sadness",
    icon: Frown,
    badgeBg: "bg-sky-500/10 border-sky-500/30",
    badgeText: "text-sky-400",
    barColor: "bg-sky-500",
    cardBorder: "border-sky-500/30",
    description: "Sorrow, heartbreak, grief, and feeling down."
  },
  anger: {
    key: "anger",
    label: "Anger",
    icon: Flame,
    badgeBg: "bg-rose-500/10 border-rose-500/30",
    badgeText: "text-rose-400",
    barColor: "bg-rose-500",
    cardBorder: "border-rose-500/30",
    description: "Frustration, outrage, irritation, and fury."
  },
  fear: {
    key: "fear",
    label: "Fear",
    icon: Shield,
    badgeBg: "bg-purple-500/10 border-purple-500/30",
    badgeText: "text-purple-400",
    barColor: "bg-purple-500",
    cardBorder: "border-purple-500/30",
    description: "Anxiety, terror, dread, and apprehension."
  },
  love: {
    key: "love",
    label: "Love",
    icon: Heart,
    badgeBg: "bg-pink-500/10 border-pink-500/30",
    badgeText: "text-pink-400",
    barColor: "bg-pink-500",
    cardBorder: "border-pink-500/30",
    description: "Affection, romantic warmth, adoration, and care."
  },
  surprise: {
    key: "surprise",
    label: "Surprise",
    icon: AlertCircle,
    badgeBg: "bg-amber-500/10 border-amber-500/30",
    badgeText: "text-amber-400",
    barColor: "bg-amber-500",
    cardBorder: "border-amber-500/30",
    description: "Astonishment, unexpected discovery, and shock."
  }
};

export const SAMPLE_PROMPTS = [
  {
    emotion: "joy",
    text: "I am feeling really happy and joyful today after receiving the great news!"
  },
  {
    emotion: "sadness",
    text: "I feel so lonely and heartbroken, like nothing will ever be the same again."
  },
  {
    emotion: "anger",
    text: "I am absolutely furious and disgusted with how unfairly we were treated!"
  },
  {
    emotion: "fear",
    text: "I feel terrified and anxious about what might happen next in the darkness."
  },
  {
    emotion: "love",
    text: "You mean everything to me, and my heart feels so warm and sweet with you."
  },
  {
    emotion: "surprise",
    text: "I was completely stunned and astonished, I never saw that coming at all!"
  }
];
