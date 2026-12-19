[English](./README.md)

<h1 class="aligncenter">
    <a href="https://electerm.org">
        <img src="https://github.com/electerm/electerm-resource/raw/master/static/images/electerm.png", alt="electerm" />
    </a>
</h1>

# electerm-themes

[electerm](https://github.com/electerm/electerm) 的主题包，vendored 自 [iTerm2-Color-Schemes](https://github.com/mbadolato/iTerm2-Color-Schemes)，并包含 electerm 自定义主题。所有主题都存放在本地 `./themes` 目录，不再从上游拉取，以保证构建稳定。

## 使用

```
npm install @electerm/electerm-themes
```

```js
const themes = require('@electerm/electerm-themes')
// ESM: import themes from '@electerm/electerm-themes/dist/index.mjs'

const networkThemes = themes.filter(theme => theme.tags.includes('networking'))
const dracula = themes.find(theme => theme.name === 'Dracula')
// dracula.tags 为 ['dark', 'high-contrast', 'linux']
```

**从 1.x 迁移**　2.x 数组中的每一项都是 `{ name, text, tags }` 对象。原有的主题解析函数可直接接收 `theme.text`，也可以用 `themes.map(theme => theme.text)` 还原字符串数组。

每个主题有 1 到 3 个不重复的标签。可用 `dark` 或 `light` 筛选背景明暗。风格标签包括 `warm`、`cool`、`neutral`、`pastel`、`retro`、`neon` 和 `high-contrast`。精选场景标签 `networking`、`linux` 和 `development` 分别适合网络设备控制台、Linux 运维和编程。

也可以直接从 `dist/themes/*.txt` 复制单个主题文件到 electerm 中使用，或在 [theme.electerm.org](https://theme.electerm.org) 在线预览/编辑。

## 开发

在 `themes/*.txt` 中每行写入一个 `key=value`，并在 `theme-tags.json` 中以唯一的 `themeName` 为键填写标签。`dark` 和 `light` 必须二选一。只有当前景色与背景色的对比度至少达到 12:1，且红、绿、黄、蓝、品红、青六种标准 ANSI 颜色与背景色的对比度均达到 4.5:1 时，才使用 `high-contrast`。

```
npm run build
npm test
```

构建会校验标签，生成 `dist/index.js` 和 `dist/index.mjs`，并将原始文本文件复制到 `dist/themes`。

## 发布

在 npm 可信发布设置中指定 GitHub 仓库 `electerm/electerm-themes` 和工作流文件 `npm-publish.yml`。同步更新包和锁文件的版本号后，`main` 分支测试通过时会自动发布尚未发布的版本。提交信息中加入 `[skip npm]` 可跳过发布，也可在 `main` 分支手动运行工作流重试。

## 关于 electerm

electerm 是一款开源终端，支持 SSH、SFTP、Telnet、串口、RDP、VNC、Spice 和 FTP (Linux, Mac, Windows, Android, HarmonyOS, iOS)。

<p>
  <a href="https://electerm.org/zh-cn/#windows"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/windows.svg" width="104" alt="下载 Windows 版"></a>
  <a href="https://electerm.org/zh-cn/#mac"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/mac.svg" width="104" alt="下载 macOS 版"></a>
  <a href="https://electerm.org/zh-cn/#linux"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/linux.svg" width="104" alt="下载 Linux 版"></a>
  <a href="https://electerm.org/zh-cn/#android"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/android.svg" width="104" alt="下载 Android 版"></a>
  <a href="https://electerm.org/zh-cn/#harmony"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/harmony.svg" width="104" alt="下载 HarmonyOS 版"></a>
  <a href="https://electerm.org/zh-cn/#ios"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/ios.svg" width="104" alt="下载 iOS 版"></a>
</p>

<p>
  <a href="https://electerm.org/zh-cn/#windows-win7">Windows&nbsp;7</a>&nbsp;·&nbsp;<a href="https://electerm.org/zh-cn/#mac">macOS&nbsp;10.15+</a>
  &emsp;
  <a href="https://electerm.org/zh-cn/#linux-x86_64_legacy">Ubuntu&nbsp;18.04</a>&nbsp;·&nbsp;<a href="https://electerm.org/zh-cn/#linux-x86_64_legacy">UOS</a>&nbsp;·&nbsp;<a href="https://electerm.org/zh-cn/#linux-x86_64_legacy">麒&#8288;麟</a>
  &emsp;
  <a href="https://electerm.org/zh-cn/#linux-loong64">龙&#8288;芯</a>&nbsp;·&nbsp;<a href="https://electerm.org/zh-cn/#linux-riscv64">RISC&#8209;V</a>&nbsp;·&nbsp;<a href="https://electerm.org/zh-cn/#linux-ppc64le">PowerPC</a>
</p>

## 相关项目/站点

- [electerm](https://github.com/electerm/electerm)：主桌面应用（基于 Electron）
- [electerm.org](https://electerm.org)：主页、下载、视频等
- [electerm-web](https://github.com/electerm/electerm-web)：运行于浏览器（支持移动设备）的 web app 版本
- [electerm-web-docker](https://github.com/electerm/electerm-web-docker)：electerm-web 的 docker 镜像
- [electerm-android](https://github.com/electerm/electerm-android)：安卓端应用
- [electerm-harmony](https://github.com/electerm/electerm-harmony)：鸿蒙端应用
- [electerm-ios](https://github.com/electerm/electerm-ios)：iOS 端应用
- [electerm online](https://cloud.electerm.org)：公共免费在线 electerm 应用
- [electerm AI](https://ai.electerm.org)：面向 electerm 用户的免费 AI
- [Electerm 文档](https://docs.electerm.org)
- [theme.electerm.org](https://theme.electerm.org)：主题在线编辑、实时预览与分享
- [electerm demo](https://demo.electerm.org)：在线演示
- [electerm deb repo](https://repos.electerm.org/deb)：Debian 软件源
- [electerm rpm repo](https://repos.electerm.org/rpm)：RPM 软件源
- [electerm-locales](https://github.com/electerm/electerm-locales)：多语言/国际化文件
- [Apple App Store](https://apps.apple.com/us/app/electerm/id6792971552)
- [华为应用市场](https://appgallery.huawei.com/app/detail?id=org.electerm.electerm)
- [Microsoft Store](https://www.microsoft.com/store/apps/9NCN7272GTFF)
- [Snap Store](https://snapcraft.io/electerm)

## 许可证

MIT
