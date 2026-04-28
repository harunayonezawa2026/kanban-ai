import type { Preset } from "@/lib/presets/types";

export default function Hero({ preset }: { preset: Preset }) {
  return (
    <section
      className="px-6 py-24 md:py-32 text-center"
      style={{
        background: `linear-gradient(135deg, ${preset.theme.primary} 0%, ${preset.theme.accent} 100%)`,
        color: "#fff",
        fontFamily: preset.theme.fontFamily,
      }}
    >
      <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
        {preset.hero.title}
      </h1>
      <p className="text-base md:text-xl mb-10 opacity-95">
        {preset.hero.subtitle}
      </p>
      <a
        href="#contact"
        className="inline-block px-8 py-4 rounded-full font-bold text-sm md:text-base shadow-lg transition hover:scale-105"
        style={{ background: "#fff", color: preset.theme.primary }}
      >
        {preset.hero.ctaLabel}
      </a>
    </section>
  );
}
