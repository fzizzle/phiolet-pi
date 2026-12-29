// Add only our scoped classes; Pi still controls the scheme and responds to OS changes.
import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { pageHold, useMessages } from "@earendil-works/pi-roam/v1/web";
import { preferenceView, PreferenceChoice, type PreferenceControlProps, usePreference } from "@earendil-works/pi-roam/v1/web/preferences";
import { useLayoutEffect } from "react";
import { dark, darkNames, light, lightNames, phiolet } from "./plugin.ts";
import styles from "./theme.module.css";

const messages = phiolet.messages({
  en: { darkTitle: "Phiolet · Dark", lightTitle: "Phiolet · Light", off: "Pi default" },
  de: { darkTitle: "Phiolet · Dunkel", lightTitle: "Phiolet · Hell", off: "Pi-Standard" },
});
const labels = { standard: "Phiolet", deep: "Phiolet Deep", between: "Phiolet Between", light: "Phiolet Light", lighter: "Phiolet Lighter", day: "Phiolet Day", haze: "Phiolet Day Haze" };
function DarkPicker(props: PreferenceControlProps) {
  const [picked, set] = usePreference(dark);
  const { t } = useMessages(messages);
  return <PreferenceChoice {...props} value={picked} onPick={set} options={darkNames.map(value => ({ value, label: value === "off" ? t("off") : labels[value] }))} />;
}
function LightPicker(props: PreferenceControlProps) {
  const [picked, set] = usePreference(light);
  const { t } = useMessages(messages);
  return <PreferenceChoice {...props} value={picked} onPick={set} options={lightNames.map(value => ({ value, label: value === "off" ? t("off") : labels[value] }))} />;
}
function Palette() {
  const [night] = usePreference(dark);
  const [day] = usePreference(light);
  useLayoutEffect(() => {
    const root = document.documentElement.classList;
    const classes = [night, day].flatMap(name => name === "off" ? [] : [styles[name]]);
    root.add(...classes);
    // The CSS module bundler resolves literal url() references as package imports.
    // Set these local fragment references after the filter definitions mount.
    const style = document.documentElement.style;
    const filters = ["night", "day", "haze"].map(name => `fzizzle-phiolet-${name}`);
    for (const id of filters) style.setProperty(`--${id}`, `url("#${id}")`);
    return () => {
      root.remove(...classes);
      for (const id of filters) style.removeProperty(`--${id}`);
    };
  }, [night, day]);
  // Affine sRGB maps from the sprite's three native colours to each mark palette.
  // The final row passes the animated alpha through without changing any frame.
  return (
    <svg aria-hidden="true" className={styles.filters} width="0" height="0" focusable="false">
      <defs>
        <filter id="fzizzle-phiolet-night" colorInterpolationFilters="sRGB">
          <feColorMatrix values="0.67126 -0.54199 0.46245 0 0.28043  0.29432 0.58875 -0.25072 0 0.31086  0.27548 0.29019 0.28988 0 0.42339  0 0 0 1 0" />
        </filter>
        <filter id="fzizzle-phiolet-day" colorInterpolationFilters="sRGB">
          <feColorMatrix values="0.72526 -1.81028 1.09308 0 0.24746  0.19470 0.37451 -0.21909 0 0.07316  0.60882 -1.44988 1.20200 0 0.48874  0 0 0 1 0" />
        </filter>
        <filter id="fzizzle-phiolet-haze" colorInterpolationFilters="sRGB">
          <feColorMatrix values="0.67658 -1.67717 1.00911 0 0.22776  0.15681 0.42643 -0.25160 0 0.05920  0.55802 -1.36305 1.15082 0 0.47244  0 0 0 1 0" />
        </filter>
      </defs>
    </svg>
  );
}
export default defineFacet((_host, self) => {
  self.contribute(Translations, messages.translations);
  preferenceView(self, { preference: dark, title: messages.message("darkTitle"), component: DarkPicker });
  preferenceView(self, { preference: light, title: messages.message("lightTitle"), component: LightPicker });
  pageHold(self, Palette);
});
