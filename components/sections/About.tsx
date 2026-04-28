import type { Preset } from "@/lib/presets/types";

export default function About({ preset }: { preset: Preset }) {
  return (
    <section
      className="px-6 py-20 md:py-24"
      style={{ background: preset.theme.bg, color: preset.theme.text, fontFamily: preset.theme.fontFamily }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ color: preset.theme.primary }}>
          {preset.about.heading}
        </h2>
        <p className="text-base md:text-lg leading-relaxed">{preset.about.body}</p>
      </div>
    </section>
  );
}
