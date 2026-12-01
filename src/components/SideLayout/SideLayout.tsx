
import { NavLink } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import type { Screens } from '../../types/User.type'
import styles from './SideLayout.module.css'

const navItems: { screen: Screens; label: string; path: string }[] = [
    { screen: 'buy', label: 'Buy', path: '/buy' },
    { screen: 'sell', label: 'Sell', path: '/sell' },
    { screen: 'rent', label: 'Rent', path: '/rent' },
    { screen: 'loans', label: 'Loans', path: '/loans' },
]

const SideLayout = () => {
    const { user } = useAuth()

    return (
        <nav className={styles.navbar}>
            {navItems
                .filter((item) => user?.accessibleScreens.includes(item.screen))
                .map((item) => (
                    <NavLink
                        key={item.screen}
                        to={item.path}
                        className={({ isActive }) =>
                            `${styles.navLink} ${isActive ? styles.active : ''}`
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
        </nav>
    )
}

export default SideLayout
