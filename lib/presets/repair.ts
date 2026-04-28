import type { Preset } from "./types";

export const repair: Preset = {
  industry: "repair",
  industryLabel: "修理・施工",
  theme: {
    primary: "#1F3A5F",
    accent: "#E8A33D",
    bg: "#F5F6F8",
    text: "#1A2333",
    fontFamily: "'Noto Sans JP', sans-serif",
  },
  hero: {
    title: "雨漏り・水まわり、その日のうちに。",
    subtitle: "創業20年の地域密着。見積無料・夜間対応・追加料金なし。",
    ctaLabel: "無料見積もりを依頼",
  },
  about: {
    heading: "私たちについて",
    body: "地域のお宅を一軒一軒ていねいに直してきました。経験豊富な職人が現場を確認し、必要な工事だけを、わかりやすい料金でご提案します。営業電話はいたしません。",
  },
  services: {
    heading: "対応工事",
    items: [
      { name: "屋根修理・葺き替え", description: "瓦・スレート・板金すべて対応", price: "見積無料" },
      { name: "雨漏り調査・補修", description: "原因特定→部分補修まで一括対応", price: "調査15,000円〜" },
      { name: "外壁塗装・補修", description: "10年保証付き、足場込み", price: "応相談" },
    ],
  },
  reviews: {
    heading: "お客さまの声",
    items: [
      { stars: 5, text: "他社の半額で、仕上がりもきれい。助かりました。", author: "S様（戸建て）" },
      { stars: 5, text: "雨の日にすぐ来てくれて、対応が誠実でした。", author: "T様（マンション）" },
      { stars: 4, text: "見積もりが明瞭で安心して任せられました。", author: "M様（戸建て）" },
    ],
  },
  contact: {
    heading: "お問い合わせ",
    phone: "0120-XXX-XXX",
    address: "東京都〇〇区 7-8-9",
    hours: "8:00〜20:00（年中無休）",
  },
  footer: {
    copy: "© 2026 屋号・社名",
  },
};
