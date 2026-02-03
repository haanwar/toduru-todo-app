import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  todos: { id: string; title: string; category: string }[]
  theme: 'light' | 'dark'
  addTodo: (title: string, category: string) => void
  editTodo: (id: string, updates: any) => void
  deleteTodo: (id: string) => void
  toggleTheme: () => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      todos: [],
      theme: "light",
      addTodo: (title, category) =>
        set((state) => ({
          todos: [...state.todos, { id: crypto.randomUUID(), title, category, completed: false }],
        })),
      deleteTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((t) => t.id !== id),
        })),
      editTodo: (id, updates) =>
        set((state) => ({
            todos: state.todos.map((t) =>
            t.id === id ? { ...t, ...updates } : t
            ),
        })),
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),
    }),
    { name: 'todo-storage' }
  )
)