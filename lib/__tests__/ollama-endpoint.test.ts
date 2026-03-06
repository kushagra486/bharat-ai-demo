import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('Ollama Endpoint Configuration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should have Ollama endpoint configured', () => {
    const endpoint = process.env.OLLAMA_API_ENDPOINT;
    expect(endpoint).toBeDefined();
    expect(endpoint).not.toBe('');
    expect(endpoint?.length).toBeGreaterThan(0);
  });

  it('should have valid endpoint format', () => {
    const endpoint = process.env.OLLAMA_API_ENDPOINT;
    expect(endpoint).toBeDefined();
    // Should start with http:// or https://
    expect(endpoint).toMatch(/^https?:\/\//);
  });

  it('should include localhost or IP address', () => {
    const endpoint = process.env.OLLAMA_API_ENDPOINT;
    expect(endpoint).toBeDefined();
    // Should contain localhost, 127.0.0.1, or a domain
    expect(endpoint).toMatch(/(localhost|127\.0\.0\.1|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  });

  it('should include port number', () => {
    const endpoint = process.env.OLLAMA_API_ENDPOINT;
    expect(endpoint).toBeDefined();
    // Should contain a port number (e.g., :11434, :8000, etc.)
    expect(endpoint).toMatch(/:\d+/);
  });

  it('should construct valid URL', () => {
    const endpoint = process.env.OLLAMA_API_ENDPOINT;
    expect(endpoint).toBeDefined();
    
    try {
      new URL(endpoint!);
      expect(true).toBe(true);
    } catch {
      expect(false).toBe(true);
    }
  });

  it('should be accessible endpoint format', () => {
    const endpoint = process.env.OLLAMA_API_ENDPOINT;
    expect(endpoint).toBeDefined();
    
    // Check if it's a valid format for API calls
    const url = new URL(endpoint!);
    expect(url.protocol).toMatch(/^https?:$/);
    expect(url.hostname).toBeDefined();
    expect(url.port).toBeDefined();
  });
});
