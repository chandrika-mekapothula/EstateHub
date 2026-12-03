import { Route, Routes } from 'react-router-dom'
import Login from '../pages/Login/Login'
import MainLayout from '../components/MainLayout/MainLayout'
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRoute'
import Home from '../pages/Home/Home'
import Buy from '../pages/Buy/Buy'
import Sell from '../pages/Sell/Sell'
import Rent from '../pages/Rent/Rent'
import Loans from '../pages/Loans/Loans'
import Tools from '../pages/Tools/Tools'
import UnAuthorized from '../pages/unAuthorized/unAuthorized'
import NotFound from '../pages/NotFound/NotFound'
import PropertyDetails from '../pages/PropertyDetails/PropertyDetails'
import Dashboard from '../pages/Dashboard/Dashboard'

const AppRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={<Login />} />
            <Route element={<MainLayout />}>
                <Route element={<ProtectedRoute screen='home' />}>
                    <Route path='/home' element={<Home />} />
                </Route>
                <Route element={<ProtectedRoute screen='buy' />}>
                    <Route path='/buy' element={<Buy />} />
                </Route>
                <Route element={<ProtectedRoute screen='sell' />}>
                    <Route path='/sell' element={<Sell />} />
                </Route>
                <Route element={<ProtectedRoute screen='rent' />}>
                    <Route path='/rent' element={<Rent />} />
                </Route>
                <Route element={<ProtectedRoute screen='loans' />}>
                    <Route path='/loans' element={<Loans />} />
                </Route>
                <Route element={<ProtectedRoute screen='tools' />}>
                    <Route path='/tools' element={<Tools />} />
                </Route>
                <Route element={<ProtectedRoute screen='dashboard' />}>
                    <Route path='/dashboard' element={<Dashboard />} />
                </Route>
                <Route path='/property/:id' element={<PropertyDetails />} />
            </Route>
            <Route path='/unAuthorized' element={<UnAuthorized />} />
            <Route path='*' element={<NotFound />} />
        </Routes>
    )
}

export default AppRoutes
