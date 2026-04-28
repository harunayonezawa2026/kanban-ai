import type { IndustryKey, Preset } from "./types";
import { restaurant } from "./restaurant";
import { beauty } from "./beauty";
import { repair } from "./repair";
import { school } from "./school";

export const presets: Record<IndustryKey, Preset> = {
  restaurant,
  beauty,
  repair,
  school,
};

export const industryKeys: IndustryKey[] = ["restaurant", "beauty", "repair", "school"];

export type { IndustryKey, Preset } from "./types";
