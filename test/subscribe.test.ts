import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@upstash/redis', () => ({
  Redis: vi.fn().mockImplementation(() => ({
    zadd: vi.fn().mockResolvedValue(1),
  })),
}));

const env = {
  KV_REST_API_URL: 'https://fake.upstash.io',
  KV_REST_API_TOKEN: 'fake-token',
};

beforeEach(() => {
  vi.stubEnv('KV_REST_API_URL', env.KV_REST_API_URL);
  vi.stubEnv('KV_REST_API_TOKEN', env.KV_REST_API_TOKEN);
  vi.resetModules();
});

function makeRequest(body: unknown, origin?: string): Request {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (origin) headers['origin'] = origin;
  return new Request('https://www.qtmcoin.com/api/subscribe', {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
}

describe('POST /api/subscribe', () => {
  it('accepts a valid email', async () => {
    const { POST } = await import('../app/api/subscribe/route');
    const res = await POST(makeRequest({ email: 'user@example.com' }, 'https://www.qtmcoin.com'));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.ok).toBe(true);
  });

  it('rejects invalid email', async () => {
    const { POST } = await import('../app/api/subscribe/route');
    const res = await POST(makeRequest({ email: 'not-an-email' }));
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toBe('Invalid email');
  });

  it('rejects missing email', async () => {
    const { POST } = await import('../app/api/subscribe/route');
    const res = await POST(makeRequest({}));
    expect(res.status).toBe(400);
  });

  it('rejects empty email', async () => {
    const { POST } = await import('../app/api/subscribe/route');
    const res = await POST(makeRequest({ email: '' }));
    expect(res.status).toBe(400);
  });

  it('sets CORS headers for allowed origin', async () => {
    const { POST } = await import('../app/api/subscribe/route');
    const res = await POST(makeRequest({ email: 'a@b.com' }, 'https://qtmcoin.github.io'));
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://qtmcoin.github.io');
  });

  it('defaults CORS to primary domain for unknown origin', async () => {
    const { POST } = await import('../app/api/subscribe/route');
    const res = await POST(makeRequest({ email: 'a@b.com' }, 'https://evil.com'));
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://www.qtmcoin.com');
  });
});

describe('OPTIONS /api/subscribe', () => {
  it('returns 204 with CORS headers', async () => {
    const { OPTIONS } = await import('../app/api/subscribe/route');
    const req = new Request('https://www.qtmcoin.com/api/subscribe', {
      method: 'OPTIONS',
      headers: { origin: 'https://qtmcoin.com' },
    });
    const res = await OPTIONS(req);
    expect(res.status).toBe(204);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://qtmcoin.com');
    expect(res.headers.get('Access-Control-Allow-Methods')).toContain('POST');
  });
});
