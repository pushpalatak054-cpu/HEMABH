import { useState } from 'react';
import { X } from 'lucide-react';

interface SettingsModalProps {
  apiKeys: { gemini?: string; groq?: string };
  onSave: (keys: { gemini?: string; groq?: string }) => void;
  onClose: () => void;
}

export function SettingsModal({ apiKeys, onSave, onClose }: SettingsModalProps) {
  const [gemini, setGemini] = useState(apiKeys.gemini || '');
  const [groq, setGroq] = useState(apiKeys.groq || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ gemini, groq });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-zinc-900 rounded-lg max-w-md w-full shadow-xl overflow-hidden">
        <div className="p-4 border-b dark:border-zinc-800 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Settings</h2>
          <button onClick={onClose} className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Gemini API Key</label>
            <input
              type="password"
              value={gemini}
              onChange={(e) => setGemini(e.target.value)}
              className="w-full p-2 border dark:border-zinc-700 rounded bg-transparent text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="Enter your Google Gemini API key"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Groq API Key</label>
            <input
              type="password"
              value={groq}
              onChange={(e) => setGroq(e.target.value)}
              className="w-full p-2 border dark:border-zinc-700 rounded bg-transparent text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="Enter your Groq API key"
            />
          </div>
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded transition-colors text-sm font-medium"
            >
              Save Keys
            </button>
          </div>
        </form>

        <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 text-xs text-zinc-500 space-y-2">
          <p>Your API keys are stored locally in your browser and never sent to our servers.</p>
          <p>You can get keys from:</p>
          <ul className="list-disc list-inside">
            <li><a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-indigo-500 hover:underline">Google AI Studio (Gemini)</a></li>
            <li><a href="https://console.groq.com/keys" target="_blank" className="text-indigo-500 hover:underline">Groq Cloud</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
