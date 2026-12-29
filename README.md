# Phiolet for Pi Roam

The [Phiolet](https://github.com/fzizzle/phiolet) palette for Pi Roam's interface and syntax tokens. Violet accents highlight controls and bot, terminal and code icons. Sender and subagent labels keep their normal text colours. The six-dot indicator keeps green, blue and violet dots visible underneath the moving highlight, even at small sizes. The inline Pi mark uses a three-colour Phiolet palette: lilac, periwinkle and ice blue in dark mode; violet, indigo and teal in light mode. The plugin styles Pi's existing artwork in place; it doesn't replace or bundle it.

## Install

In Pi Roam, open **Plugins → Add plugin** and enter `git:github.com/fzizzle/phiolet-pi`. Or, with the Pi Roam CLI and a running server:

```sh
pi-roam plugin install git:github.com/fzizzle/phiolet-pi
```

For a local install, clone this repository and add its folder as a plugin source instead. Install only one copy. Requires Pi Roam's built-in Chrome and Preferences plugins. This is not a terminal Pi theme.

## Choose a palette

Keep Pi's **System**, **Light** or **Dark** appearance. In personal Preferences, set the two palettes independently:

- **Phiolet · Dark**: Phiolet (default), Deep, Between, Light or Lighter.
- **Phiolet · Light**: Day (default) or Day Haze.

Choose **Pi default** for either scheme to leave it untouched. Disable Phiolet in Plugins to revert both for everyone. Terminal palettes and custom-rendered surfaces are not themed. Pi Roam updates may change the UI selectors used by the plugin.

## Check the theme

Open `test/palettes.html` in a browser to check the unbundled CSS, including label contrast, system appearance, marks and reset. In Pi Roam, confirm the plugin is loaded, switch schemes, and check running and idle subagents. The server facet only registers two personal preferences; the web facet applies scoped CSS. No external dependencies or network requests are needed by the theme.

## Credits

Palette adapted from [fzizzle/phiolet's T3 Code themes](https://github.com/fzizzle/phiolet/tree/c38316dfd1c72e384db68ef2845d98077e473cd5/t3code), MIT. See [LICENSE](LICENSE). Independent theme; Pi Roam and its artwork belong to their respective owners.
