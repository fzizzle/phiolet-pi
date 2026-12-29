// Phiolet follows the built-in appearance setting, with independent palette choices.
import { plugin, oneOf } from "@earendil-works/pi-roam/v1";
export const phiolet = plugin("fzizzle.phiolet");
export const darkNames = ["standard", "deep", "between", "light", "lighter", "off"] as const;
export const lightNames = ["day", "haze", "off"] as const;
export const dark = phiolet.preference<typeof darkNames[number]>("dark", {
  version: 1, schema: oneOf(...darkNames), default: "standard",
});
export const light = phiolet.preference<typeof lightNames[number]>("light", {
  version: 1, schema: oneOf(...lightNames), default: "day",
});
