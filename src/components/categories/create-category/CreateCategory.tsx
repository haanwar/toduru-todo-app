import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useStore } from '@/store/useStore'
import styles from '@/components/categories/create-category/createCategory.module.css'

function CreateCategory() {
  const navigate = useNavigate()
  const { addCategory } = useStore()
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name.trim()) return

    addCategory(name.trim())
    navigate({ to: '/categories' })
  }

  return (
    <div className={styles.create_container}>
      <div className={styles.form_card}>
        <h2 className={styles.form_title}>New Category</h2>
        
        <form onSubmit={handleSubmit} className={styles.category_form}>
          <div className={styles.input_group}>
            <label htmlFor="categoryName">Name</label>
            <input
              id="categoryName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Fitness, Coding, Travel"
              autoFocus
              className={styles.input_field}
            />
          </div>

          <div className={styles.form_actions}>
            <button 
              type="button" 
              onClick={() => navigate({ to: '/categories' })} 
              className={styles.cancel_btn}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className={styles.submit_btn}
              disabled={!name.trim()}
            >
              Add Category
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateCategory