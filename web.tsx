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
    return () => root.remove(...classes);
  }, [night, day]);
  return null;
}
export default defineFacet((_host, self) => {
  self.contribute(Translations, messages.translations);
  preferenceView(self, { preference: dark, title: messages.message("darkTitle"), component: DarkPicker });
  preferenceView(self, { preference: light, title: messages.message("lightTitle"), component: LightPicker });
  pageHold(self, Palette);
});
