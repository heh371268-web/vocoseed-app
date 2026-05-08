import type { ChatMessage } from '../data/types.ts'
import { cn } from '../utils/helpers.ts'

type Props = {
  message: ChatMessage
}

export function ChatBubble({ message }: Props) {
  const isUser = message.role === 'user'

  return (
    <div
      className={cn(
        'flex w-full',
        isUser ? 'justify-end' : 'justify-start',
      )}
    >
      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-lg',
          isUser
            ? 'rounded-br-md bg-primary text-white'
            : 'rounded-bl-md bg-surface text-slate-100',
        )}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  )
}
