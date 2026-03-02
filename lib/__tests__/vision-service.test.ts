import { describe, it, expect, beforeEach, vi } from 'vitest';
import { visionService } from '../vision-service';

describe('Vision Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should detect faces', async () => {
    const result = await visionService.detectFaces('mock-image-uri');
    expect(result).toHaveProperty('mode');
    expect(result).toHaveProperty('result');
    expect(result).toHaveProperty('timestamp');
    expect(result.mode).toBe('facial');
  });

  it('should detect objects', async () => {
    const result = await visionService.detectObjects('mock-image-uri');
    expect(result).toHaveProperty('objects');
    expect(result.mode).toBe('object');
    expect(Array.isArray(result.objects)).toBe(true);
  });

  it('should recognize emotions', async () => {
    const result = await visionService.recognizeEmotions('mock-image-uri');
    expect(result).toHaveProperty('emotions');
    expect(result.mode).toBe('emotion');
    expect(Array.isArray(result.emotions)).toBe(true);
  });

  it('should detect hand gestures', async () => {
    const result = await visionService.detectHandGestures('mock-image-uri');
    expect(result).toHaveProperty('mode');
    expect(result.mode).toBe('gesture');
  });

  it('should analyze shadows', async () => {
    const result = await visionService.analyzeShadows('mock-image-uri');
    expect(result).toHaveProperty('mode');
    expect(result.mode).toBe('shadow');
  });

  it('should process any vision mode', async () => {
    const modes = ['facial', 'object', 'emotion', 'gesture', 'shadow'] as const;

    for (const mode of modes) {
      const result = await visionService.processImage('mock-uri', mode);
      expect(result.mode).toBe(mode);
      expect(result).toHaveProperty('result');
      expect(result).toHaveProperty('timestamp');
    }
  });

  it('should return timestamp for all results', async () => {
    const result = await visionService.detectFaces('mock-uri');
    expect(typeof result.timestamp).toBe('number');
    expect(result.timestamp).toBeGreaterThan(0);
  });

  it('should have confidence scores', async () => {
    const result = await visionService.detectFaces('mock-uri');
    expect(typeof result.confidence).toBe('number');
    expect(result.confidence).toBeGreaterThanOrEqual(0);
    expect(result.confidence).toBeLessThanOrEqual(1);
  });

  it('should handle object detection results', async () => {
    const result = await visionService.detectObjects('mock-uri');
    expect(result.objects.length).toBeGreaterThan(0);

    result.objects.forEach((obj) => {
      expect(obj).toHaveProperty('label');
      expect(obj).toHaveProperty('confidence');
      expect(typeof obj.label).toBe('string');
      expect(typeof obj.confidence).toBe('number');
    });
  });

  it('should handle emotion recognition results', async () => {
    const result = await visionService.recognizeEmotions('mock-uri');
    expect(result.emotions.length).toBeGreaterThan(0);

    result.emotions.forEach((emotion) => {
      expect(emotion).toHaveProperty('emotion');
      expect(emotion).toHaveProperty('confidence');
      expect(typeof emotion.emotion).toBe('string');
      expect(typeof emotion.confidence).toBe('number');
    });
  });
});
