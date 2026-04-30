import Link from "next/link";

export default function ClosedPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 py-20 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <p className="mb-4 text-sm font-medium tracking-widest text-slate-500 uppercase">
          受付終了
        </p>
        <h1 className="text-3xl md:text-4xl font-bold leading-tight text-slate-900">
          無料配布の50名分は
          <br />
          終了しました。
        </h1>
        <p className="mt-8 text-base leading-relaxed text-slate-600">
          看板AI はGemini APIコストを上限内に収めるため、50名で無料配布を区切っています。
          <br />
          ここから先は、<strong className="text-slate-900">ご自身の環境にデプロイ</strong>することで引き続き使えます。
        </p>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8 text-left shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            自分専用に 看板AI をデプロイする
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            看板AI のソースコードは GitHub で公開されています。以下の3ステップで、自分専用の 看板AI が立ち上がります。
          </p>
          <ol className="mt-6 space-y-4 text-sm text-slate-700">
            <li className="flex gap-3">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                1
              </span>
              <span>
                GitHub の 看板AI リポジトリを <strong>Fork</strong> する
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                2
              </span>
              <span>
                Vercel に <strong>Import</strong> する（無料、3クリック）
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                3
              </span>
              <span>
                Google AI Studio で取得した{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">GEMINI_API_KEY</code>{" "}
                を環境変数に登録
              </span>
            </li>
          </ol>
          <a
            href="https://github.com/harunayonezawa2026/kanban-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            GitHub でソースを見る
          </a>
        </div>

        <div className="mt-12 text-sm text-slate-600">
          <p>
            自分でデプロイすれば、<strong className="text-slate-900">使い放題</strong>になります（あなた自身のAPI料金のみ）。
          </p>
          <p className="mt-2">目安：1LP生成あたり 約30〜50円（Gemini 2.5 Pro 利用時）。</p>
        </div>

        <Link
          href="/"
          className="mt-12 inline-block text-sm text-slate-500 transition hover:text-slate-700"
        >
          ← トップに戻る
        </Link>
      </div>
    </main>
  );
}
