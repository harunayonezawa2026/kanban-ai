"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { presets, industryKeys, type IndustryKey } from "@/lib/presets";

export default function CreatePage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [shopName, setShopName] = useState("");
  const [industry, setIndustry] = useState<IndustryKey>("restaurant");
  const [description, setDescription] = useState("");
  const [reviews, setReviews] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [hours, setHours] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shopName,
          industry,
          description,
          reviews,
          phone,
          address,
          hours,
        }),
      });
      if (res.status === 503) {
        const data = await res.json().catch(() => ({}));
        if (data?.closed) {
          router.replace("/closed");
          return;
        }
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      sessionStorage.setItem("kanban-ai:preset", JSON.stringify(data.preset));
      sessionStorage.setItem(
        "kanban-ai:input",
        JSON.stringify({ shopName, industry, description, reviews, phone, address, hours })
      );
      router.push("/preview");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">看板AI でLPを作る</h1>
        <p className="text-sm text-slate-600 mb-10">
          お店の情報を入れるだけ。AIが文言を作って、その場でランディングページが完成します。
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow">
          <Field label="店名・屋号" required>
            <input
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              required
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-400 focus:outline-none"
              placeholder="例: 食堂やまもと / Hair Salon LUNA / 山田屋根工業"
            />
          </Field>

          <Field label="業種" required>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value as IndustryKey)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-slate-400 focus:outline-none"
            >
              {industryKeys.map((k) => (
                <option key={k} value={k}>
                  {presets[k].industryLabel}
                </option>
              ))}
            </select>
          </Field>

          <Field label="営業内容・特徴" required hint="お店の雰囲気・売り・こだわりを自由に。AIが文章にします。">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-400 focus:outline-none"
              placeholder="例: 朝採れの地野菜と毎日仕込む手打ち蕎麦が看板。築70年の古民家を改装した店内で、ゆっくり食事できる雰囲気。日本酒も豊富。"
            />
          </Field>

          <Field label="既存の口コミ抜粋（任意）" hint="GoogleやSNSの口コミをコピペ。AIが世界観の参考にします。">
            <textarea
              value={reviews}
              onChange={(e) => setReviews(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-400 focus:outline-none"
              placeholder="例: 蕎麦が絶品でした / 古民家の雰囲気が最高 / 店主さんが気さくで通いたくなる"
            />
          </Field>

          <Field label="電話番号" required>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-400 focus:outline-none"
              placeholder="例: 03-1234-5678"
            />
          </Field>

          <Field label="所在地" required>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-400 focus:outline-none"
              placeholder="例: 東京都港区白金1-2-3"
            />
          </Field>

          <Field label="営業時間" required>
            <input
              type="text"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              required
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-400 focus:outline-none"
              placeholder="例: 11:30〜14:30 / 17:30〜21:00（水曜定休）"
            />
          </Field>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 disabled:bg-slate-400 transition"
          >
            {submitting ? "AIが作成中... 30秒ほどお待ちください" : "ランディングページを生成"}
          </button>
        </form>
      </div>
    </main>
  );
}

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-bold mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {hint && <p className="text-xs text-slate-500 mb-2">{hint}</p>}
      {children}
    </div>
  );
}
