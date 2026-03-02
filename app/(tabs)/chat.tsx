import React, { useState, useEffect, useRef } from 'react';
import { View, FlatList, ActivityIndicator, Pressable, Text } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { MessageBubble } from '@/components/message-bubble';
import { ChatInput } from '@/components/chat-input';
import { ModelSelector } from '@/components/model-selector';
import { useChat } from '@/lib/chat-context';
import { useColors } from '@/hooks/use-colors';
import { aiService } from '@/lib/ai-service';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { cn } from '@/lib/utils';

export default function ChatScreen() {
  const { currentSession, addMessage, setCurrentModel, currentModel, createNewChat } = useChat();
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const colors = useColors();

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (currentSession && currentSession.messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [currentSession?.messages]);



  const handleSendMessage = async (message: string) => {
    addMessage('user', message);
    setIsLoading(true);

    try {
      const response = await aiService.sendMessage(message, {
        model: currentModel,
        temperature: 0.7,
        maxTokens: 1000,
      });
      addMessage('assistant', response.content);
    } catch (error) {
      console.error('Error sending message:', error);
      addMessage('assistant', 'Sorry, I encountered an error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoicePress = () => {
    setIsRecording(!isRecording);
  };

  const handleModelChange = (modelName: string) => {
    setCurrentModel(modelName);
  };

  const handleNewChat = () => {
    createNewChat();
  };

  const messages = currentSession?.messages || [];

  return (
    <ScreenContainer className="flex-1 bg-background" edges={['top', 'left', 'right']}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
        <View className="flex-row items-center gap-2">
          <MaterialIcons name="flag" size={24} color={colors.primary} />
          <Text className="text-xl font-bold text-primary">Bharat AI</Text>
        </View>
        <Pressable
          onPress={handleNewChat}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          className="p-2"
        >
          <MaterialIcons name="add-circle" size={24} color={colors.primary} />
        </Pressable>
      </View>

      {/* Model Selector */}
      <View className="px-4 py-3">
        <ModelSelector currentModel={currentModel} onModelChange={handleModelChange} />
      </View>

      {/* Messages List */}
      {messages.length === 0 ? (
        <View className="flex-1 items-center justify-center px-4">
          <MaterialIcons name="smart-toy" size={64} color={colors.primary} />
          <Text className="text-2xl font-bold text-foreground mt-4 text-center">
            Welcome to Bharat AI
          </Text>
          <Text className="text-base text-muted mt-2 text-center">
            Start a conversation with your AI assistant powered by advanced language models.
          </Text>
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MessageBubble
              role={item.role}
              content={item.content}
              timestamp={item.timestamp}
            />
          )}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
          showsVerticalScrollIndicator={false}
          onEndReachedThreshold={0.1}
        />
      )}

      {/* Loading Indicator */}
      {isLoading && (
        <View className="flex-row items-center justify-center px-4 py-3 gap-2">
          <ActivityIndicator color={colors.primary} size="small" />
          <Text className="text-sm text-muted">Bharat AI is thinking...</Text>
        </View>
      )}

      {/* Chat Input */}
      <ChatInput
        onSendMessage={handleSendMessage}
        onVoicePress={handleVoicePress}
        isLoading={isLoading}
        isRecording={isRecording}
      />
    </ScreenContainer>
  );
}
