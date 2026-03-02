import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, Switch, Alert } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useColors } from '@/hooks/use-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useChat } from '@/lib/chat-context';
import { LLM_MODELS } from '@/lib/llm-models';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { cn } from '@/lib/utils';

export default function SettingsScreen() {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const { currentModel, setCurrentModel, allSessions, deleteSession } = useChat();
  const [isDarkMode, setIsDarkMode] = useState(colorScheme === 'dark');

  const handleClearHistory = () => {
    Alert.alert(
      'Clear Chat History',
      'Are you sure you want to delete all chat conversations? This action cannot be undone.',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Delete',
          onPress: () => {
            allSessions.forEach((session) => deleteSession(session.id));
          },
          style: 'destructive',
        },
      ]
    );
  };

  return (
    <ScreenContainer className="flex-1 bg-background" edges={['top', 'left', 'right']}>
      {/* Header */}
      <View className="flex-row items-center gap-2 px-4 py-3 border-b border-border">
        <MaterialIcons name="settings" size={24} color={colors.primary} />
        <Text className="text-xl font-bold text-primary">Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* AI Model Section */}
        <View className="px-4 py-4">
          <Text className="text-sm font-bold text-muted uppercase mb-3">AI Model</Text>

          <View className="bg-surface rounded-2xl border border-border overflow-hidden">
            {LLM_MODELS.map((model, index) => (
              <Pressable
                key={model.id}
                onPress={() => setCurrentModel(model.name)}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                className={cn(
                  'flex-row items-center justify-between px-4 py-3',
                  index !== LLM_MODELS.length - 1 && 'border-b border-border'
                )}
              >
                <View className="flex-1">
                  <Text className="text-base font-semibold text-foreground">
                    {model.name}
                  </Text>
                  <Text className="text-xs text-muted mt-1">{model.provider}</Text>
                </View>

                {currentModel === model.name && (
                  <View className="w-6 h-6 rounded-full bg-primary items-center justify-center">
                    <MaterialIcons name="check" size={16} color={colors.background} />
                  </View>
                )}
              </Pressable>
            ))}
          </View>

          <Text className="text-xs text-muted mt-2">
            Selected model will be used for all new conversations
          </Text>
        </View>

        {/* Display Settings */}
        <View className="px-4 py-4">
          <Text className="text-sm font-bold text-muted uppercase mb-3">Display</Text>

          <View className="bg-surface rounded-2xl border border-border px-4 py-3">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <MaterialIcons name="dark-mode" size={20} color={colors.primary} />
                <Text className="text-base font-semibold text-foreground">Dark Mode</Text>
              </View>
              <Switch
                value={isDarkMode}
                onValueChange={setIsDarkMode}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={isDarkMode ? colors.background : colors.muted}
              />
            </View>
          </View>
        </View>

        {/* Data Management */}
        <View className="px-4 py-4">
          <Text className="text-sm font-bold text-muted uppercase mb-3">Data Management</Text>

          <View className="bg-surface rounded-2xl border border-border overflow-hidden">
            <View className="px-4 py-3 border-b border-border">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-3">
                  <MaterialIcons name="storage" size={20} color={colors.primary} />
                  <View>
                    <Text className="text-base font-semibold text-foreground">
                      Chat History
                    </Text>
                    <Text className="text-xs text-muted mt-1">
                      {allSessions.length} conversation{allSessions.length !== 1 ? 's' : ''}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <Pressable
              onPress={handleClearHistory}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              className="px-4 py-3"
            >
              <View className="flex-row items-center gap-3">
                <MaterialIcons name="delete" size={20} color={colors.error} />
                <Text className="text-base font-semibold text-error">Clear All History</Text>
              </View>
            </Pressable>
          </View>

          <Text className="text-xs text-muted mt-2">
            Deleting chat history cannot be undone
          </Text>
        </View>

        {/* About Section */}
        <View className="px-4 py-4">
          <Text className="text-sm font-bold text-muted uppercase mb-3">About</Text>

          <View className="bg-surface rounded-2xl border border-border px-4 py-4 gap-3">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-muted">App Version</Text>
              <Text className="text-sm font-semibold text-foreground">1.0.0</Text>
            </View>

            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-muted">Build</Text>
              <Text className="text-sm font-semibold text-foreground">2026.03.02</Text>
            </View>

            <View className="border-t border-border pt-3 mt-3">
              <Text className="text-xs text-muted leading-relaxed">
                Bharat AI is an advanced AI chatbot powered by cutting-edge language models and
                vision capabilities. Featuring facial recognition, object detection, emotion
                analysis, and more.
              </Text>
            </View>
          </View>
        </View>

        {/* Features Section */}
        <View className="px-4 py-4 pb-8">
          <Text className="text-sm font-bold text-muted uppercase mb-3">Features</Text>

          <View className="bg-surface rounded-2xl border border-border overflow-hidden">
            {[
              { icon: 'chat', name: 'AI Chat', status: true },
              { icon: 'face', name: 'Facial Recognition', status: true },
              { icon: 'category', name: 'Object Detection', status: true },
              { icon: 'sentiment-very-satisfied', name: 'Emotion Analysis', status: true },
              { icon: 'pan-tool', name: 'Hand Gesture Drawing', status: true },
              { icon: 'light-mode', name: 'Shadow Imaging', status: true },
              { icon: 'mic', name: 'Voice Assistance', status: true },
            ].map((feature, index) => (
              <View
                key={feature.name}
                className={cn(
                  'flex-row items-center justify-between px-4 py-3',
                  index !== 6 && 'border-b border-border'
                )}
              >
                <View className="flex-row items-center gap-3">
                  <MaterialIcons name={feature.icon as any} size={20} color={colors.primary} />
                  <Text className="text-base text-foreground">{feature.name}</Text>
                </View>
                {feature.status && (
                  <MaterialIcons name="check-circle" size={20} color={colors.success} />
                )}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
