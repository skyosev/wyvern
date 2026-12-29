import assert from 'node:assert/strict'
import { isUniqueViolation } from 'wyvern-framework'
import { Post } from '#app/models/post.ts'
import { PostFactory } from '../database/factories/post.ts'
import { UserFactory } from '../database/factories/user.ts'
import { test } from './test.ts'

test('stores a post with its author', async () => {
  await PostFactory.create({ title: 'Hello' })

  const post = await Post.query().with('user').firstOrFail()

  assert.equal(post.title, 'Hello')
  assert.equal(post.votes, 0)
  assert.ok(post.user.value.name)
})

test('does not show the password', async () => {
  const user = await UserFactory.create({ password: 'secret-42' })

  assert.doesNotMatch(JSON.stringify(user), /secret-42/)
})

test('refuses a second post with the same title', async () => {
  await PostFactory.create({ title: 'Hello' })

  await assert.rejects(PostFactory.create({ title: 'Hello' }), (error) =>
    isUniqueViolation(error, 'posts_title_unique'),
  )
  assert.equal(await Post.query().count(), 1)
})
