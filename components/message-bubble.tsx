import React from 'react';
import { View, Text, Pressable } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { cn } from '@/lib/utils';

interface MessageBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  onCopy?: () => void;
}

export function MessageBubble({ role, content, timestamp, onCopy }: MessageBubbleProps) {
  const isUser = role === 'user';
  const timeString = new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleCopy = async () => {
    try {
      await Clipboard.setStringAsync(content);
      onCopy?.();
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  return (
    <View
      className={cn(
        'flex-row gap-2 mb-4',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      <Pressable
        onLongPress={handleCopy}
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.7 : 1,
          },
        ]}
        className={cn(
          'max-w-xs px-4 py-3 rounded-2xl',
          isUser
            ? 'bg-primary rounded-br-none'
            : 'bg-surface rounded-bl-none border border-border'
        )}
      >
        <Text
          className={cn(
            'text-base leading-relaxed',
            isUser ? 'text-background font-medium' : 'text-foreground'
          )}
        >
          {content}
        </Text>
        <Text
          className={cn(
            'text-xs mt-1',
            isUser ? 'text-background opacity-70' : 'text-muted'
          )}
        >
          {timeString}
        </Text>
      </Pressable>
    </View>
  );
}
