
import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import Header from '../Header/Header'
import SideLayout from '../SideLayout/SideLayout'
import styles from './MainLayout.module.css'

const MainLayout = () => {
    const { isAuthenticated } = useAuth()

    if (!isAuthenticated) {
        return <Navigate to='/' replace />
    }

    return (
        <div className={styles.layout}>
            <Header />
            <SideLayout />
            <main className={styles.content}>
                <Outlet />
            </main>
        </div>
    )
}

export default MainLayout
