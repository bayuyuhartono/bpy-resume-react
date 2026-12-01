#!/usr/bin/env node
// Bump project version (semver) in package.json and package-lock.json.
// Usage: node scripts/version.js <major|minor|patch>

import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const TYPES = ['major', 'minor', 'patch']

const type = process.argv[2]
if (!TYPES.includes(type)) {
  console.error(`Usage: node scripts/version.js <${TYPES.join('|')}>`)
  process.exit(1)
}

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'))
const writeJson = (file, data) =>
  writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)

const pkgPath = resolve(ROOT, 'package.json')
const pkg = readJson(pkgPath)

const match = /^(\d+)\.(\d+)\.(\d+)/.exec(pkg.version ?? '')
if (!match) {
  console.error(`Invalid current version: "${pkg.version}"`)
  process.exit(1)
}

let [major, minor, patch] = match.slice(1).map(Number)
if (type === 'major') {
  major += 1
  minor = 0
  patch = 0
} else if (type === 'minor') {
  minor += 1
  patch = 0
} else {
  patch += 1
}

const prev = pkg.version
const next = `${major}.${minor}.${patch}`

pkg.version = next
writeJson(pkgPath, pkg)

const lockPath = resolve(ROOT, 'package-lock.json')
if (existsSync(lockPath)) {
  const lock = readJson(lockPath)
  lock.version = next
  if (lock.packages?.['']) lock.packages[''].version = next
  writeJson(lockPath, lock)
}

console.log(`Version bumped (${type}): ${prev} -> ${next}`)
