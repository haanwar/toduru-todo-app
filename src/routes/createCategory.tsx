import CreateCategory from '@/components/categories/create-category/CreateCategory'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/createCategory')({
  component: RouteComponent,
})

function RouteComponent() {
  return <CreateCategory />
}
