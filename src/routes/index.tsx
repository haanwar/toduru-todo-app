import { createFileRoute } from '@tanstack/react-router'
import '../App.css'
import TodosList from '@/components/TodosList'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <TodosList />
  )
}
