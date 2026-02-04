import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  todos: { id: string; 
    title: string; 
    category: string; 
    description: string; 
    date: string }[]
  categories: string[]
  theme: 'light' | 'dark'
  addTodo: (title: string, category: string, description: string) => void
  editTodo: (id: string, updates: any) => void
  deleteTodo: (id: string) => void
  toggleTheme: () => void
  addCategory: (name: string) => void
  deleteCategory: (name: string) => void
  editCategory: (oldName: string, newName: string) => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      todos: [],
      categories: [],
      theme: "light",
      addTodo: (title, category, description) =>
        set((state) => ({
          todos: [...state.todos, { id: crypto.randomUUID(), 
            title, category, description,
            date: new Date().toISOString().split('T')[0] }],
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
      addCategory: (name) =>
        set((state) => {
          if (state.categories.includes(name)) return state;
          return { categories: [...state.categories, name] };
        }),
      deleteCategory: (name) =>
        set((state) => ({
          categories: state.categories.filter((c) => c !== name),
          todos: state.todos.filter((t) => t.category !== name),
        })),
      editCategory: (oldName, newName) =>
        set((state) => {
          if (state.categories.includes(newName)) return state;

          return {
            categories: state.categories.map((c) => (c === oldName ? newName : c)),
            todos: state.todos.map((t) =>
              t.category === oldName ? { ...t, category: newName } : t
            ),
          };
        }),
    }),
    { name: 'todo-storage' }
  )
)