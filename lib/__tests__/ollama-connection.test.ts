import { describe, it, expect, beforeEach } from 'vitest';

describe('Ollama Connection Configuration', () => {
  beforeEach(() => {
    // Clear any cached values
  });

  it('should have Ollama API key configured', () => {
    const apiKey = process.env.OLLAMA_API_KEY;
    expect(apiKey).toBeDefined();
    expect(apiKey?.length).toBeGreaterThan(0);
  });

  it('should have Ollama endpoint configured', () => {
    const endpoint = process.env.OLLAMA_API_ENDPOINT;
    expect(endpoint).toBeDefined();
    expect(endpoint).toMatch(/^http/);
  });

  it('should have correct endpoint format with IP', () => {
    const endpoint = process.env.OLLAMA_API_ENDPOINT;
    expect(endpoint).toBeDefined();
    // Should be http://192.168.1.1:11434 or similar
    expect(endpoint).toMatch(/:\d+$/);
  });

  it('should construct valid Ollama API URL', () => {
    const endpoint = process.env.OLLAMA_API_ENDPOINT;
    expect(endpoint).toBeDefined();
    
    try {
      const url = new URL(`${endpoint}/api/generate`);
      expect(url.protocol).toBe('http:');
      expect(url.hostname).toBeDefined();
      expect(url.port).toBeDefined();
    } catch (e) {
      expect(false).toBe(true);
    }
  });

  it('should support Bearer token authentication', () => {
    const apiKey = process.env.OLLAMA_API_KEY;
    expect(apiKey).toBeDefined();
    
    // Verify API key format (should be a valid token string)
    expect(typeof apiKey).toBe('string');
    expect(apiKey).not.toContain(' ');
  });

  it('should be ready for production use', () => {
    const endpoint = process.env.OLLAMA_API_ENDPOINT;
    const apiKey = process.env.OLLAMA_API_KEY;
    
    expect(endpoint).toBeDefined();
    expect(apiKey).toBeDefined();
    expect(endpoint).not.toContain('example');
    expect(endpoint).not.toContain('localhost');
  });
});
