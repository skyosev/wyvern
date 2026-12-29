import { version } from 'laravel'

export function showVersion(): Response {
  return Response.json({ laravel: version })
}
