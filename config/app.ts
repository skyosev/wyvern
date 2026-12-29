import type { AppConfig } from 'wyvern-framework'

export const config: AppConfig = {
  // The addresses of your load balancers and proxies, such as '10.0.0.5' or '10.0.0.0/8'. Only their
  // X-Forwarded-* headers are used. The outer proxy must replace X-Forwarded-Proto and X-Forwarded-Host,
  // and not pass on what a visitor sent, because the application believes these values.
  trustedProxies: [],

  // More hosts that the application answers in production, such as 'example.org' or '*.example.org' for its
  // subdomains. The host of APP_URL and its subdomains are always accepted.
  trustedHosts: [],
}
