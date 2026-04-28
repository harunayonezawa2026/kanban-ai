import type { Preset } from "./types";

export const school: Preset = {
  industry: "school",
  industryLabel: "教室・スクール",
  theme: {
    primary: "#2E6B8E",
    accent: "#F2B544",
    bg: "#F8FBFD",
    text: "#1F2D3A",
    fontFamily: "'Noto Sans JP', sans-serif",
  },
  hero: {
    title: "「できた！」が、毎週ふえる。",
    subtitle: "初心者から上級者まで。一人ひとりに合わせた少人数レッスン。",
    ctaLabel: "体験レッスンに申し込む",
  },
  about: {
    heading: "教室について",
    body: "「楽しく続けられること」を一番に考えた教室です。経験豊富な講師が、目標やペースに合わせてレッスンを組み立てます。まずは無料の体験レッスンへどうぞ。",
  },
  services: {
    heading: "コース",
    items: [
      { name: "個人レッスン", description: "月4回／1回60分", price: "12,000円/月" },
      { name: "グループレッスン", description: "月4回／1回90分／3〜5名", price: "8,000円/月" },
      { name: "体験レッスン", description: "初回限定、講師との相性を確認できます", price: "無料" },
    ],
  },
  reviews: {
    heading: "生徒さんの声",
    items: [
      { stars: 5, text: "子どもが自分から練習するようになりました。", author: "K.H 様（保護者）" },
      { stars: 5, text: "ゼロから始めて、半年で発表会に出られました。", author: "Y.S 様" },
      { stars: 5, text: "先生が褒め上手で、続けやすいです。", author: "M.A 様" },
    ],
  },
  contact: {
    heading: "教室案内・体験お申し込み",
    phone: "03-XXXX-XXXX",
    address: "東京都港区〇〇 10-11-12",
    hours: "平日 10:00〜21:00 / 土日 10:00〜18:00",
  },
  footer: {
    copy: "© 2026 教室の名前",
  },
};
