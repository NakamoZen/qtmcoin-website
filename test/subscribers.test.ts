import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@upstash/redis', () => ({
  Redis: vi.fn().mockImplementation(() => ({
    zrange: vi.fn().mockResolvedValue(['alice@example.com', '1700000000000', 'bob@example.com', '1700000001000']),
  })),
}));

beforeEach(() => {
  vi.resetModules();
});

function makeRequest(key: string): Request {
  return new Request(`https://www.qtmcoin.com/api/subscribers?key=${key}`, {
    method: 'GET',
  });
}

describe('GET /api/subscribers', () => {
  it('rejects when ADMIN_KEY is not configured', async () => {
    vi.stubEnv('KV_REST_API_URL', 'https://fake.upstash.io');
    vi.stubEnv('KV_REST_API_TOKEN', 'fake-token');
    vi.stubEnv('ADMIN_KEY', '');
    const { GET } = await import('../app/api/subscribers/route');
    const res = await GET(makeRequest('anything'));
    expect(res.status).toBe(503);
  });

  it('rejects with wrong key', async () => {
    vi.stubEnv('ADMIN_KEY', 'correct-key-12345');
    vi.stubEnv('KV_REST_API_URL', 'https://fake.upstash.io');
    vi.stubEnv('KV_REST_API_TOKEN', 'fake-token');
    const { GET } = await import('../app/api/subscribers/route');
    const res = await GET(makeRequest('wrong-key'));
    expect(res.status).toBe(401);
  });

  it('returns subscribers with correct key', async () => {
    vi.stubEnv('ADMIN_KEY', 'my-secret-key-123');
    vi.stubEnv('KV_REST_API_URL', 'https://fake.upstash.io');
    vi.stubEnv('KV_REST_API_TOKEN', 'fake-token');
    const { GET } = await import('../app/api/subscribers/route');
    const res = await GET(makeRequest('my-secret-key-123'));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.total).toBe(2);
    expect(data.subscribers[0].email).toBe('alice@example.com');
  });

  it('rejects when Redis is not configured', async () => {
    vi.stubEnv('ADMIN_KEY', 'my-key-1234567890');
    vi.stubEnv('KV_REST_API_URL', '');
    vi.stubEnv('KV_REST_API_TOKEN', '');
    const { GET } = await import('../app/api/subscribers/route');
    const res = await GET(makeRequest('my-key-1234567890'));
    expect(res.status).toBe(503);
  });
});
