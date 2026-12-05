const { mkdirSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')

const sentence =
  'One star: unmatched view of Earth, but the atmosphere is nonexistent, the tide stole my drink, the service waxed and waned, and the $0 bill still charged me for gravity, so skip the crater booths, book the dark side, tip in regolith.'

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
mkdirSync(out, { recursive: true })
for (const name of ['entry.txt', 'line.txt'])
  writeFileSync(join(out, name), sentence + '\n')

console.log(sentence.length)
