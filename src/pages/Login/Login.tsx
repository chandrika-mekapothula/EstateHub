
import { Navigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import styles from './Login.module.css'

const Login = () => {
    const { signIn, isAuthenticated } = useAuth()

    if (isAuthenticated) {
        return <Navigate to='/home' replace />
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>EstateHub</h1>
                <p className={styles.subtitle}>Sign in to continue</p>
                <button className={styles.ssoButton} onClick={signIn}>
                    Sign in using SSO
                </button>
            </div>
        </div>
    )
}

export default Login
