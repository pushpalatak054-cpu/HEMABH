export type Model = 'gemini-1.5-flash' | 'gemini-1.5-pro' | 'llama-3.1-8b-instant' | 'llama-3.3-70b-versatile' | 'mixtral-8x7b-32768';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  model: Model;
  createdAt: number;
}

export interface AppState {
  chats: Chat[];
  currentChatId: string | null;
  apiKeys: {
    gemini?: string;
    groq?: string;
  };
  sidebarOpen: boolean;
  settingsOpen: boolean;
}
