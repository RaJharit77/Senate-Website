export const GROQ_API_KEY = process.env.GROQ_API_KEY_SENAT_DE_MADAGASCAR;
export const GROQ_MODEL = 'openai/gpt-oss-20b';
export const GROQ_MODEL_2 = 'qwen/qwen3-32b';
export const GROQ_MODEL_3 = 'mistral-saba-24b';
export const MODEL = 'openai/gpt-oss-120b';
export const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

/*export const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY;
export const MISTRAL_MODEL = 'mistral-large-latest';
export const MISTRAL_MODEL_2 = 'deepseek-v4.1-flash-1017';
export const MISTRAL_MODEL_3 = "glm-5.3"
export const MISTRAL_API_URL = 'https://api.mistral.ai/v1/chat/completions';*/

export type AssistantId = 'assistant1' | 'assistant2' | 'assistant3';

export interface AssistantConfig {
    id: AssistantId;
    label: string;
    shortLabel: string;
    apiKey: string | undefined;
    model: string;
    apiUrl: string;
}

export const ASSISTANTS: Record<AssistantId, AssistantConfig> = {
    assistant1: {
        id: 'assistant1',
        label: 'Assistant 1',
        shortLabel: 'GPT 20B',
        apiKey: GROQ_API_KEY,
        model: GROQ_MODEL,
        apiUrl: GROQ_API_URL,
    },
    assistant2: {
        id: 'assistant2',
        label: 'Assistant 2',
        shortLabel: 'GPT 120B',
        apiKey: GROQ_API_KEY,
        model: GROQ_MODEL_2,
        apiUrl: GROQ_API_URL,
    },
    assistant3: {
        id: 'assistant3',
        label: 'Assistant 3',
        shortLabel: 'Qwen',
        apiKey: GROQ_API_KEY,
        model: GROQ_MODEL_3,
        apiUrl: GROQ_API_URL,
    },
    /*assistant4: {
        id: 'assistant4',
        label: 'Assistant 4',
        apiKey: GROQ_API_KEY,
        model: GROQ_MODEL_4,
        apiUrl: GROQ_API_URL,
    },*/
};

export function isAssistantId(value: unknown): value is AssistantId {
    return value === 'assistant1' || value === 'assistant2' || value === 'assistant3';
}