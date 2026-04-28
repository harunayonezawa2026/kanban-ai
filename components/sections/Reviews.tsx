import type { Preset } from "@/lib/presets/types";

export default function Reviews({ preset }: { preset: Preset }) {
  return (
    <section
      className="px-6 py-20 md:py-24"
      style={{ background: preset.theme.bg, color: preset.theme.text, fontFamily: preset.theme.fontFamily }}
    >
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-2xl md:text-3xl font-bold mb-12 text-center"
          style={{ color: preset.theme.primary }}
        >
          {preset.reviews.heading}
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {preset.reviews.items.map((item, i) => (
            <div key={i} className="p-6 rounded-xl bg-white shadow-sm">
              <div className="mb-3" style={{ color: preset.theme.accent }}>
                {"★".repeat(item.stars)}
                {"☆".repeat(5 - item.stars)}
              </div>
              <p className="text-sm mb-4 leading-relaxed">「{item.text}」</p>
              <div className="text-xs opacity-70">— {item.author}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
