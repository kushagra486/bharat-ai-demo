import React, { useState, useEffect } from 'react';
import { View, TextInput, Pressable, Text, ActivityIndicator } from 'react-native';
import { cn } from '@/lib/utils';
import { useColors } from '@/hooks/use-colors';
import { voiceService } from '@/lib/voice-service';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onVoicePress?: () => void;
  isLoading?: boolean;
  isRecording?: boolean;
}

export function ChatInput({
  onSendMessage,
  onVoicePress,
  isLoading = false,
  isRecording = false,
}: ChatInputProps) {
  const [message, setMessage] = useState('');
  const colors = useColors();

  useEffect(() => {
    voiceService.initialize();
    return () => {
      voiceService.cleanup();
    };
  }, []);

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleVoiceToggle = async () => {
    if (isRecording) {
      const result = await voiceService.stopRecording();
      if (result && onVoicePress) {
        onVoicePress();
      }
    } else {
      try {
        await voiceService.startRecording();
        if (onVoicePress) {
          onVoicePress();
        }
      } catch (error) {
        console.error('Voice recording error:', error);
      }
    }
  };

  return (
    <View className="flex-row items-end gap-2 px-4 py-3 bg-background border-t border-border">
      <View className="flex-1 flex-row items-center bg-surface rounded-2xl px-4 py-2 border border-border">
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Ask Bharat AI..."
          placeholderTextColor={colors.muted}
          multiline
          maxLength={1000}
          editable={!isLoading && !isRecording}
          className="flex-1 text-foreground text-base"
          style={{ maxHeight: 100 }}
        />
      </View>

      <Pressable
        onPress={handleVoiceToggle}
        disabled={isLoading}
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.7 : 1,
            transform: [{ scale: pressed ? 0.95 : 1 }],
          },
        ]}
        className={cn(
          'w-10 h-10 rounded-full items-center justify-center',
          isRecording
            ? 'bg-error'
            : 'bg-success'
        )}
      >
        {isRecording ? (
          <MaterialIcons name="stop" size={20} color={colors.background} />
        ) : (
          <MaterialIcons name="mic" size={20} color={colors.background} />
        )}
      </Pressable>

      <Pressable
        onPress={handleSend}
        disabled={!message.trim() || isLoading || isRecording}
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.7 : 1,
            transform: [{ scale: pressed ? 0.95 : 1 }],
          },
        ]}
        className={cn(
          'w-10 h-10 rounded-full items-center justify-center',
          !message.trim() || isLoading || isRecording
            ? 'bg-muted opacity-50'
            : 'bg-primary'
        )}
      >
        {isLoading ? (
          <ActivityIndicator color={colors.background} size="small" />
        ) : (
          <MaterialIcons name="send" size={20} color={colors.background} />
        )}
      </Pressable>
    </View>
  );
}
