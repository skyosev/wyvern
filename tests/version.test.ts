import assert from 'node:assert/strict'
import { version } from 'wyvern-framework'
import { test } from './test.ts'

test('shows the version', async ({ client }) => {
  const response = await client.get('/api/version')

  response.assertOk()
  assert.deepEqual(response.json(), { wyvern: version })
})
