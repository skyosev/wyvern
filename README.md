# Wyvern starter

The starter application for [wyvern-framework](https://github.com/skyosev/wyvern-framework), a Laravel-inspired web framework for TypeScript. Clone it to begin a new application.

> **Status: experimental.** The framework is at version 0.1.0 and has no validation, sessions, CSRF protection or pages yet. Work began in December 2026 and is active. Pull both repositories together, because they change together. Do not run it in production.

You get the routes `/` and `/api/version`, the models `User` and `Post` with a relationship between them, migrations, factories, a seeder, and tests that run against Postgres. Node.js runs the `.ts` files directly, so there is no build step.

## Start

You need Node.js 26 or later, and Docker for the Postgres database.

1. Clone both repositories into the same folder. The starter finds the framework at `../wyvern-framework`, because the framework is not on npm yet.

   ```sh
   git clone https://github.com/skyosev/wyvern-framework.git
   git clone https://github.com/skyosev/wyvern.git
   ```

2. Build the framework, and start its Postgres, which has a database `wyvern` on port 55432:

   ```sh
   cd wyvern-framework
   npm install
   npm run build
   docker compose up -d --wait
   ```

3. Install the starter, and create its settings:

   ```sh
   cd ../wyvern
   npm install
   cp .env.example .env
   node main.ts key:generate
   ```

   `.env` already names the database of step 2. That Postgres keeps its data in memory, and loses it when the container stops. To keep your data, use a Postgres of your own, and change `DATABASE_URL`.

4. Create the tables and a first user, and start the server. It starts again when you change a file.

   ```sh
   node main.ts migrate
   node main.ts db:seed
   npm run dev
   ```

Open <http://localhost:8000/api/version>. It shows `{"wyvern":"0.1.0"}`.

## Add your first route

1. Create `app/handlers/posts.ts`:

   ```ts
   import { Post } from '#app/models/post.ts'

   export async function listPosts(): Promise<Response> {
     return Response.json(await Post.query().with('user').latest().paginate(10))
   }
   ```

2. Register it in `routes/api.ts`:

   ```ts
   import type { Router } from 'wyvern-framework'
   import { listPosts } from '#app/handlers/posts.ts'
   import { showVersion } from '#app/handlers/version.ts'

   export function api(route: Router): void {
     route.get('/version', showVersion)
     route.get('/posts', listPosts)
   }
   ```

3. Test it in `tests/list-posts.test.ts`:

   ```ts
   import assert from 'node:assert/strict'
   import { PostFactory } from '../database/factories/post.ts'
   import { test } from './test.ts'

   test('lists the posts with their authors', async ({ client }) => {
     await PostFactory.create({ title: 'Hello' })

     const response = await client.get('/api/posts')

     response.assertOk()
     assert.equal(response.json().data[0].title, 'Hello')
     assert.equal(response.json().data[0].user.name, 'User 1')
   })
   ```

4. Run `npm test` and `npm run types:check`.

`PostFactory` also makes the author, with the name `User 1`. `client` sends a request to your application without a server.

The tests need Postgres to run, and a user that may create databases. They do not touch the data of your application: each test file gets its own copy of the tables, and each test is rolled back.

## What is inside

| Path | What it holds |
|---|---|
| `main.ts` | The entry point: the server and every command |
| `bootstrap/app.ts` | Connects the settings, routes, migrations and seeder |
| `routes/` | `web.ts`, and `api.ts` whose paths start with `/api` |
| `app/handlers/` | The functions that answer requests |
| `app/models/` | `User` and `Post` |
| `config/app.ts` | The trusted proxies and hosts |
| `database/` | Migrations, factories and the seeder |
| `tests/` | The tests |

To add a migration, write its file in `database/migrations/` and add it to the list in `index.ts` there. The [framework's README](https://github.com/skyosev/wyvern-framework#commands) lists the commands.

## Make it yours

- Remove the history of the starter: delete the folder `.git`, and run `git init`.
- Change the name in `package.json`, and `APP_NAME` in `.env.example` and `.env`.
- Replace `User`, `Post` and their migrations, factories, seeder and tests with your own.
- On a server, set `APP_ENV` to `production` and `APP_URL` to your address. The application then answers only that host and its subdomains. `config/app.ts` has the lists for more hosts and for your load balancers.

## License

[MIT](LICENSE)
