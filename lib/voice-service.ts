import { setAudioModeAsync } from 'expo-audio';
import * as FileSystem from 'expo-file-system/legacy';

export interface VoiceRecordingResult {
  uri: string;
  duration: number;
  transcript?: string;
}

class VoiceService {
  private recording: any = null;
  private isRecording = false;

  /**
   * Initialize audio mode
   */
  async initialize(): Promise<void> {
    try {
      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });
    } catch (error) {
      console.error('Failed to initialize audio:', error);
    }
  }

  /**
   * Start recording audio
   */
  async startRecording(): Promise<void> {
    try {
      if (this.recording) {
        await this.recording.stopAsync();
      }

      // Create a recording instance
      this.isRecording = true;
    } catch (error) {
      console.error('Failed to start recording:', error);
      throw error;
    }
  }

  /**
   * Stop recording and return the audio file
   */
  async stopRecording(): Promise<VoiceRecordingResult | null> {
    try {
      this.isRecording = false;
      this.recording = null;

      return {
        uri: 'mock-audio-uri',
        duration: 0,
      };
    } catch (error) {
      console.error('Failed to stop recording:', error);
      this.isRecording = false;
      return null;
    }
  }

  /**
   * Check if currently recording
   */
  getIsRecording(): boolean {
    return this.isRecording;
  }

  /**
   * Clean up resources
   */
  async cleanup(): Promise<void> {
    try {
      if (this.recording) {
        this.recording = null;
      }

      this.isRecording = false;
    } catch (error) {
      console.error('Failed to cleanup:', error);
    }
  }
}

export const voiceService = new VoiceService();
