import { useStore } from "@/store/useStore"
import { Link } from "@tanstack/react-router"
import CategoryItem from "../category-item/CategoryItem"
import styles from "./categoriesList.module.css"

function CategoriesList() {
    const { categories, deleteCategory } = useStore()
    
    return (
        <div className={styles.container}>
            <div className={styles.header_row}>
                <h2 className={styles.title}>Categories</h2>
                <Link to="/createCategory" className={styles.add_btn}>
                    + New Category
                </Link>
            </div>

            {/* Grid layout for Category cards */}
            <div className={styles.grid_wrapper}>
                {categories.length > 0 ? (
                    categories.map(category => (
                        <CategoryItem 
                            key={category} 
                            name={category}
                            onDelete={deleteCategory} 
                        />
                    ))
                ) : (
                    <p className={styles.empty_state}>Organize your tasks by adding a category.</p>
                )}
            </div>
        </div>
    )
}

export default CategoriesList