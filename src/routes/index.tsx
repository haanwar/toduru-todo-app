import { createFileRoute } from '@tanstack/react-router'
import '../App.css'
import TodosList from '@/components/todos/todos-list/TodosList'

type TodoSearch = {
  category?: string
}

export const Route = createFileRoute('/')({ 
  component: App,
  validateSearch: (search: Record<string, unknown>): TodoSearch => {
    return {
      category: search.category as string | undefined,
    }
  },
})

function App() {
  return (
    <TodosList />
  )
}
