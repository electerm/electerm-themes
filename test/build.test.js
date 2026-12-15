const assert = require('node:assert/strict')
const fs = require('node:fs')
const { test } = require('node:test')
const path = require('node:path')
const { build, readThemeFiles, tagThemes } = require('../build/build.js')

test("includes dicker's hackdio in the theme inputs", () => {
  const themeDir = path.resolve(__dirname, '../themes')
  const themes = readThemeFiles(themeDir)
  const themePath = path.resolve(themeDir, 'dickers-hackdio.txt')
  const theme = fs.readFileSync(themePath, 'utf8')
  const values = Object.fromEntries(
    theme.trim().split(/\r?\n/).map(line => line.split('='))
  )

  assert.ok(themes.some(item => item === theme))
  assert.deepEqual(values, {
    themeName: "dicker's hackdio",
    'main-dark': '#000000',
    'main-light': '#0f0f0f',
    text: '#00ff41',
    'text-light': '#ffffff',
    'text-dark': '#008800',
    'text-disabled': '#404040',
    primary: '#00ff41',
    info: '#ffcc00',
    success: '#00ff41',
    error: '#ff3333',
    warn: '#ff6600',
    main: '#000000',
    'terminal:background': '#000000',
    'terminal:foreground': '#00ff41',
    'terminal:cursor': '#00ff41',
    'terminal:selectionBackground': '#0a2a0a',
    'terminal:cursorAccent': '#000000',
    'terminal:black': '#000000',
    'terminal:red': '#ff0040',
    'terminal:green': '#00ff41',
    'terminal:yellow': '#ffcc00',
    'terminal:blue': '#ffab4a',
    'terminal:magenta': '#ff00ff',
    'terminal:cyan': '#00ffff',
    'terminal:white': '#ffffff',
    'terminal:brightBlack': '#555555',
    'terminal:brightRed': '#ff4466',
    'terminal:brightGreen': '#44ff66',
    'terminal:brightYellow': '#ffdd44',
    'terminal:brightBlue': '#ffab4a',
    'terminal:brightMagenta': '#ff44ff',
    'terminal:brightCyan': '#44ffff',
    'terminal:brightWhite': '#ffffff'
  })
})

test('publishes the same tagged themes in CommonJS and ESM and preserves raw files', async () => {
  const themes = build()
  assert.deepEqual(require('../dist/index.js'), themes)
  assert.deepEqual((await import('../dist/index.mjs')).default, themes)

  const inputs = readThemeFiles(path.resolve(__dirname, '../themes'))
  assert.deepEqual(themes.map(theme => theme.text), inputs)
  assert.deepEqual(readThemeFiles(path.resolve(__dirname, '../dist/themes')), inputs)
  const catalog = require('../theme-tags.json')
  for (const { name, text, tags } of themes) {
    assert.ok(text.split(/\r?\n/).includes('themeName=' + name))
    assert.deepEqual(tags, catalog[name])
    assert.ok(tags.length > 0 && tags.length <= 3)
    assert.equal(new Set(tags).size, tags.length)
  }
  const byName = new Map(themes.map(theme => [theme.name, theme.tags]))
  assert.ok(byName.get("dicker's hackdio").includes('dark'))
  assert.ok(byName.get('IR_Black').includes('networking'))
  assert.ok(byName.get('Dracula').includes('linux'))
  assert.ok(byName.get('Ayu Mirage').includes('development'))
  assert.ok(byName.get('Piatto Light').includes('light'))
})

test('rejects missing, invalid, duplicate or stale theme metadata', () => {
  const texts = ['themeName=Example\n']
  const invalidTags = [
    undefined, 'dark', [], ['cool'], ['dark', 'unknown'], ['dark', 'dark'],
    ['dark', 'light'], ['dark', 'cool', 'linux', 'development']
  ]
  for (const tags of invalidTags) {
    assert.throws(() => tagThemes(texts, { Example: tags }), /tags for Example/)
  }
  const catalog = { Example: ['light'] }
  assert.throws(() => tagThemes([''], catalog), /themeName/)
  assert.throws(() => tagThemes([...texts, ...texts], catalog), /duplicate/)
  assert.throws(() => tagThemes([], catalog), /unknown theme/)
})
