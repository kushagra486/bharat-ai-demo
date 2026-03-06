export interface LLMModel {
  id: string;
  name: string;
  description: string;
  provider: string;
  icon: string;
}

export const LLM_MODELS: LLMModel[] = [
  {
    id: 'llama',
    name: 'Llama 2',
    description: 'Meta\'s open-source language model',
    provider: 'Meta',
    icon: 'zap',
  },
  {
    id: 'mistral',
    name: 'Mistral',
    description: 'Efficient and capable open model',
    provider: 'Mistral AI',
    icon: 'wind',
  },
  {
    id: 'neural-chat',
    name: 'Neural Chat',
    description: 'Optimized for conversational AI',
    provider: 'Intel',
    icon: 'message-circle',
  },
  {
    id: 'dolphin-mixtral',
    name: 'Dolphin Mixtral',
    description: 'High-performance mixture of experts',
    provider: 'Cognitive Computations',
    icon: 'brain',
  },
  {
    id: 'openchat',
    name: 'OpenChat',
    description: 'Fast and efficient open model',
    provider: 'OpenChat',
    icon: 'cpu',
  },
];

export function getModelById(id: string): LLMModel | undefined {
  return LLM_MODELS.find((model) => model.id === id);
}

export function getModelByName(name: string): LLMModel | undefined {
  return LLM_MODELS.find((model) => model.name === name);
}
