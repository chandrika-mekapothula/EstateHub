
import styles from './unAuthorized.module.css'

const UnAuthorized = () => {
    return (
        <div className={styles.page}>
            <h1>UnAuthorized User</h1>
            <p>Access Denied, Don't have permission to access.</p>
        </div>
    )
}

export default UnAuthorized
