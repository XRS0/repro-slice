// Synthetic adapter distilled from the example report.
import { readFileSync } from 'node:fs'

const lines = readFileSync(process.argv[2], 'utf8').trimEnd().split(/\r?\n/)
const types = new Map()
for (const [offset, line] of lines.entries()) {
  for (const [key, value] of Object.entries(JSON.parse(line))) {
    const kind = typeof value
    if (types.has(key) && types.get(key) !== kind) {
      throw new TypeError(`Line ${offset + 1}: ${key} changed from ${types.get(key)} to ${kind}`)
    }
    types.set(key, kind)
  }
}
console.log('Imported', lines.length, 'rows')
