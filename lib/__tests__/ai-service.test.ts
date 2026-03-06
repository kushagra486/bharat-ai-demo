import { describe, it, expect, beforeEach, vi } from 'vitest';
import { aiService } from '../ai-service';
import { LLM_MODELS } from '../llm-models';

describe('AI Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should have available models', () => {
    const models = aiService.getAvailableModels();
    expect(models).toBeDefined();
    expect(models.length).toBeGreaterThan(0);
  });

  it('should contain Llama 2 model', () => {
    const models = aiService.getAvailableModels();
    const llama = models.find((m) => m.name === 'Llama 2');
    expect(llama).toBeDefined();
    expect(llama?.provider).toBe('Meta');
  });

  it('should contain Mistral model', () => {
    const models = aiService.getAvailableModels();
    const mistral = models.find((m) => m.name === 'Mistral');
    expect(mistral).toBeDefined();
    expect(mistral?.provider).toBe('Mistral AI');
  });

  it('should validate model existence', () => {
    expect(aiService.isValidModel('Llama 2')).toBe(true);
    expect(aiService.isValidModel('Mistral')).toBe(true);
    expect(aiService.isValidModel('Neural Chat')).toBe(true);
    expect(aiService.isValidModel('InvalidModel')).toBe(false);
  });

  it('should have correct model structure', () => {
    const models = aiService.getAvailableModels();
    models.forEach((model) => {
      expect(model).toHaveProperty('id');
      expect(model).toHaveProperty('name');
      expect(model).toHaveProperty('description');
      expect(model).toHaveProperty('provider');
      expect(model).toHaveProperty('icon');
    });
  });

  it('should return response with correct structure', async () => {
    const response = await aiService.sendMessage('Hello', {
      model: 'Llama 2',
    });

    expect(response).toHaveProperty('content');
    expect(response).toHaveProperty('model');
    expect(response).toHaveProperty('timestamp');
    expect(typeof response.content).toBe('string');
    expect(response.model).toBe('Llama 2');
    expect(typeof response.timestamp).toBe('number');
  });

  it('should handle demo mode gracefully', async () => {
    const response = await aiService.sendMessage('Test message', {
      model: 'Llama 2',
    });

    expect(response.content).toBeDefined();
    expect(response.content.length).toBeGreaterThan(0);
  });

  it('should process vision images', async () => {
    const result = await aiService.processImage('mock-uri', 'facial');
    expect(result).toBeDefined();
  });

  it('should handle audio processing', async () => {
    const response = await aiService.processAudio('mock-audio-uri', 'Llama 2');
    expect(response).toHaveProperty('content');
    expect(response).toHaveProperty('model');
  });
});
