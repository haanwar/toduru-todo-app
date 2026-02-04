import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useStore } from '@/store/useStore'
import styles from '@/components/todos/create-todo/createTodo.module.css'

function CreateTodo() {
  const navigate = useNavigate()
  const { addTodo, categories } = useStore()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState(categories[0] || 'Uncategorized')
  const [description, setDescription] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    addTodo(title, category, description)
    navigate({ to: '/' })
  }

  return (
    <div className={styles.create_container}>
      <div className={styles.form_card}>
        <h2 className={styles.form_title}>New Task</h2>
        
        <form onSubmit={handleSubmit} className={styles.todo_form}>
          <div className={styles.input_group}>
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Buy groceries"
              autoFocus
            />
          </div>

          <div className={styles.input_group}>
            <label>Category</label>
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* New Description Group */}
          <div className={styles.input_group}>
            <label>Description (Optional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add some details..."
              rows={4}
              className={styles.description_area}
            />
          </div>

          <div className={styles.form_actions}>
            <button 
                type="button" 
                onClick={() => navigate({ to: '/' })} 
                className={styles.cancel_btn}>
              Cancel
            </button>
            <button type="submit" className={styles.submit_btn}>
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateTodo