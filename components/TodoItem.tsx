'use client'

export interface Todo {
  id: string
  title: string
  done: boolean
  tag: string | null
  due_date: string | null
  created_at: string
}

interface Props {
  todo: Todo
  onToggle: (id: string, done: boolean) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className={`flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100 transition-opacity ${todo.done ? 'opacity-50' : ''}`}>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={(e) => onToggle(todo.id, e.target.checked)}
        className="mt-0.5 w-4 h-4 cursor-pointer accent-indigo-500"
      />
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium text-gray-800 ${todo.done ? 'line-through text-gray-400' : ''}`}>
          {todo.title}
        </p>
        <div className="flex flex-wrap gap-2 mt-1">
          {todo.tag && (
            <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
              {todo.tag}
            </span>
          )}
          {todo.due_date && (
            <span className="text-xs text-gray-400">📅 {todo.due_date}</span>
          )}
        </div>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="text-xs text-red-400 hover:text-red-600 ml-2 shrink-0"
      >
        삭제
      </button>
    </li>
  )
}
