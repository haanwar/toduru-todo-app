import { useStore } from "@/store/useStore"

function TodosList() {
    const { todos } = useStore()
    
    return (
        <>
            <div>TodosList</div>
            {todos.map(todo => <div key={todo.id}>{todo.title}</div>)} 
        </>
    )
}

export default TodosList