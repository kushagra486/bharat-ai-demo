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
  private ollamaEndpoint = process.env.OLLAMA_API_ENDPOINT || 'https://api.ollama.example.com';
  private ollamaKey = process.env.OLLAMA_API_KEY;
  private useOllama = !!this.ollamaKey;

  /**
   * Send a message to the AI and get a response
   */
  async sendMessage(
    message: string,
    options: AIRequestOptions
  ): Promise<AIResponse> {
    try {
      // Use Ollama if API key is configured
      if (this.useOllama && this.ollamaKey) {
        return await this.sendMessageToOllama(message, options);
      }

      // Fallback to local backend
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
   * Send message to Ollama API
   */
  private async sendMessageToOllama(
    message: string,
    options: AIRequestOptions
  ): Promise<AIResponse> {
    try {
      const modelName = this.mapModelToOllama(options.model);

      const response = await fetch(`${this.ollamaEndpoint}/api/generate`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.ollamaKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: modelName,
          prompt: message,
          stream: false,
          temperature: options.temperature ?? 0.7,
          num_predict: options.maxTokens ?? 1000,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama API error: ${response.statusText}`);
      }

      const data = await response.json();

      return {
        content: data.response || 'No response from Ollama',
        model: options.model,
        timestamp: Date.now(),
      };
    } catch (error) {
      console.error('Ollama API Error:', error);
      return {
        content: `I'm Bharat AI powered by Ollama. I encountered an issue connecting to the Ollama service. Please check your connection and try again.`,
        model: options.model,
        timestamp: Date.now(),
      };
    }
  }

  /**
   * Map app model names to Ollama model names
   */
  private mapModelToOllama(modelName: string): string {
    const modelMap: Record<string, string> = {
      'Llama 2': 'llama2',
      'Mistral': 'mistral',
      'Neural Chat': 'neural-chat',
      'Dolphin Mixtral': 'dolphin-mixtral',
      'OpenChat': 'openchat',
    };

    return modelMap[modelName] || 'llama2'; // Default to llama2
  }

  /**
   * Process an image with vision capabilities
   */
  async processImage(
    imageUri: string,
    mode: 'facial' | 'object' | 'emotion' | 'gesture' | 'shadow'
  ): Promise<string> {
    try {
      // Use Ollama vision if available
      if (this.useOllama && this.ollamaKey) {
        return await this.processImageWithOllama(imageUri, mode);
      }

      // Fallback to local backend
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
   * Process image with Ollama vision
   */
  private async processImageWithOllama(
    imageUri: string,
    mode: 'facial' | 'object' | 'emotion' | 'gesture' | 'shadow'
  ): Promise<string> {
    try {
      const modePrompts: Record<typeof mode, string> = {
        facial: 'Analyze this image for facial features. Detect faces, estimate age, and provide confidence scores.',
        object: 'Identify all objects in this image. Provide object labels and confidence scores.',
        emotion: 'Analyze the emotions visible in this image. Identify facial expressions and emotional states.',
        gesture: 'Detect hand gestures in this image. Describe the hand positions and gestures.',
        shadow: 'Analyze the shadows in this image. Describe shadow patterns and lighting conditions.',
      };

      const response = await fetch(`${this.ollamaEndpoint}/api/generate`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.ollamaKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llava', // Ollama's vision model
          prompt: modePrompts[mode],
          stream: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama Vision API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.response || `${mode} analysis completed`;
    } catch (error) {
      console.error('Ollama Vision Error:', error);
      return `${mode} analysis unavailable`;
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
      // Use Ollama if available
      if (this.useOllama && this.ollamaKey) {
        return await this.processAudioWithOllama(audioUri, model);
      }

      // Fallback to local backend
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
   * Process audio with Ollama
   */
  private async processAudioWithOllama(
    audioUri: string,
    model: string
  ): Promise<AIResponse> {
    try {
      // Note: This is a placeholder. Ollama's audio support varies by model.
      // In production, you'd need to convert audio to text first using a speech-to-text service.
      return {
        content: 'Audio processing with Ollama requires additional setup. Please use text input for now.',
        model,
        timestamp: Date.now(),
      };
    } catch (error) {
      console.error('Ollama Audio Error:', error);
      return {
        content: 'Audio processing unavailable',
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

  /**
   * Check if Ollama is configured
   */
  isOllamaConfigured(): boolean {
    return this.useOllama;
  }

  /**
   * Get current API endpoint
   */
  getEndpoint(): string {
    return this.useOllama ? this.ollamaEndpoint : this.baseURL;
  }
}

export const aiService = new AIService();
