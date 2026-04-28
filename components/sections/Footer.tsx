import type { Preset } from "@/lib/presets/types";

export default function Footer({ preset }: { preset: Preset }) {
  return (
    <footer
      className="px-6 py-8 text-center text-sm"
      style={{ background: preset.theme.text, color: "#fff", fontFamily: preset.theme.fontFamily }}
    >
      <p className="opacity-80">{preset.footer.copy}</p>
      <p className="mt-2 opacity-50 text-xs">
        Built with{" "}
        <a href="https://github.com/" className="underline">
          看板AI
        </a>
      </p>
    </footer>
  );
}
