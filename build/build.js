/**
 * build themes from local ./themes folder
 * themes are vendored locally to keep builds stable
 * (no longer fetched from upstream iTerm2-Color-Schemes)
 */

const {
  resolve
} = require('path')
const {
  mkdir, rm
} = require('shelljs')
const fs = require('fs')
const json5 = require('json5')
const tagsByName = require('../theme-tags.json')

const validTags = new Set([
  'dark', 'light', 'warm', 'cool', 'neutral', 'high-contrast', 'retro',
  'pastel', 'neon', 'networking', 'linux', 'development'
])

const readThemeFiles = (folder) => {
  return fs.readdirSync(folder)
    .filter(file => file.endsWith('.txt'))
    .sort()
    .map(file => fs.readFileSync(resolve(folder, file), 'utf8'))
}

function tagThemes (texts, catalog) {
  const names = new Set()
  const themes = texts.map(text => {
    const name = /^themeName=(.*)$/m.exec(text)?.[1].trim()
    if (!name || names.has(name)) {
      throw new Error('Missing or duplicate themeName: ' + name)
    }
    names.add(name)
    const tags = catalog[name]
    if (!Array.isArray(tags) || tags.length < 1 || tags.length > 3 ||
        new Set(tags).size !== tags.length || tags.some(tag => !validTags.has(tag)) ||
        tags.includes('dark') === tags.includes('light')) {
      throw new Error('Invalid or missing tags for ' + name)
    }
    return { name, text, tags }
  })
  for (const name of Object.keys(catalog)) {
    if (!names.has(name)) throw new Error('Tags for unknown theme: ' + name)
  }
  return themes
}

const build = () => {
  const themesFolder = resolve(__dirname, '../themes')
  const distFolder = resolve(__dirname, '../dist')
  const distThemesFolder = resolve(distFolder, 'themes')
  const all = tagThemes(readThemeFiles(themesFolder), tagsByName)

  rm('-rf', distFolder)
  mkdir('-p', distThemesFolder)
  fs.readdirSync(themesFolder)
    .filter(file => file.endsWith('.txt'))
    .forEach(file => {
      fs.copyFileSync(
        resolve(themesFolder, file),
        resolve(distThemesFolder, file)
      )
    })

  const t1 = resolve(distFolder, 'index.js')
  fs.writeFileSync(t1, 'module.exports = ' + json5.stringify(all, null, 2))
  const t2 = resolve(distFolder, 'index.mjs')
  fs.writeFileSync(t2, 'export default ' + json5.stringify(all, null, 2))

  return all
}

if (require.main === module) {
  build()
}

module.exports = {
  build,
  readThemeFiles,
  tagThemes
}
