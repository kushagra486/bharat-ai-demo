# Bharat AI - Design Document

## Overview
Bharat AI is a futuristic AI chatbot mobile app inspired by Google Gemini, featuring an Indian flag logo and advanced AI capabilities. The design emphasizes a modern, sleek interface optimized for mobile portrait orientation (9:16) with one-handed usage in mind.

## Brand Identity
- **App Name:** Bharat AI
- **Logo:** Indian flag (tricolor: saffron, white, green)
- **Primary Color:** Saffron (#FF9933)
- **Secondary Color:** Deep Blue (#1a1a2e)
- **Accent Color:** Emerald Green (#27AE60)
- **Background:** Dark gradient (futuristic theme)
- **Text:** Light colors for contrast

## Screen List

### 1. **Chat Screen (Home)**
- Main interface for user-AI conversation
- Chat history displayed in a scrollable list
- Message bubbles: user on right (saffron), AI on left (emerald)
- Input field at bottom with microphone icon (voice input)
- Top header with Bharat AI logo and model selector
- Floating action button for new chat

### 2. **Vision & Recognition Screen**
- Tab-based interface for different vision modes:
  - **Facial Recognition:** Real-time face detection and emotion analysis
  - **Object Recognition:** Identify objects in camera feed
  - **Emotion Recognition:** Analyze facial emotions with confidence scores
  - **Hand Gesture Drawing:** Draw with hand gestures in air
  - **Shadow Imaging:** Capture and analyze shadow patterns
- Live camera preview with overlay indicators
- Capture button and result display panel

### 3. **Voice Assistant Screen**
- Waveform visualization during voice input
- Real-time transcription display
- Voice commands list
- Audio playback controls
- Microphone permission request if needed

### 4. **Settings Screen**
- **LLM Model Selector:**
  - Dropdown/picker for different models (GPT-4, Claude, Gemini, Llama, etc.)
  - Model description and capabilities
  - Current model indicator
- **App Settings:**
  - Theme toggle (light/dark)
  - Language selection
  - Privacy & permissions
  - About section

### 5. **Chat History Screen**
- List of previous conversations
- Search functionality
- Delete/archive options
- Timestamp and preview text

## Primary Content and Functionality

### Chat Screen
- **Content:** Conversational messages with timestamps
- **Functionality:** 
  - Send text messages
  - Voice input via microphone
  - Model switching mid-conversation
  - Clear chat history
  - Copy/share messages

### Vision & Recognition Screen
- **Content:** Live camera feed with real-time overlays
- **Functionality:**
  - Facial recognition with emotion labels
  - Object detection with bounding boxes
  - Hand gesture tracking and drawing
  - Shadow analysis with visual feedback
  - Capture and save results

### Voice Assistant Screen
- **Content:** Waveform visualization, transcription text
- **Functionality:**
  - Record and transcribe voice
  - Play back audio
  - Voice command execution
  - Noise level indicator

### Settings Screen
- **Content:** Toggles, dropdowns, text inputs
- **Functionality:**
  - Switch between LLM models
  - Adjust app preferences
  - Manage permissions
  - View app information

## Key User Flows

### Flow 1: Chat with AI
1. User opens app → Chat screen loads
2. User types message or taps microphone for voice input
3. AI responds with text/voice
4. User can switch LLM model anytime
5. Chat history auto-saves

### Flow 2: Facial Recognition
1. User taps "Vision" tab
2. Selects "Facial Recognition" mode
3. Camera opens with face detection overlay
4. User's face detected → emotion analysis displayed
5. User taps capture to save result
6. Result can be shared or analyzed further

### Flow 3: Voice Assistance
1. User taps microphone icon in chat
2. Waveform visualization starts
3. User speaks command/question
4. Transcription appears in real-time
5. AI processes and responds
6. User can replay audio

### Flow 4: LLM Model Switching
1. User taps model selector in header
2. Dropdown shows available models
3. User selects new model
4. Confirmation toast appears
5. Subsequent messages use new model

### Flow 5: Hand Gesture Drawing
1. User navigates to Vision → Hand Gesture Drawing
2. Camera activates with hand tracking overlay
3. User's hand position tracked in real-time
4. Drawing canvas follows hand movement
5. User can save or clear drawing

## Color Palette

| Element | Color | Hex | Usage |
|---------|-------|-----|-------|
| Primary Accent | Saffron | #FF9933 | Buttons, user messages, highlights |
| Secondary Accent | Emerald Green | #27AE60 | AI messages, success states |
| Dark Background | Deep Navy | #1a1a2e | Main background, cards |
| Surface | Dark Slate | #2d2d44 | Card backgrounds, input fields |
| Text Primary | Off-White | #ECEDEE | Main text |
| Text Secondary | Muted Gray | #9BA1A6 | Secondary text, timestamps |
| Border | Dark Gray | #334155 | Dividers, borders |
| Success | Emerald | #27AE60 | Success messages |
| Warning | Amber | #F59E0B | Warning states |
| Error | Red | #EF4444 | Error messages |

## Typography

- **Heading (H1):** 32px, Bold, #ECEDEE
- **Heading (H2):** 24px, SemiBold, #ECEDEE
- **Body Text:** 16px, Regular, #ECEDEE
- **Caption:** 12px, Regular, #9BA1A6
- **Button Text:** 16px, SemiBold, #1a1a2e

## Layout Principles

- **Safe Area:** Content respects notch and home indicator
- **Spacing:** 16px base unit for margins and padding
- **Corner Radius:** 12px for cards, 24px for buttons
- **Shadows:** Subtle depth with dark overlay
- **Animations:** Smooth transitions (200-300ms) for interactions

## Accessibility

- Minimum touch target size: 44x44px
- High contrast ratios (WCAG AA)
- Voice feedback for vision features
- Clear visual feedback for all interactions
- Support for system text size adjustments
