const test = require('node:test')
const assert = require('node:assert/strict')
const pkg = require('../package.json')
const lock = require('../package-lock.json')

test('production build is defined', () => assert.ok(pkg.scripts.build.trim()))
test('root dependency specifications agree with lockfile', () => {
  for (const group of ['dependencies', 'devDependencies']) {
    assert.deepEqual(lock.packages[''][group] || {}, pkg[group] || {})
  }
})
