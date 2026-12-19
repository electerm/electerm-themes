[中文](./README_cn.md)

<h1 class="aligncenter">
    <a href="https://electerm.org">
        <img src="https://github.com/electerm/electerm-resource/raw/master/static/images/electerm.png", alt="electerm" />
    </a>
</h1>

# electerm-themes

Theme pack for [electerm](https://github.com/electerm/electerm), vendored from [iTerm2-Color-Schemes](https://github.com/mbadolato/iTerm2-Color-Schemes), plus electerm custom themes. Themes are stored locally in `./themes` so builds stay stable without fetching from upstream.

## Usage

```
npm install @electerm/electerm-themes
```

```js
const themes = require('@electerm/electerm-themes')
// ESM: import themes from '@electerm/electerm-themes/dist/index.mjs'

const networkThemes = themes.filter(theme => theme.tags.includes('networking'))
const dracula = themes.find(theme => theme.name === 'Dracula')
// dracula.tags is ['dark', 'high-contrast', 'linux']
```

**Migrating from 1.x** — Each entry in 2.x is a `{ name, text, tags }` object. Pass `theme.text` to an existing theme parser or use `themes.map(theme => theme.text)` to get the original string array.

Each theme has one to three unique tags. Use `dark` or `light` to filter by background. Style tags include `warm`, `cool`, `neutral`, `pastel`, `retro`, `neon` and `high-contrast`. The curated `networking`, `linux` and `development` tags suggest themes for device consoles, Linux administration and coding.

You can also copy single theme files from `dist/themes/*.txt` and load them in electerm directly, or preview/edit them at [theme.electerm.org](https://theme.electerm.org).

## Development

Add or edit `themes/*.txt` with one `key=value` per line and a unique `themeName`. Use that exact name as the key in `theme-tags.json`. Include exactly one of `dark` and `light`. Reserve `high-contrast` for palettes where the foreground has at least 12:1 contrast against the background and the six standard ANSI colors (red, green, yellow, blue, magenta, cyan) each have at least 4.5:1.

```
npm run build
npm test
```

The build validates the catalog, generates `dist/index.js` and `dist/index.mjs`, and copies the original text files to `dist/themes`.

## Publishing

Configure npm trusted publishing for `electerm/electerm-themes` with the GitHub Actions workflow `npm-publish.yml`. Bump the package and lockfile versions together. After tests pass on `main`, the workflow publishes an unpublished version. Include `[skip npm]` in the commit message to skip publishing, or run the workflow manually on `main` to retry.

## About electerm

electerm is an open-source terminal that supports SSH, SFTP, Telnet, serial connections, RDP, VNC, Spice, and FTP (Linux, Mac, Windows, Android, HarmonyOS, iOS).

<p>
  <a href="https://electerm.org/#windows"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/windows.svg" width="104" alt="Download for Windows"></a>
  <a href="https://electerm.org/#mac"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/mac.svg" width="104" alt="Download for macOS"></a>
  <a href="https://electerm.org/#linux"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/linux.svg" width="104" alt="Download for Linux"></a>
  <a href="https://electerm.org/#android"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/android.svg" width="104" alt="Download for Android"></a>
  <a href="https://electerm.org/#harmony"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/harmony.svg" width="104" alt="Download for HarmonyOS"></a>
  <a href="https://electerm.org/#ios"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/ios.svg" width="104" alt="Download for iOS"></a>
</p>

<p>
  <a href="https://electerm.org/#windows-win7">Windows&nbsp;7</a>&nbsp;·&nbsp;<a href="https://electerm.org/#mac">macOS&nbsp;10.15+</a>
  &emsp;
  <a href="https://electerm.org/#linux-x86_64_legacy">Ubuntu&nbsp;18.04</a>&nbsp;·&nbsp;<a href="https://electerm.org/#linux-x86_64_legacy">UOS</a>&nbsp;·&nbsp;<a href="https://electerm.org/#linux-x86_64_legacy">Kylin</a>
  &emsp;
  <a href="https://electerm.org/#linux-loong64">LoongArch</a>&nbsp;·&nbsp;<a href="https://electerm.org/#linux-riscv64">RISC&#8209;V</a>&nbsp;·&nbsp;<a href="https://electerm.org/#linux-ppc64le">PowerPC</a>
</p>

## Related projects/sites

- [electerm](https://github.com/electerm/electerm): The main desktop app (Electron-based)
- [electerm.org](https://electerm.org): Homepage, downloads, videos, etc
- [electerm-web](https://github.com/electerm/electerm-web): Web app version running in browser (including mobile device)
- [electerm-web-docker](https://github.com/electerm/electerm-web-docker): Docker image for electerm-web
- [electerm-android](https://github.com/electerm/electerm-android): Android app
- [electerm-harmony](https://github.com/electerm/electerm-harmony): HarmonyOS app
- [electerm-ios](https://github.com/electerm/electerm-ios): iOS app
- [electerm online](https://cloud.electerm.org): Public free online electerm app
- [electerm AI](https://ai.electerm.org): Free AI for electerm users
- [Electerm documentation](https://docs.electerm.org)
- [theme.electerm.org](https://theme.electerm.org): Theme live editor, live preview & sharing
- [electerm demo](https://demo.electerm.org): Online demo of electerm
- [electerm deb repo](https://repos.electerm.org/deb): Debian repo of electerm
- [electerm rpm repo](https://repos.electerm.org/rpm): RPM repo of electerm
- [electerm-locales](https://github.com/electerm/electerm-locales): Language/i18n files for electerm
- [Apple App Store](https://apps.apple.com/us/app/electerm/id6792971552)
- [Huawei AppGallery](https://appgallery.huawei.com/app/detail?id=org.electerm.electerm)
- [Microsoft Store](https://www.microsoft.com/store/apps/9NCN7272GTFF)
- [Snap Store](https://snapcraft.io/electerm)

## License

MIT
