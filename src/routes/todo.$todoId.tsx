import TodoDetails from '@/components/todos/todo-details/TodoDetails'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/todo/$todoId')({
  component: RouteComponent,
  notFoundComponent: () => <div>not found</div>
})

function RouteComponent() {
  return <TodoDetails />
}
