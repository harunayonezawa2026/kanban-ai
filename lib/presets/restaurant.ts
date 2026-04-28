import type { Preset } from "./types";

export const restaurant: Preset = {
  industry: "restaurant",
  industryLabel: "飲食店",
  theme: {
    primary: "#8B2E2E",
    accent: "#D4A24C",
    bg: "#FFF8F0",
    text: "#2A1A0F",
    fontFamily: "'Noto Serif JP', serif",
  },
  hero: {
    title: "心がほどける、ひと皿を。",
    subtitle: "地元の食材と、丁寧な仕込み。日々のごはんを、特別に。",
    ctaLabel: "ご予約・お問い合わせ",
  },
  about: {
    heading: "お店について",
    body: "毎朝、市場で仕入れた旬の食材を、料理人が一つひとつ手仕事で仕上げます。落ち着いた店内で、ご家族やご友人とゆっくりお食事をお楽しみください。",
  },
  services: {
    heading: "お品書き",
    items: [
      { name: "本日のおまかせ定食", description: "旬の食材を使った日替わりの一汁三菜", price: "1,200円" },
      { name: "季節のコース", description: "前菜・主菜・甘味の3品", price: "3,500円" },
      { name: "貸切プラン", description: "10名様〜、要予約", price: "応相談" },
    ],
  },
  reviews: {
    heading: "お客さまの声",
    items: [
      { stars: 5, text: "丁寧な料理と落ち着いた雰囲気が最高でした。", author: "K.S 様" },
      { stars: 5, text: "お店の方の対応が温かくて、また伺いたくなります。", author: "M.T 様" },
      { stars: 4, text: "季節ごとに通っています。今回もおいしかったです。", author: "Y.N 様" },
    ],
  },
  contact: {
    heading: "ご予約・アクセス",
    phone: "03-XXXX-XXXX",
    address: "東京都港区〇〇 1-2-3",
    hours: "11:30〜14:00 / 17:30〜22:00（日曜定休）",
  },
  footer: {
    copy: "© 2026 お店の名前",
  },
};
