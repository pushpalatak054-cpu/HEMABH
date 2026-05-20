import { Message } from '@/types';
import { cn } from '@/lib/utils';
import { User, Bot } from 'lucide-react';

interface MessageItemProps {
  message: Message;
}

export function MessageItem({ message }: MessageItemProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={cn(
        "flex w-full py-6 px-4 md:px-8 gap-4 md:gap-6 border-b border-black/5 dark:border-white/5",
        isUser ? "bg-white dark:bg-zinc-900" : "bg-gray-50 dark:bg-zinc-800/50"
      )}
    >
      <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-sm">
        {isUser ? (
          <div className="bg-indigo-600 p-1 rounded">
            <User className="text-white w-5 h-5" />
          </div>
        ) : (
          <div className="bg-emerald-600 p-1 rounded">
            <Bot className="text-white w-5 h-5" />
          </div>
        )}
      </div>
      <div className="flex-grow prose dark:prose-invert max-w-none break-words overflow-hidden">
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
}
