import { factory } from 'wyvern-framework'
import { Post } from '#app/models/post.ts'
import { UserFactory } from './user.ts'

export const PostFactory = factory(Post, (n) => ({
  userId: UserFactory,
  title: `Post ${n}`,
  body: 'This is the body of the post.',
}))
