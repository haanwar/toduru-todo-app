import CreateTodo from '@/components/todos/create-todo/CreateTodo'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/createTodo')({
  component: RouteComponent,
})

function RouteComponent() {
  return <CreateTodo />
}
