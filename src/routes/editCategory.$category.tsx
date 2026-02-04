import EditCategory from '@/components/categories/edit-category/EditCategory'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/editCategory/$category')({
  component: RouteComponent,
})

function RouteComponent() {
  return <EditCategory />
}
