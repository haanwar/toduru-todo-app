import styles from './profile.module.css'

function Profile() {
  return (
    <div className={styles.profile_container}>
      <div className={styles.avatar_wrapper}>
        <img src="/profile-pic.jpg" alt="Hazem Anwar" className={styles.profile_pic} />
      </div>
      
      <div className={styles.info_wrapper}>
        <h2 className={styles.name}>Hazem Anwar</h2>
        <p className={styles.about}>
          Software Developer passionate about building clean, 
          user-friendly applications. Currently working on a Todo app with TanStack Router.
        </p>
      </div>
    </div>
  )
}

export default Profile