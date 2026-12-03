import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import styles from './Login.module.css'

const Login = () => {
    const { signIn, isAuthenticated } = useAuth()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    if (isAuthenticated) {
        return <Navigate to='/home' replace />
    }

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        if (signIn(email, password)) {
            setError('')
        } else {
            setError('Invalid email or password')
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>EstateHub</h1>
                <p className={styles.subtitle}>Sign in to continue</p>
                <form className={styles.form} onSubmit={handleSubmit}>
                    <input
                        type="email"
                        className={styles.input}
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        className={styles.input}
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    {error && <p className={styles.error}>{error}</p>}
                    <button type="submit" className={styles.ssoButton}>
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login
