import type { Preset } from "@/lib/presets/types";

export default function Contact({ preset }: { preset: Preset }) {
  return (
    <section
      id="contact"
      className="px-6 py-20 md:py-24"
      style={{ background: preset.theme.primary, color: "#fff", fontFamily: preset.theme.fontFamily }}
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-10">{preset.contact.heading}</h2>
        <div className="space-y-4 text-base md:text-lg">
          <div>
            <span className="opacity-80 text-sm block mb-1">お電話</span>
            <a href={`tel:${preset.contact.phone}`} className="text-2xl font-bold underline-offset-4 hover:underline">
              {preset.contact.phone}
            </a>
          </div>
          <div>
            <span className="opacity-80 text-sm block mb-1">所在地</span>
            <span>{preset.contact.address}</span>
          </div>
          <div>
            <span className="opacity-80 text-sm block mb-1">営業時間</span>
            <span>{preset.contact.hours}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
