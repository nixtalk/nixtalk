import type express from 'express';

function normalizeOrigin(raw: string): string | null {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed || trimmed === '*') return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return parsed.origin;
  } catch {
    return null;
  }
}

/**
 * Parses ALLOWED_ORIGINS (and optional APP_URL / VITE_PUBLIC_URL) into a strict origin allowlist.
 * Wildcard "*" is intentionally ignored so authenticated API routes never expose wildcard CORS.
 */
export function parseAllowedOrigins(env: NodeJS.ProcessEnv = process.env): string[] {
  const candidates: string[] = [];
  if (env.ALLOWED_ORIGINS) {
    candidates.push(...env.ALLOWED_ORIGINS.split(','));
  }
  if (env.APP_URL) candidates.push(env.APP_URL);
  if (env.VITE_PUBLIC_URL) candidates.push(env.VITE_PUBLIC_URL);

  const unique = new Set<string>();
  for (const item of candidates) {
    const normalized = normalizeOrigin(item);
    if (normalized) unique.add(normalized);
  }
  return Array.from(unique);
}

export function isSameOriginRequest(
  origin: string,
  hostHeader?: string,
  forwardedHostHeader?: string,
  forwardedProtoHeader?: string
): boolean {
  const normalizedOrigin = normalizeOrigin(origin);
  if (!normalizedOrigin) return false;
  let originHost = '';
  try {
    originHost = new URL(normalizedOrigin).host.toLowerCase();
  } catch {
    return false;
  }

  const hosts = new Set<string>();
  if (hostHeader) hosts.add(hostHeader.split(',')[0].trim().toLowerCase());
  if (forwardedHostHeader) hosts.add(forwardedHostHeader.split(',')[0].trim().toLowerCase());
  if (!hosts.has(originHost)) return false;

  // If proxy protocol is provided, allow matching scheme (or https behind TLS termination)
  if (forwardedProtoHeader) {
    const proto = forwardedProtoHeader.split(',')[0].trim().toLowerCase();
    const originProto = new URL(normalizedOrigin).protocol.replace(':', '');
    if (proto === 'https' && originProto === 'http') return false;
  }
  return true;
}

export function isOriginAllowed(params: {
  origin?: string;
  allowedOrigins: string[];
  host?: string;
  forwardedHost?: string;
  forwardedProto?: string;
}): boolean {
  const { origin, allowedOrigins, host, forwardedHost, forwardedProto } = params;
  // Non-browser requests (health checks, server-to-server, curl) have no Origin header.
  if (!origin) return true;
  const normalized = normalizeOrigin(origin);
  if (!normalized) return false;
  if (allowedOrigins.includes(normalized)) return true;
  return isSameOriginRequest(normalized, host, forwardedHost, forwardedProto);
}

export function createCorsMiddleware(allowedOrigins: string[]): express.RequestHandler {
  return (req, res, next) => {
    const originHeader = typeof req.headers.origin === 'string' ? req.headers.origin : undefined;
    if (!originHeader) {
      return next();
    }

    const allowed = isOriginAllowed({
      origin: originHeader,
      allowedOrigins,
      host: typeof req.headers.host === 'string' ? req.headers.host : undefined,
      forwardedHost:
        typeof req.headers['x-forwarded-host'] === 'string'
          ? req.headers['x-forwarded-host']
          : undefined,
      forwardedProto:
        typeof req.headers['x-forwarded-proto'] === 'string'
          ? req.headers['x-forwarded-proto']
          : undefined,
    });

    if (!allowed) {
      if (req.path.startsWith('/api/')) {
        return res.status(403).json({ error: 'Cross-origin request denied by CORS policy.' });
      }
      return next();
    }

    const normalizedOrigin = normalizeOrigin(originHeader);
    if (normalizedOrigin) {
      res.setHeader('Access-Control-Allow-Origin', normalizedOrigin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Credentials', 'true');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type, X-Requested-With');
    }

    if (req.method === 'OPTIONS') {
      return res.status(204).end();
    }
    return next();
  };
}
