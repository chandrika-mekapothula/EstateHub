import useAuth from '../../hooks/useAuth'
import styles from './Dashboard.module.css'

const Dashboard = () => {
    const { user } = useAuth()

    return (
        <div className={styles.dashboard}>
            <h2 className={styles.title}>Dashboard</h2>
            <div className={styles.card}>
                <p className={styles.welcome}>
                    Welcome back, <strong>{user?.name}</strong>
                </p>
                <p className={styles.meta}>
                    Role: {user?.role} · {user?.email}
                </p>
            </div>
        </div>
    )
}

export default Dashboard
