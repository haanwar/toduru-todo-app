import { useStore } from "@/store/useStore"
import TodoItem from "@/components/todos/todo-item/TodoItem"
import styles from '@/components/todos/todos-list/todosList.module.css'
import { getRouteApi, Link } from "@tanstack/react-router"

const route = getRouteApi('/')

function TodosList() {
    const { todos, editTodo, deleteTodo } = useStore()
    const { category } = route.useSearch()

    const filteredTodos = category 
        ? todos.filter(t => t.category === category)
        : todos
    
    return (
        <div className={styles.container}>
            <div className={styles.header_row}>
                <h2 className={styles.title}>Your Tasks</h2>
                <Link to="/createTodo" className={styles.add_btn}>
                    + New Task
                </Link>
            </div>

            <div className={styles.list_wrapper}>
                {filteredTodos.length > 0 ? (
                    filteredTodos.map(todo => (
                        <TodoItem 
                            key={todo.id} 
                            todo={todo} 
                            onEdit={editTodo} 
                            onDelete={deleteTodo} 
                        />
                    ))
                ) : (
                    <p className={styles.empty_state}>No tasks found. Start by adding one!</p>
                )}
            </div>
        </div>
    )
}

export default TodosList