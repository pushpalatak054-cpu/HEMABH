import { Message, Model } from '@/types';

export const MODELS: { id: Model; name: string; provider: 'gemini' | 'groq' }[] = [
  { id: 'gemini-1.5-flash', name: 'Gemini 1.5 Flash', provider: 'gemini' },
  { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro', provider: 'gemini' },
  { id: 'llama-3.1-8b-instant', name: 'Llama 3.1 8B', provider: 'groq' } as any,
  { id: 'llama-3.3-70b-versatile', name: 'Llama 3.3 70B', provider: 'groq' } as any,
  { id: 'mixtral-8x7b-32768', name: 'Mixtral 8x7B', provider: 'groq' } as any,
];

export async function callAI(
  model: Model,
  messages: Message[],
  apiKeys: { gemini?: string; groq?: string }
): Promise<string> {
  const provider = MODELS.find((m) => m.id === model)?.provider;

  if (provider === 'gemini') {
    return callGemini(model, messages, apiKeys.gemini);
  } else if (provider === 'groq') {
    return callGroq(model, messages, apiKeys.groq);
  }

  throw new Error('Unsupported provider');
}

async function callGemini(model: string, messages: any[], apiKey?: string): Promise<string> {
  if (!apiKey) throw new Error('Gemini API Key missing');

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: messages.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        })),
      }),
    }
  );

  const data = await response.json();
  if (data.error) throw new Error(data.error.message);
  return data.candidates[0].content.parts[0].text;
}

async function callGroq(model: string, messages: any[], apiKey?: string): Promise<string> {
  if (!apiKey) throw new Error('Groq API Key missing');

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model,
      messages: messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    }),
  });

  const data = await response.json();
  if (data.error) throw new Error(data.error.message);
  return data.choices[0].message.content;
}
