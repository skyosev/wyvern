import assert from 'node:assert/strict'
import { version } from 'laravel'
import { test } from './test.ts'

test('shows the version', async ({ client }) => {
  const response = await client.get('/api/version')

  response.assertOk()
  assert.deepEqual(response.json(), { laravel: version })
})
