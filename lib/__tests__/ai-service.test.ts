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

  it('should contain Gemini model', () => {
    const models = aiService.getAvailableModels();
    const gemini = models.find((m) => m.name === 'Gemini');
    expect(gemini).toBeDefined();
    expect(gemini?.provider).toBe('Google');
  });

  it('should contain GPT-4 model', () => {
    const models = aiService.getAvailableModels();
    const gpt4 = models.find((m) => m.name === 'GPT-4');
    expect(gpt4).toBeDefined();
    expect(gpt4?.provider).toBe('OpenAI');
  });

  it('should validate model existence', () => {
    expect(aiService.isValidModel('Gemini')).toBe(true);
    expect(aiService.isValidModel('GPT-4')).toBe(true);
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
      model: 'Gemini',
    });

    expect(response).toHaveProperty('content');
    expect(response).toHaveProperty('model');
    expect(response).toHaveProperty('timestamp');
    expect(typeof response.content).toBe('string');
    expect(response.model).toBe('Gemini');
    expect(typeof response.timestamp).toBe('number');
  });

  it('should handle demo mode gracefully', async () => {
    const response = await aiService.sendMessage('Test message', {
      model: 'Gemini',
    });

    expect(response.content).toBeDefined();
    expect(response.content.length).toBeGreaterThan(0);
  });

  it('should process vision images', async () => {
    const result = await aiService.processImage('mock-uri', 'facial');
    expect(result).toBeDefined();
  });

  it('should handle audio processing', async () => {
    const response = await aiService.processAudio('mock-audio-uri', 'Gemini');
    expect(response).toHaveProperty('content');
    expect(response).toHaveProperty('model');
  });
});
