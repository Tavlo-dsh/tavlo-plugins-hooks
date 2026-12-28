import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { HOOK_MOUNT_POINTS } from '../src/hook-catalog.js'

test('removed workflow events are labeled legacy without disabling saved older-host configurations', async () => {
  const client = await readFile(new URL('../src/client/types.ts', import.meta.url), 'utf8')
  for (const id of ['workflow.start', 'workflow.end']) {
    const point = HOOK_MOUNT_POINTS.find(point => point.id === id)
    assert(point)
    assert.equal(point.defaultEnabled, false)
    assert.match(point.descEn, /Removed in DSH 0\.3\.0-rc\.3/)
    assert(client.includes(point.descEn))
    assert(client.includes(point.descZh))
  }
})
