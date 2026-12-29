import { version } from 'wyvern-framework'

export function showVersion(): Response {
  return Response.json({ wyvern: version })
}
