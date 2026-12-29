export const GROQ_API_KEY = process.env.GROQ_API_KEY_SENAT_DE_MADAGASCAR;
export const GROQ_MODEL = 'openai/gpt-oss-20b';
export const MODEL = 'qwen-3.5-9b';
export const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY;
export const MISTRAL_MODEL = 'mistral-large-latest';
export const MISTRAL_API_URL = 'https://api.mistral.ai/v1/chat/completions';

export type AssistantId = 'assistant1' | 'assistant2';

export interface AssistantConfig {
    id: AssistantId;
    label: string;
    apiKey: string | undefined;
    model: string;
    apiUrl: string;
}

export const ASSISTANTS: Record<AssistantId, AssistantConfig> = {
    assistant1: {
        id: 'assistant1',
        label: 'Assistant 1',
        apiKey: GROQ_API_KEY,
        model: GROQ_MODEL,
        apiUrl: GROQ_API_URL,
    },
    assistant2: {
        id: 'assistant2',
        label: 'Assistant 2',
        apiKey: MISTRAL_API_KEY,
        model: MISTRAL_MODEL,
        apiUrl: MISTRAL_API_URL,
    },
};

export function isAssistantId(value: unknown): value is AssistantId {
    return value === 'assistant1' || value === 'assistant2';
}