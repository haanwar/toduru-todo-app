import styles from '@/components/todos/todo-item/todoItem.module.css'
import { useNavigate } from '@tanstack/react-router'

interface TodoItemProps {
  todo: any
  onDelete: (id: string) => void
  onEdit: (id: string, updates: any) => void
}

function TodoItem({ todo, onDelete, onEdit }: TodoItemProps) {
  const navigate = useNavigate()

  const handleNavigate = () => {
    navigate({
      to: '/todo/$todoId',
      params: { todoId: todo.id },
    })
  }
  
  return (
      <div className={styles.todo_container} onClick={handleNavigate}>
        <div className={styles.todo_info}>
          <span className={styles.todo_title}>{todo.title}</span>
          <span className={styles.todo_category}>{todo.category}</span>
        </div>

        <div className={styles.todo_actions}>
          <button onClick={() => onEdit(todo.id, {})} className={styles.edit_btn}>
            Edit
          </button>
          <button onClick={(e) => {
            e.stopPropagation(); 
            onDelete(todo.id);
          }}
          className={styles.delete_btn}>
            Delete
          </button>
        </div>
    </div>
  )
}

export default TodoItem