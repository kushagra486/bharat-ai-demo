import React, { useState } from 'react';
import { View, Text, Pressable, Modal, FlatList, ScrollView } from 'react-native';
import { cn } from '@/lib/utils';
import { LLM_MODELS } from '@/lib/llm-models';
import { useColors } from '@/hooks/use-colors';

interface ModelSelectorProps {
  currentModel: string;
  onModelChange: (modelId: string) => void;
}

export function ModelSelector({ currentModel, onModelChange }: ModelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const colors = useColors();

  const current = LLM_MODELS.find((m) => m.name === currentModel) || LLM_MODELS[0];

  const handleSelectModel = (modelName: string) => {
    onModelChange(modelName);
    setIsOpen(false);
  };

  return (
    <>
      <Pressable
        onPress={() => setIsOpen(true)}
        style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
        className="flex-row items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border"
      >
        <Text className="text-xs text-muted">Model:</Text>
        <Text className="text-sm font-semibold text-primary">{current.name}</Text>
      </Pressable>

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable
          onPress={() => setIsOpen(false)}
          className="flex-1 bg-black/50 justify-end"
        >
          <Pressable
            onPress={(e) => e.stopPropagation()}
            className="bg-surface rounded-t-3xl px-4 pt-4 pb-6"
          >
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-bold text-foreground">Select Model</Text>
              <Pressable
                onPress={() => setIsOpen(false)}
                className="p-2"
              >
                <Text className="text-2xl text-muted">×</Text>
              </Pressable>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              className="max-h-96"
            >
              {LLM_MODELS.map((model) => (
                <Pressable
                  key={model.id}
                  onPress={() => handleSelectModel(model.name)}
                  style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                  className={cn(
                    'p-4 rounded-xl mb-2 border',
                    currentModel === model.name
                      ? 'bg-primary/20 border-primary'
                      : 'bg-background border-border'
                  )}
                >
                  <View className="flex-row justify-between items-start">
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-foreground">
                        {model.name}
                      </Text>
                      <Text className="text-xs text-muted mt-1">
                        {model.provider}
                      </Text>
                      <Text className="text-sm text-muted mt-2">
                        {model.description}
                      </Text>
                    </View>
                    {currentModel === model.name && (
                      <View className="ml-2 w-5 h-5 rounded-full bg-primary items-center justify-center">
                        <Text className="text-background text-xs font-bold">✓</Text>
                      </View>
                    )}
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
