
import styles from './NotFound.module.css'

const NotFound = () => {
    return (
        <div className={styles.page}>
            <h1>404 - Not Found</h1>
            <p>The requested page doesn't exist</p>
        </div>
    )
}

export default NotFound
