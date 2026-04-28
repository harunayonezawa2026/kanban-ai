"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LandingPage from "@/components/LandingPage";
import type { Preset } from "@/lib/presets/types";

export default function PreviewPage() {
  const router = useRouter();
  const [preset, setPreset] = useState<Preset | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [showToolbar, setShowToolbar] = useState(true);

  useEffect(() => {
    const raw = sessionStorage.getItem("kanban-ai:preset");
    if (!raw) {
      setNotFound(true);
      return;
    }
    try {
      setPreset(JSON.parse(raw) as Preset);
    } catch {
      setNotFound(true);
    }
  }, []);

  if (notFound) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-bold mb-4">プレビューが見つかりません</h1>
        <p className="text-slate-600 mb-8">
          まずは入力フォームから生成してください。
        </p>
        <button
          onClick={() => router.push("/create")}
          className="px-6 py-3 bg-slate-900 text-white rounded-lg"
        >
          入力フォームへ
        </button>
      </main>
    );
  }

  if (!preset) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">読み込み中...</p>
      </main>
    );
  }

  return (
    <>
      {showToolbar && (
        <div className="sticky top-0 z-50 bg-slate-900 text-white px-6 py-3 flex flex-wrap gap-3 items-center justify-between shadow-md">
          <div className="text-sm">
            <span className="font-bold">プレビュー：</span>
            {preset.industryLabel}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => router.push("/create")}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded text-sm"
            >
              編集に戻る
            </button>
            <button
              onClick={async () => {
                const raw = sessionStorage.getItem("kanban-ai:input");
                if (!raw) return;
                const input = JSON.parse(raw);
                setPreset(null);
                const res = await fetch("/api/generate", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(input),
                });
                const data = await res.json();
                if (res.ok) {
                  sessionStorage.setItem("kanban-ai:preset", JSON.stringify(data.preset));
                  setPreset(data.preset);
                }
              }}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded text-sm"
            >
              再生成
            </button>
            <button
              onClick={() => setShowToolbar(false)}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded text-sm"
            >
              ツールバーを隠す
            </button>
          </div>
        </div>
      )}
      <LandingPage preset={preset} />
    </>
  );
}
