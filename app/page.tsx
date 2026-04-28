import Link from "next/link";
import { presets, industryKeys } from "@/lib/presets";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="px-6 py-20 md:py-28 text-center bg-gradient-to-br from-slate-900 to-slate-700 text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">看板AI</h1>
        <p className="text-base md:text-xl opacity-90 max-w-2xl mx-auto mb-10">
          お店の名前と口コミから、3分でランディングページが完成。
          <br />
          中小事業者のための、無料LPジェネレーター。
        </p>
        <Link
          href="/create"
          className="inline-block px-8 py-4 bg-white text-slate-900 font-bold rounded-full shadow-lg hover:scale-105 transition"
        >
          いますぐ作ってみる
        </Link>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">業種別デモ</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {industryKeys.map((key) => {
              const p = presets[key];
              return (
                <Link
                  key={key}
                  href={`/demo/${key}`}
                  className="block p-6 rounded-xl bg-white shadow-md hover:shadow-xl transition border-2 border-transparent hover:border-slate-300"
                >
                  <div
                    className="w-full h-24 rounded-lg mb-4"
                    style={{
                      background: `linear-gradient(135deg, ${p.theme.primary} 0%, ${p.theme.accent} 100%)`,
                    }}
                  />
                  <h3 className="text-lg font-bold mb-2">{p.industryLabel}</h3>
                  <p className="text-sm text-slate-600">{p.hero.title}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="px-6 py-8 text-center text-sm text-slate-500 border-t">
        <p>Phase 1 — Preset Templates Demo</p>
      </footer>
    </main>
  );
}
