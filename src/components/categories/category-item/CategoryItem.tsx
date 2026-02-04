import styles from '@/components/categories/category-item/categoryItem.module.css'
import { useNavigate } from '@tanstack/react-router'

interface CategoryItemProps {
  name: string
  onDelete: (name: string) => void
}

function CategoryItem({ name, onDelete }: CategoryItemProps) {
  const navigate = useNavigate()

  const handleCategoryClick = () => {
    navigate({
      to: '/',
      search: { category: name },
    })
  }

  return (
    <div className={styles.category_card} onClick={handleCategoryClick}>
      <h3 className={styles.category_name}>{name}</h3>

      <div className={styles.category_actions}>
        <button
          onClick={(e) => {
            navigate({
              to:`/editCategory/${name}`
            })
            e.stopPropagation()
          }}
          className={styles.edit_btn}
        >
          Edit
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete(name)
          }}
          className={styles.delete_btn}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default CategoryItem