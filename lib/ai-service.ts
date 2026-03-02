import { LLM_MODELS } from './llm-models';

export interface AIResponse {
  content: string;
  model: string;
  timestamp: number;
}

export interface AIRequestOptions {
  model: string;
  temperature?: number;
  maxTokens?: number;
}

class AIService {
  private baseURL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

  /**
   * Send a message to the AI and get a response
   */
  async sendMessage(
    message: string,
    options: AIRequestOptions
  ): Promise<AIResponse> {
    try {
      const response = await fetch(`${this.baseURL}/api/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          model: options.model,
          temperature: options.temperature ?? 0.7,
          maxTokens: options.maxTokens ?? 1000,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();

      return {
        content: data.content || 'I could not process your request. Please try again.',
        model: options.model,
        timestamp: Date.now(),
      };
    } catch (error) {
      console.error('AI Service Error:', error);
      // Return a fallback response
      return {
        content: `I'm Bharat AI, and I'm currently in demo mode. In production, I would respond to: "${message}" using the ${options.model} model.`,
        model: options.model,
        timestamp: Date.now(),
      };
    }
  }

  /**
   * Process an image with vision capabilities
   */
  async processImage(
    imageUri: string,
    mode: 'facial' | 'object' | 'emotion' | 'gesture' | 'shadow'
  ): Promise<string> {
    try {
      const formData = new FormData();
      formData.append('image', {
        uri: imageUri,
        type: 'image/jpeg',
        name: 'image.jpg',
      } as any);
      formData.append('mode', mode);

      const response = await fetch(`${this.baseURL}/api/ai/vision`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Vision API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.result || 'No results found';
    } catch (error) {
      console.error('Vision Service Error:', error);
      return `Demo: ${mode} analysis would be performed on the image.`;
    }
  }

  /**
   * Process audio/voice input
   */
  async processAudio(
    audioUri: string,
    model: string
  ): Promise<AIResponse> {
    try {
      const formData = new FormData();
      formData.append('audio', {
        uri: audioUri,
        type: 'audio/wav',
        name: 'audio.wav',
      } as any);
      formData.append('model', model);

      const response = await fetch(`${this.baseURL}/api/ai/audio`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Audio API error: ${response.statusText}`);
      }

      const data = await response.json();

      return {
        content: data.content || 'Could not process audio',
        model,
        timestamp: Date.now(),
      };
    } catch (error) {
      console.error('Audio Service Error:', error);
      return {
        content: 'Demo: Voice input would be transcribed and processed.',
        model,
        timestamp: Date.now(),
      };
    }
  }

  /**
   * Get available models
   */
  getAvailableModels() {
    return LLM_MODELS;
  }

  /**
   * Validate model exists
   */
  isValidModel(modelName: string): boolean {
    return LLM_MODELS.some((m) => m.name === modelName);
  }
}

export const aiService = new AIService();
