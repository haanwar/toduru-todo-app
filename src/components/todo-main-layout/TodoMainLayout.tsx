import { Link, Outlet } from "@tanstack/react-router"
import styles from '@/components/todo-main-layout/todoMainLayout.module.css'

function TodoMainLayout() {
  return (
    <>
    <div className={styles.main_layout}>
      <div className={styles.navbar_wrapper}>
        <h1 className={styles.navbar_logo}>Toduru</h1>
        <nav className={styles.navbar_tabs}>
          <Link to="/" activeProps={{ className: styles.active }}>Home</Link>
          <Link to="/categories" activeProps={{ className: styles.active }}>Categories</Link>
          <Link to="/profile" activeProps={{ className: styles.active }}>Profile</Link>
          <Link to="/settings" activeProps={{ className: styles.active }}>Settings</Link>
        </nav>
      </div>
      
      <Outlet />
    </div>
    </>
  )
}

export default TodoMainLayout