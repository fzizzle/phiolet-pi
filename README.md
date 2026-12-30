# Phiolet for Pi Roam

[Phiolet](https://github.com/fzizzle/phiolet) brings five dark palettes and two light palettes to Pi Roam. Choose a palette for each appearance and let Pi follow your system settings.

![Phiolet dark on desktop: a charcoal project sidebar, a TypeScript example with lilac and blue syntax, and a violet Send button.](docs/screenshots/dark.png)

**Phiolet Day** shows the same conversation on a pale lavender background. In both Day and Day Haze, the message box stays lighter than the page as you hover and press.

![Phiolet Day on desktop: the same trail map conversation with dark text and a white code block.](docs/screenshots/light.png)

### On a phone

| Phiolet | Phiolet Day |
| :---: | :---: |
| ![Dark mobile chat with a TypeScript function and route distances.](docs/screenshots/dark-phone.png) | ![Light mobile chat with the same code, table and draft message.](docs/screenshots/light-phone.png) |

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

Open `test/palettes.html` in a browser to check the unbundled CSS, including light text and control contrast, interaction states, system appearance, marks and reset. In Pi Roam, confirm the plugin is loaded, switch schemes, and check running and idle subagents. The server facet only registers two personal preferences; the web facet applies scoped CSS. No external dependencies or network requests are needed by the theme.

## Credits

Palette adapted from [fzizzle/phiolet's T3 Code themes](https://github.com/fzizzle/phiolet/tree/c38316dfd1c72e384db68ef2845d98077e473cd5/t3code), MIT. See [LICENSE](LICENSE). Independent theme; Pi Roam and its artwork belong to their respective owners.
