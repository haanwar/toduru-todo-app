import { useState } from 'react'
import { getRouteApi, useNavigate } from '@tanstack/react-router'
import styles from '@/components/categories/edit-category/editCategory.module.css'
import { useStore } from '@/store/useStore'

const route = getRouteApi('/editCategory/$category')

function EditCategory() {
  const navigate = useNavigate()
  const { editCategory } = useStore()
  const { category: existingName } = route.useParams()

  const [newName, setNewName] = useState(existingName)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newName.trim() && newName !== existingName) {
      editCategory(existingName, newName)
    }
    navigate({ to: '/categories' })
  }

  const handleCancel = () => {
    navigate({ to: '/categories' })
  }

  return (
    <div className={styles.create_container}>
      <div className={styles.form_card}>
        <h2 className={styles.form_title}>Edit Category</h2>
        
        <form onSubmit={handleSubmit} className={styles.category_form}>
          <div className={styles.input_group}>
            <label>Category Name</label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className={styles.input_field}
              placeholder={existingName}
              autoFocus
            />
          </div>
          
          <div className={styles.form_actions}>
            <button 
              type="button" 
              onClick={handleCancel} 
              className={styles.cancel_btn}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className={styles.submit_btn}
              disabled={!newName.trim() || newName === existingName}
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditCategory