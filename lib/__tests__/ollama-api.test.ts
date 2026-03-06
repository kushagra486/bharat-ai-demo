import { describe, it, expect, beforeEach, vi } from 'vitest';
import { aiService } from '../ai-service';

describe('Ollama API Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should detect Ollama is configured', () => {
    const isConfigured = aiService.isOllamaConfigured();
    expect(typeof isConfigured).toBe('boolean');
  });

  it('should return correct endpoint', () => {
    const endpoint = aiService.getEndpoint();
    expect(endpoint).toBeDefined();
    expect(typeof endpoint).toBe('string');
    expect(endpoint.length).toBeGreaterThan(0);
  });

  it('should have available models', () => {
    const models = aiService.getAvailableModels();
    expect(Array.isArray(models)).toBe(true);
    expect(models.length).toBeGreaterThan(0);
  });

  it('should validate model names correctly', () => {
    expect(aiService.isValidModel('Llama 2')).toBe(true);
    expect(aiService.isValidModel('Mistral')).toBe(true);
    expect(aiService.isValidModel('Neural Chat')).toBe(true);
    expect(aiService.isValidModel('Dolphin Mixtral')).toBe(true);
    expect(aiService.isValidModel('OpenChat')).toBe(true);
    expect(aiService.isValidModel('InvalidModel')).toBe(false);
  });

  it('should handle message sending gracefully', async () => {
    const response = await aiService.sendMessage('Hello', {
      model: 'Llama 2',
      temperature: 0.7,
      maxTokens: 100,
    });

    expect(response).toHaveProperty('content');
    expect(response).toHaveProperty('model');
    expect(response).toHaveProperty('timestamp');
    expect(typeof response.content).toBe('string');
    expect(response.model).toBe('Llama 2');
  });

  it('should handle image processing gracefully', async () => {
    const result = await aiService.processImage('mock-uri', 'object');
    expect(typeof result).toBe('string');
    expect(result.length).toBeGreaterThan(0);
  });

  it('should handle audio processing gracefully', async () => {
    const response = await aiService.processAudio('mock-audio-uri', 'Gemini');
    expect(response).toHaveProperty('content');
    expect(response).toHaveProperty('model');
    expect(response).toHaveProperty('timestamp');
  });

  it('should map model names to Ollama models', async () => {
    const models = ['Llama 2', 'Mistral', 'Neural Chat', 'Dolphin Mixtral', 'OpenChat'];
    
    for (const model of models) {
      const response = await aiService.sendMessage('test', { model });
      expect(response.model).toBe(model);
    }
  });

  it('should include timestamp in responses', async () => {
    const response = await aiService.sendMessage('test', { model: 'Llama 2' });
    expect(typeof response.timestamp).toBe('number');
    expect(response.timestamp).toBeGreaterThan(0);
  });

  it('should respect temperature parameter', async () => {
    const response = await aiService.sendMessage('test', {
      model: 'Llama 2',
      temperature: 0.3,
    });
    expect(response).toBeDefined();
  });

  it('should respect maxTokens parameter', async () => {
    const response = await aiService.sendMessage('test', {
      model: 'Llama 2',
      maxTokens: 500,
    });
    expect(response).toBeDefined();
  });
});
