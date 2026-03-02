import React, { createContext, useContext, useReducer, useCallback, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  model?: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  model: string;
  createdAt: number;
  updatedAt: number;
}

interface ChatContextType {
  currentSession: ChatSession | null;
  allSessions: ChatSession[];
  currentModel: string;
  createNewChat: () => void;
  addMessage: (role: 'user' | 'assistant', content: string) => void;
  setCurrentModel: (model: string) => void;
  loadSession: (sessionId: string) => void;
  deleteSession: (sessionId: string) => void;
  loadSessions: () => Promise<void>;
  saveSessions: () => Promise<void>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

type ChatAction =
  | { type: 'CREATE_SESSION'; payload: ChatSession }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_MODEL'; payload: string }
  | { type: 'LOAD_SESSION'; payload: string }
  | { type: 'DELETE_SESSION'; payload: string }
  | { type: 'LOAD_SESSIONS'; payload: ChatSession[] };

interface ChatState {
  currentSession: ChatSession | null;
  allSessions: ChatSession[];
  currentModel: string;
}

const initialState: ChatState = {
  currentSession: null,
  allSessions: [],
  currentModel: 'Gemini',
};

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function createNewSession(model: string): ChatSession {
  return {
    id: generateId(),
    title: 'New Chat',
    messages: [],
    model,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'CREATE_SESSION': {
      const newSession = action.payload;
      return {
        ...state,
        currentSession: newSession,
        allSessions: [newSession, ...state.allSessions],
      };
    }

    case 'ADD_MESSAGE': {
      if (!state.currentSession) return state;

      const updatedSession = {
        ...state.currentSession,
        messages: [...state.currentSession.messages, action.payload],
        updatedAt: Date.now(),
      };

      // Update title based on first user message
      if (updatedSession.messages.length === 1 && action.payload.role === 'user') {
        updatedSession.title = action.payload.content.substring(0, 50) + (action.payload.content.length > 50 ? '...' : '');
      }

      const updatedSessions = state.allSessions.map((session) =>
        session.id === updatedSession.id ? updatedSession : session
      );

      return {
        ...state,
        currentSession: updatedSession,
        allSessions: updatedSessions,
      };
    }

    case 'SET_MODEL': {
      return {
        ...state,
        currentModel: action.payload,
        currentSession: state.currentSession
          ? { ...state.currentSession, model: action.payload }
          : null,
      };
    }

    case 'LOAD_SESSION': {
      const session = state.allSessions.find((s) => s.id === action.payload);
      return {
        ...state,
        currentSession: session || null,
        currentModel: session?.model || state.currentModel,
      };
    }

    case 'DELETE_SESSION': {
      const updatedSessions = state.allSessions.filter((s) => s.id !== action.payload);
      const isCurrentDeleted = state.currentSession?.id === action.payload;

      return {
        ...state,
        allSessions: updatedSessions,
        currentSession: isCurrentDeleted ? (updatedSessions[0] || null) : state.currentSession,
      };
    }

    case 'LOAD_SESSIONS': {
      return {
        ...state,
        allSessions: action.payload,
      };
    }

    default:
      return state;
  }
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  // Load sessions from storage on mount
  React.useEffect(() => {
    loadSessions();
    loadCurrentModel();
  }, []);

  const loadSessions = useCallback(async () => {
    try {
      const stored = await AsyncStorage.getItem('chat_sessions');
      if (stored) {
        const sessions = JSON.parse(stored) as ChatSession[];
        dispatch({ type: 'LOAD_SESSIONS', payload: sessions });
        if (sessions.length > 0) {
          dispatch({ type: 'LOAD_SESSION', payload: sessions[0].id });
        }
      }
    } catch (error) {
      console.error('Failed to load sessions:', error);
    }
  }, []);

  const loadCurrentModel = useCallback(async () => {
    try {
      const model = await AsyncStorage.getItem('current_model');
      if (model) {
        dispatch({ type: 'SET_MODEL', payload: model });
      }
    } catch (error) {
      console.error('Failed to load model:', error);
    }
  }, []);

  const saveSessions = useCallback(async () => {
    try {
      await AsyncStorage.setItem('chat_sessions', JSON.stringify(state.allSessions));
    } catch (error) {
      console.error('Failed to save sessions:', error);
    }
  }, [state.allSessions]);

  React.useEffect(() => {
    saveSessions();
  }, [state.allSessions, saveSessions]);

  const createNewChat = useCallback(() => {
    const newSession = createNewSession(state.currentModel);
    dispatch({ type: 'CREATE_SESSION', payload: newSession });
  }, [state.currentModel]);

  const addMessage = useCallback((role: 'user' | 'assistant', content: string) => {
    if (!state.currentSession) {
      const newSession = createNewSession(state.currentModel);
      dispatch({ type: 'CREATE_SESSION', payload: newSession });
    }

    const message: Message = {
      id: generateId(),
      role,
      content,
      timestamp: Date.now(),
      model: state.currentModel,
    };

    dispatch({ type: 'ADD_MESSAGE', payload: message });
  }, [state.currentSession, state.currentModel]);

  const setCurrentModel = useCallback(async (model: string) => {
    dispatch({ type: 'SET_MODEL', payload: model });
    try {
      await AsyncStorage.setItem('current_model', model);
    } catch (error) {
      console.error('Failed to save model:', error);
    }
  }, []);

  const loadSession = useCallback((sessionId: string) => {
    dispatch({ type: 'LOAD_SESSION', payload: sessionId });
  }, []);

  const deleteSession = useCallback((sessionId: string) => {
    dispatch({ type: 'DELETE_SESSION', payload: sessionId });
  }, []);

  const value: ChatContextType = {
    currentSession: state.currentSession,
    allSessions: state.allSessions,
    currentModel: state.currentModel,
    createNewChat,
    addMessage,
    setCurrentModel,
    loadSession,
    deleteSession,
    loadSessions,
    saveSessions,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
}
