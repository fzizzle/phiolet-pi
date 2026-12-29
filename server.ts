// Register just the two personal palette preferences.
import { defineFacet } from "@earendil-works/pi-roam/v1";
import { Preferences } from "@earendil-works/pi-roam/v1/server/preferences";
import { dark, light } from "./plugin.ts";
export default defineFacet((_host, self) => {
  self.contribute(Preferences, [dark, light]);
});
