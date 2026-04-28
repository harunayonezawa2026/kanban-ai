import type { Preset } from "@/lib/presets/types";

export default function Services({ preset }: { preset: Preset }) {
  return (
    <section
      className="px-6 py-20 md:py-24"
      style={{ background: "#fff", color: preset.theme.text, fontFamily: preset.theme.fontFamily }}
    >
      <div className="max-w-5xl mx-auto">
        <h2
          className="text-2xl md:text-3xl font-bold mb-12 text-center"
          style={{ color: preset.theme.primary }}
        >
          {preset.services.heading}
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {preset.services.items.map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-xl shadow-md border"
              style={{ borderColor: preset.theme.accent + "33" }}
            >
              <h3 className="text-lg font-bold mb-3" style={{ color: preset.theme.primary }}>
                {item.name}
              </h3>
              <p className="text-sm mb-4 leading-relaxed">{item.description}</p>
              {item.price && (
                <div className="text-base font-semibold" style={{ color: preset.theme.accent }}>
                  {item.price}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
