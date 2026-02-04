import CategoriesList from '@/components/categories/categories-list/CategoriesList'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/categories')({
  component: RouteComponent,
})

function RouteComponent() {
  return <CategoriesList />
}
