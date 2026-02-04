import { createFileRoute } from '@tanstack/react-router'
import { useStore } from '@/store/useStore'
import styles from '@/components/todos/todo-details/todoDetails.module.css'

export const Route = createFileRoute('/todo/$todoId')({
  component: TodoDetails,
})

function TodoDetails() {
  const { todoId } = Route.useParams()
  const todo = useStore((state) => state.todos.find((t) => t.id === todoId))

  if (!todo) return <div className={styles.error}>Todo not found</div>

  return (
    <div className={styles.details_container}>
      <div className={styles.details_card}>
        <span className={styles.badge}>{todo.category}</span>
        
        <h1 className={styles.title}>{todo.title}</h1>

        {todo.description && (
          <div className={styles.description_section}>
            <h3 className={styles.section_label}>Description</h3>
            <p className={styles.description_text}>{todo.description}</p>
          </div>
        )}
        
        <div className={styles.meta_group}>
            <p className={styles.meta}>Created on: <strong>{todo.date}</strong></p>
        </div>
      </div>
    </div>
  )
}

export default TodoDetails;