import type { Preset } from "./types";

export const beauty: Preset = {
  industry: "beauty",
  industryLabel: "美容・サロン",
  theme: {
    primary: "#C7A2B5",
    accent: "#A88FA8",
    bg: "#FBF6F4",
    text: "#3D2A35",
    fontFamily: "'Noto Sans JP', sans-serif",
  },
  hero: {
    title: "あなただけの、ととのう時間。",
    subtitle: "髪・肌・心まで。日常を少しだけ、上向きに。",
    ctaLabel: "ご予約はこちら",
  },
  about: {
    heading: "サロンについて",
    body: "完全予約制のプライベートサロン。お一人おひとりのお悩みやライフスタイルに寄り添い、無理のない美容習慣を一緒に作っていきます。",
  },
  services: {
    heading: "メニュー",
    items: [
      { name: "カット＋トリートメント", description: "毛先まで潤う、人気No.1メニュー", price: "8,800円" },
      { name: "フェイシャルケア", description: "60分のリラクゼーション施術", price: "12,000円" },
      { name: "結婚式ヘアメイク", description: "前日リハーサル付き", price: "応相談" },
    ],
  },
  reviews: {
    heading: "お客さまの声",
    items: [
      { stars: 5, text: "髪質が変わったと家族にも言われました。", author: "A.K 様" },
      { stars: 5, text: "雰囲気が落ち着いていて、毎月通うのが楽しみです。", author: "R.O 様" },
      { stars: 5, text: "悩みをじっくり聞いてくださって安心しました。", author: "S.M 様" },
    ],
  },
  contact: {
    heading: "ご予約・アクセス",
    phone: "03-XXXX-XXXX",
    address: "東京都港区〇〇 4-5-6",
    hours: "10:00〜19:00（火曜定休）",
  },
  footer: {
    copy: "© 2026 サロンの名前",
  },
};
