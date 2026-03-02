import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, ActivityIndicator } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useColors } from '@/hooks/use-colors';
import { visionService, type VisionMode } from '@/lib/vision-service';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { cn } from '@/lib/utils';

interface VisionFeature {
  id: VisionMode;
  name: string;
  description: string;
  icon: string;
  status: 'ready' | 'processing' | 'completed';
}

export default function VisionScreen() {
  const colors = useColors();
  const [selectedMode, setSelectedMode] = useState<VisionMode>('facial');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const features: VisionFeature[] = [
    {
      id: 'facial',
      name: 'Facial Recognition',
      description: 'Detect and identify faces in real-time',
      icon: 'face',
      status: 'ready',
    },
    {
      id: 'object',
      name: 'Object Recognition',
      description: 'Identify objects and items in your camera',
      icon: 'category',
      status: 'ready',
    },
    {
      id: 'emotion',
      name: 'Emotion Recognition',
      description: 'Analyze facial emotions and expressions',
      icon: 'sentiment-very-satisfied',
      status: 'ready',
    },
    {
      id: 'gesture',
      name: 'Hand Gesture Drawing',
      description: 'Draw using hand gestures in the air',
      icon: 'pan-tool',
      status: 'ready',
    },
    {
      id: 'shadow',
      name: 'Shadow Imaging',
      description: 'Capture and analyze shadow patterns',
      icon: 'light-mode',
      status: 'ready',
    },
  ];

  const handleStartCapture = async () => {
    setIsProcessing(true);
    setResult(null);

    try {
      // In a real app, this would capture from camera
      // For now, we'll use a mock image URI
      const mockImageUri = 'file:///mock-image.jpg';
      const visionResult = await visionService.processImage(mockImageUri, selectedMode);
      setResult(visionResult.result);
    } catch (error) {
      console.error('Vision processing error:', error);
      setResult('Failed to process image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const currentFeature = features.find((f) => f.id === selectedMode);

  return (
    <ScreenContainer className="flex-1 bg-background" edges={['top', 'left', 'right']}>
      {/* Header */}
      <View className="flex-row items-center gap-2 px-4 py-3 border-b border-border">
        <MaterialIcons name="visibility" size={24} color={colors.primary} />
        <Text className="text-xl font-bold text-primary">Vision Features</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Feature Selector */}
        <View className="px-4 py-4">
          <Text className="text-sm font-semibold text-muted mb-3">SELECT MODE</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="gap-2"
          >
            {features.map((feature) => (
              <Pressable
                key={feature.id}
                onPress={() => setSelectedMode(feature.id as VisionMode)}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                className={cn(
                  'px-4 py-3 rounded-xl border',
                  selectedMode === feature.id
                    ? 'bg-primary border-primary'
                    : 'bg-surface border-border'
                )}
              >
                <Text
                  className={cn(
                    'text-sm font-semibold',
                    selectedMode === feature.id ? 'text-background' : 'text-foreground'
                  )}
                >
                  {feature.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Feature Details */}
        {currentFeature && (
          <View className="px-4 py-4 gap-4">
            {/* Feature Info Card */}
            <View className="bg-surface rounded-2xl p-4 border border-border">
              <View className="flex-row items-start gap-3">
                <View className="w-12 h-12 rounded-full bg-primary/20 items-center justify-center">
                  <MaterialIcons name={currentFeature.icon as any} size={24} color={colors.primary} />
                </View>
                <View className="flex-1">
                  <Text className="text-lg font-bold text-foreground">
                    {currentFeature.name}
                  </Text>
                  <Text className="text-sm text-muted mt-1">
                    {currentFeature.description}
                  </Text>
                </View>
              </View>
            </View>

            {/* Camera Preview Placeholder */}
            <View className="bg-background border-2 border-dashed border-border rounded-2xl aspect-video items-center justify-center">
              <MaterialIcons name="videocam" size={48} color={colors.muted} />
              <Text className="text-sm text-muted mt-2">Camera Preview</Text>
              <Text className="text-xs text-muted mt-1">(Tap Start to activate)</Text>
            </View>

            {/* Start Button */}
            <Pressable
              onPress={handleStartCapture}
              disabled={isProcessing}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                },
              ]}
              className="bg-primary rounded-xl py-3 items-center justify-center"
            >
              {isProcessing ? (
                <View className="flex-row items-center gap-2">
                  <ActivityIndicator color={colors.background} size="small" />
                  <Text className="text-base font-semibold text-background">Processing...</Text>
                </View>
              ) : (
                <Text className="text-base font-semibold text-background">Start Capture</Text>
              )}
            </Pressable>

            {/* Results */}
            {result && (
              <View className="bg-success/10 border border-success rounded-xl p-4">
                <View className="flex-row items-center gap-2 mb-2">
                  <MaterialIcons name="check-circle" size={20} color={colors.success} />
                  <Text className="text-sm font-semibold text-success">Result</Text>
                </View>
                <Text className="text-base text-foreground leading-relaxed">{result}</Text>
              </View>
            )}

            {/* Feature Info */}
            <View className="bg-surface rounded-xl p-4 border border-border">
              <Text className="text-sm font-semibold text-foreground mb-2">How it works</Text>
              <Text className="text-sm text-muted leading-relaxed">
                Point your camera at the subject and tap "Start Capture". The AI will analyze the
                image in real-time and provide detailed insights about {currentFeature.name.toLowerCase()}.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
