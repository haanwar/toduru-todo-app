import { useStore } from '@/store/useStore'
import styles from '@/components/settings/settings.module.css'

function Settings() {
  const { theme, toggleTheme } = useStore()

  return (
    <div className={styles.settings_container}>
      <button 
          onClick={toggleTheme} 
          className={`${styles.toggle_btn} ${theme === 'dark' ? styles.dark : styles.light}`}
        >
          <span className={styles.icon}>{theme === 'dark' ? '🌙' : '☀️'}</span>
          <span className={styles.label}>
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </span>
        </button>
    </div>
  )
}

export default Settings