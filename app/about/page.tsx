import Link from "next/link";

export const metadata = {
  title: "看板AI とは / 使い方",
  description: "中小事業者向け、無料LPジェネレーター 看板AI の使い方ガイド",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="px-6 py-20 md:py-24 text-center bg-gradient-to-br from-slate-900 to-slate-700 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">看板AI について</h1>
        <p className="text-base md:text-lg opacity-90 max-w-2xl mx-auto">
          お店の情報を入れるだけ、3分でランディングページが完成。
          <br />
          中小事業者・個人店のための、完全無料のLPジェネレーターです。
        </p>
      </section>

      <article className="px-6 py-16 md:py-20">
        <div className="max-w-3xl mx-auto prose prose-slate prose-lg">
          <Section heading="看板AI が解決すること">
            <p>
              「ホームページが欲しいけど、Web制作会社に頼む予算もない、自分で作る時間もない」 —
              そんな個人店・中小事業者のために生まれたツールです。
              店名と特徴を入れるだけで、AIが文言を考え、業種に合った色味とレイアウトでLPが完成します。
            </p>
          </Section>

          <Section heading="使い方（3分でできる）">
            <Step n={1} title="トップページから「いますぐ作ってみる」を押す">
              <p>左上のボタンから入力フォームへ進みます。</p>
            </Step>
            <Step n={2} title="お店の情報を入力">
              <ul className="list-disc pl-6 space-y-1 text-sm">
                <li>店名・屋号</li>
                <li>業種（4つから選ぶ）</li>
                <li>営業内容・特徴（メモ書きでOK、AIが文章にします）</li>
                <li>既存の口コミ抜粋（任意、GoogleやSNSをコピペ）</li>
                <li>電話番号・住所・営業時間</li>
              </ul>
            </Step>
            <Step n={3} title="「ランディングページを生成」を押す">
              <p>30秒ほどでAIがページを作成、自動でプレビュー画面に切り替わります。</p>
            </Step>
            <Step n={4} title="気に入ったら「共有URLをコピー」">
              <p>
                LPのURLが取得できます。SNSプロフィール、名刺のQRコード、Googleビジネスプロフィールなど、
                お店の連絡先として使えるところに貼って活用してください。
              </p>
            </Step>
            <Step n={5} title="ピンとこなければ「再生成」">
              <p>同じ入力で別パターンを作り直してくれます。文章の雰囲気やキャッチコピーが変わります。</p>
            </Step>
          </Section>

          <Section heading="対応している業種">
            <ul className="list-disc pl-6 space-y-1">
              <li>飲食店（カフェ・居酒屋・定食屋など）</li>
              <li>美容・サロン（美容室・ネイル・エステなど）</li>
              <li>修理・施工（屋根・配管・リフォームなど）</li>
              <li>教室・スクール（音楽・語学・スポーツなど）</li>
            </ul>
            <p className="text-sm text-slate-600 mt-4">
              リクエストや要望は GitHub Issues にてお寄せください。
            </p>
          </Section>

          <Section heading="費用について">
            <p>
              完全無料です。広告も入りません。AI生成にはGoogle Geminiを使用しており、
              本サービスを動かすコストは作者が負担しています。
            </p>
          </Section>

          <Section heading="自分でカスタマイズしたい方へ">
            <p>
              本ツールはMITライセンスのオープンソースです。
              GitHubからコードをforkして、自分のサーバーにデプロイすれば、
              業種プリセットを増やしたり、デザインを変えたりすることができます。
              <br />
              <a href="https://github.com/harunayonezawa2026/kanban-ai" className="text-slate-900 underline">
                GitHubリポジトリ
              </a>
            </p>
          </Section>

          <div className="mt-12 text-center">
            <Link
              href="/create"
              className="inline-block px-8 py-4 bg-slate-900 text-white font-bold rounded-full hover:bg-slate-800 transition"
            >
              いますぐ作ってみる
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}

function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900">{heading}</h2>
      <div className="text-slate-700 leading-relaxed">{children}</div>
    </section>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 flex gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center">
        {n}
      </div>
      <div className="flex-1">
        <h3 className="font-bold mb-1 text-slate-900">{title}</h3>
        <div className="text-sm text-slate-700">{children}</div>
      </div>
    </div>
  );
}
