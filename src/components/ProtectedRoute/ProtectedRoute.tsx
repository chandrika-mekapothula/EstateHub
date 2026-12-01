
import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import type { Screens } from '../../types/User.type'

interface Props {
    screen: Screens
}

const ProtectedRoute = ({ screen }: Props) => {
    const { isAuthenticated, user } = useAuth()

    if (!isAuthenticated) {
        return <Navigate to='/' replace />
    }
    if (user && !user.accessibleScreens.includes(screen)) {
        return <Navigate to='/unAuthorized' replace />
    }
    return <Outlet />
}

export default ProtectedRoute
