import { useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import useLocation from '../../hooks/useLocation'
import styles from './Header.module.css'

const Header = () => {
    const { user, signOut } = useAuth()
    const { location } = useLocation()
    const navigate = useNavigate()

    const handleSignOut = () => {
        signOut()
        navigate('/')
    }

    return (
        <header className={styles.header}>
            <h1 className={styles.title}>EstateHub</h1>
            <div className={styles.userSection}>
                {location && (
                    <span className={styles.location}>{location}</span>
                )}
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
