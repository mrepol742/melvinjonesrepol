export type Rarity = "sth" | "th" | "mainline";

export type HotWheel = {
  name: string;
  rarity: Rarity;
};

export const rarityMeta: Record<
  Rarity,
  { label: string; blurb: string; chip: string; glow: string; text: string }
> = {
  sth: {
    label: "STH",
    blurb: "The one you don't trade.",
    chip: "bg-amber-400 text-black border-amber-600",
    glow: "shadow-[0_0_80px_10px_rgba(251,191,36,0.55)]",
    text: "text-amber-500",
  },
  th: {
    label: "TH",
    blurb: "Hard to find. Easy to love.",
    chip: "bg-zinc-300 text-black border-zinc-500",
    glow: "shadow-[0_0_80px_10px_rgba(161,161,170,0.45)]",
    text: "text-zinc-400",
  },
  mainline: {
    label: "Mainline",
    blurb: "Mainline. Still a keeper.",
    chip: "bg-orange-600 text-orange-50 border-orange-800",
    glow: "shadow-[0_0_80px_10px_rgba(234,88,12,0.4)]",
    text: "text-orange-600",
  },
};

export const collection: HotWheel[] = [
  {
    name: "58 Impala",
    rarity: "th",
  },
  {
    name: "67 Chevy C10",
    rarity: "mainline",
  },
  {
    name: "70 Dodge Charger",
    rarity: "mainline",
  },
  {
    name: "72 Stingray Convertible",
    rarity: "mainline",
  },
  {
    name: "2023 Toyota Prius Prime",
    rarity: "mainline",
  },
  {
    name: "2024 Toyota Tacoma",
    rarity: "mainline",
  },
  {
    name: "Chevrolet Tri Five Terror",
    rarity: "mainline",
  },
  {
    name: "MBX Field Car",
    rarity: "mainline",
  },
  {
    name: "McLaren W1",
    rarity: "mainline",
  },
  {
    name: "Pagani Zonda R",
    rarity: "mainline",
  },
  {
    name: "Plymouth Barracuda",
    rarity: "mainline",
  },
  {
    name: "Porche 911 Carrera RS 2.7",
    rarity: "mainline",
  },
];
