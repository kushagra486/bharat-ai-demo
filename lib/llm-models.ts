export interface LLMModel {
  id: string;
  name: string;
  description: string;
  provider: string;
  icon: string;
}

export const LLM_MODELS: LLMModel[] = [
  {
    id: 'gemini',
    name: 'Gemini',
    description: 'Google\'s advanced multimodal AI model',
    provider: 'Google',
    icon: 'sparkles',
  },
  {
    id: 'gpt4',
    name: 'GPT-4',
    description: 'OpenAI\'s most capable model',
    provider: 'OpenAI',
    icon: 'cpu',
  },
  {
    id: 'claude',
    name: 'Claude 3',
    description: 'Anthropic\'s intelligent assistant',
    provider: 'Anthropic',
    icon: 'brain',
  },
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
];

export function getModelById(id: string): LLMModel | undefined {
  return LLM_MODELS.find((model) => model.id === id);
}

export function getModelByName(name: string): LLMModel | undefined {
  return LLM_MODELS.find((model) => model.name === name);
}
