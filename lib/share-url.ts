import type { Preset } from "@/lib/presets/types";

function utf8ToBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToUtf8(b64: string): string {
  let s = b64.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  const binary = atob(s);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function encodePreset(preset: Preset): string {
  return utf8ToBase64Url(JSON.stringify(preset));
}

export function decodePreset(encoded: string): Preset | null {
  try {
    const json = base64UrlToUtf8(encoded);
    return JSON.parse(json) as Preset;
  } catch {
    return null;
  }
}
