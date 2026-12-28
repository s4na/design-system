// Before npm ci, require exactly one pinned, dependency-free registry package.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const json = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'))
const manifest = json('package.json')
const lock = json('package-lock.json')
export const version = manifest.devDependencies.heroicons
const { integrity } = lock.packages['node_modules/heroicons']
assert.match(version, /^\d+\.\d+\.\d+$/)
assert.match(integrity, /^sha512-[A-Za-z0-9+/]{86}==$/)

const name = 'mono-icon-source'
const devDependencies = { heroicons: version }
assert.deepEqual(manifest, { name, private: true, devDependencies })
assert.deepEqual(lock, {
  name, lockfileVersion: 3, requires: true,
  packages: {
    '': { name, devDependencies },
    'node_modules/heroicons': {
      version, resolved: `https://registry.npmjs.org/heroicons/-/heroicons-${version}.tgz`,
      integrity, dev: true, license: 'MIT',
    },
  },
})
