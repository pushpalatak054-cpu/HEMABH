"use strict";
import { useState, useEffect } from 'react';
import { AppState, Chat, Message, Model } from '@/types';
import { v4 as uuidv4 } from 'uuid';

export function useChat() {
  const [state, setState] = useState<AppState>({
    chats: [],
    currentChatId: null,
    apiKeys: {},
    sidebarOpen: false,
    settingsOpen: false,
  });

  useEffect(() => {
    if (window.innerWidth >= 768) {
      setState(prev => ({ ...prev, sidebarOpen: true }));
    }
    const saved = localStorage.getItem('hemabh_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setState((prev) => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('hemabh_state', JSON.stringify({
        chats: state.chats,
        apiKeys: state.apiKeys,
        currentChatId: state.currentChatId
    }));
  }, [state.chats, state.apiKeys, state.currentChatId]);

  const createChat = (model: Model = 'gemini-1.5-flash') => {
    const newChat: Chat = {
      id: uuidv4(),
      title: 'New Chat',
      messages: [],
      model,
      createdAt: Date.now(),
    };
    setState((prev) => ({
      ...prev,
      chats: [newChat, ...prev.chats],
      currentChatId: newChat.id,
    }));
    return newChat.id;
  };

  const addMessage = (chatId: string, message: Message) => {
    setState((prev) => ({
      ...prev,
      chats: prev.chats.map((c) =>
        c.id === chatId
          ? {
              ...c,
              messages: [...c.messages, message],
              title: c.messages.length === 0 ? message.content.slice(0, 30) : c.title,
            }
          : c
      ),
    }));
  };

  const setApiKeys = (keys: { gemini?: string; groq?: string }) => {
    setState((prev) => ({ ...prev, apiKeys: { ...prev.apiKeys, ...keys } }));
  };

  const deleteChat = (chatId: string) => {
    setState((prev) => {
      const newChats = prev.chats.filter((c) => c.id !== chatId);
      return {
        ...prev,
        chats: newChats,
        currentChatId: prev.currentChatId === chatId ? (newChats[0]?.id || null) : prev.currentChatId,
      };
    });
  };

  return {
    state,
    setState,
    createChat,
    addMessage,
    setApiKeys,
    deleteChat,
  };
}
