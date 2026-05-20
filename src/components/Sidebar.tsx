import { Chat } from '@/types';
import { MessageSquare, Plus, Trash2, Settings, Github } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  chats: Chat[];
  currentChatId: string | null;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
  onDeleteChat: (id: string) => void;
  onOpenSettings: () => void;
}

export function Sidebar({
  chats,
  currentChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  onOpenSettings,
}: SidebarProps) {
  return (
    <div className="flex flex-col h-full bg-zinc-900 text-zinc-100 w-64">
      <div className="p-3">
        <button
          onClick={onNewChat}
          className="flex items-center gap-3 w-full p-3 border border-zinc-700 rounded-md hover:bg-zinc-800 transition-colors"
        >
          <Plus size={16} />
          <span className="text-sm">New chat</span>
        </button>
      </div>

      <div className="flex-grow overflow-y-auto px-3 space-y-1">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={cn(
              "group flex items-center gap-3 p-3 rounded-md cursor-pointer transition-colors",
              currentChatId === chat.id ? "bg-zinc-800" : "hover:bg-zinc-800/50"
            )}
            onClick={() => onSelectChat(chat.id)}
          >
            <MessageSquare size={16} className="text-zinc-400" />
            <span className="text-sm truncate flex-grow">{chat.title}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteChat(chat.id);
              }}
              className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-zinc-800 space-y-1">
        <button
          onClick={onOpenSettings}
          className="flex items-center gap-3 w-full p-3 rounded-md hover:bg-zinc-800 transition-colors"
        >
          <Settings size={16} />
          <span className="text-sm">Settings</span>
        </button>
        <a
          href="https://github.com/pushpalatak054-cpu/HEMABH"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 w-full p-3 rounded-md hover:bg-zinc-800 transition-colors"
        >
          <Github size={16} />
          <span className="text-sm">GitHub</span>
        </a>
      </div>
    </div>
  );
}
