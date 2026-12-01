
import { useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import styles from './Header.module.css'

const Header = () => {
    const { user, signOut } = useAuth()
    const navigate = useNavigate()

    const handleSignOut = () => {
        signOut()
        navigate('/')
    }

    return (
        <header className={styles.header}>
            <h1 className={styles.title}>EstateHub</h1>
            <div className={styles.userSection}>
                {user && (
                    <div className={styles.userInfo}>
                        <span className={styles.userName}>{user.name}</span>
                        <span className={styles.userEmail}>{user.email}</span>
                    </div>
                )}
                <button className={styles.signOutBtn} onClick={handleSignOut}>
                    Sign Out
                </button>
            </div>
        </header>
    )
}

export default Header
