'use client'

import { useEffect, useState } from 'react'
import TodoForm from './TodoForm'
import TodoItem, { Todo } from './TodoItem'

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadTodos() {
    try {
      const res = await fetch('/api/todos')
      const data = await res.json()
      if (Array.isArray(data)) {
        setTodos(data)
      } else {
        setError(data.error ?? '데이터를 불러올 수 없습니다')
      }
    } catch {
      setError('서버 연결 오류')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadTodos() }, [])

  async function handleAdd(title: string, tag: string, due_date: string) {
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, tag: tag || null, due_date: due_date || null }),
    })
    const todo = await res.json()
    setTodos((prev) => [todo, ...prev])
  }

  async function handleToggle(id: string, done: boolean) {
    const res = await fetch(`/api/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done }),
    })
    const updated = await res.json()
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
  }

  async function handleDelete(id: string) {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' })
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="space-y-3">
      <TodoForm onAdd={handleAdd} />
      {loading ? (
        <p className="text-sm text-gray-400 text-center py-4">불러오는 중...</p>
      ) : error ? (
        <p className="text-sm text-red-400 text-center py-4">⚠️ {error}</p>
      ) : todos.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-4">할 일이 없습니다 🎉</p>
      ) : (
        <ul className="space-y-2">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
          ))}
        </ul>
      )}
    </div>
  )
}
