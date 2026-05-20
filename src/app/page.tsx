"use client";

import { useState, useRef, useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { MessageItem } from '@/components/MessageItem';
import { SettingsModal } from '@/components/SettingsModal';
import { useChat } from '@/hooks/useChat';
import { callAI, MODELS } from '@/services/ai';
import { Send, Menu, Sparkles, Brain } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home() {
  const { state, setState, createChat, addMessage, setApiKeys, deleteChat } = useChat();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentChat = state.chats.find((c) => c.id === state.currentChatId);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentChat?.messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    let chatId = state.currentChatId;
    if (!chatId) {
      chatId = createChat();
    }

    const userMessage = { role: 'user' as const, content: input, timestamp: Date.now() };
    addMessage(chatId!, userMessage);
    setInput('');
    setLoading(true);

    try {
      const chat = state.chats.find(c => c.id === chatId) || { messages: [], model: 'gemini-1.5-flash' as const };
      const history = [...chat.messages, userMessage];
      const response = await callAI(chat.model, history, state.apiKeys);
      addMessage(chatId!, { role: 'assistant', content: response, timestamp: Date.now() });
    } catch (error: any) {
      addMessage(chatId!, { role: 'assistant', content: `Error: ${error.message}`, timestamp: Date.now() });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex h-screen bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 md:hidden",
          state.sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setState(prev => ({ ...prev, sidebarOpen: false }))}
      />

      {/* Sidebar Content */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-zinc-900 transition-transform duration-300 ease-in-out transform md:static md:translate-x-0",
          state.sidebarOpen ? "translate-x-0" : "-translate-x-full",
          !state.sidebarOpen && "md:w-0 md:overflow-hidden"
        )}
      >
        <Sidebar
          chats={state.chats}
          currentChatId={state.currentChatId}
          onSelectChat={(id) => {
            setState(prev => ({ ...prev, currentChatId: id, sidebarOpen: window.innerWidth >= 768 }));
          }}
          onNewChat={() => {
            createChat();
            if (window.innerWidth < 768) setState(prev => ({ ...prev, sidebarOpen: false }));
          }}
          onDeleteChat={deleteChat}
          onOpenSettings={() => setState(prev => ({ ...prev, settingsOpen: true }))}
        />
      </div>

      <div className="flex-grow flex flex-col relative h-full">
        {/* Header */}
        <header className="h-14 border-b dark:border-zinc-800 flex items-center px-4 justify-between sticky top-0 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setState(prev => ({ ...prev, sidebarOpen: !prev.sidebarOpen }))}
              className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-bold flex items-center gap-2">
              <Brain className="text-indigo-600" size={24} />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">HEMABHAI</span>
            </h1>
          </div>

          <select
            className="bg-zinc-100 dark:bg-zinc-800 rounded-md px-3 py-1.5 text-sm outline-none border-none focus:ring-2 focus:ring-indigo-500"
            value={currentChat?.model || 'gemini-1.5-flash'}
            onChange={(e) => {
                const model = e.target.value as any;
                if(state.currentChatId) {
                    setState(prev => ({
                        ...prev,
                        chats: prev.chats.map(c => c.id === state.currentChatId ? {...c, model} : c)
                    }))
                }
            }}
          >
            {MODELS.map(m => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </header>

        {/* Chat Area */}
        <div ref={scrollRef} className="flex-grow overflow-y-auto scroll-smooth">
          {!currentChat || currentChat.messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-6">
              <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-full">
                <Sparkles className="text-indigo-600 w-12 h-12" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">How can I help you today?</h2>
                <p className="text-zinc-500 max-w-md">HEMABHAI is your personal AI assistant. Set your API keys in settings to get started.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
                {[
                  "Explain quantum computing simply",
                  "Write a Python script for web scraping",
                  "Help me draft an email to a client",
                  "Suggest some weekend projects"
                ].map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => setInput(prompt)}
                    className="p-4 text-left border dark:border-zinc-800 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors text-sm"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            currentChat.messages.map((m, i) => (
              <MessageItem key={i} message={m} />
            ))
          )}
          {loading && (
            <div className="flex w-full py-6 px-4 md:px-8 gap-4 md:gap-6 bg-gray-50 dark:bg-zinc-800/50 animate-pulse">
                <div className="w-8 h-8 bg-zinc-200 dark:bg-zinc-700 rounded" />
                <div className="flex-grow space-y-2">
                    <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-1/4" />
                    <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-3/4" />
                </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-8 bg-gradient-to-t from-white dark:from-zinc-900 to-transparent">
          <div className="max-w-3xl mx-auto relative group">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Type your message..."
              className="w-full p-4 pr-14 rounded-2xl border dark:border-zinc-700 bg-white dark:bg-zinc-800 shadow-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none min-h-[56px] max-h-48"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className={cn(
                "absolute right-3 bottom-3 p-2 rounded-xl transition-all",
                input.trim() && !loading
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-100 dark:bg-zinc-700 text-zinc-400"
              )}
            >
              <Send size={20} />
            </button>
          </div>
          <p className="text-[10px] text-center mt-3 text-zinc-400 uppercase tracking-widest">
            Privacy First • Local History • Open Source
          </p>
        </div>
      </div>

      {state.settingsOpen && (
        <SettingsModal
          apiKeys={state.apiKeys}
          onSave={setApiKeys}
          onClose={() => setState(prev => ({ ...prev, settingsOpen: false }))}
        />
      )}
    </main>
  );
}
