import { useContext } from 'react'
import { LocationContext } from '../context/LocationContext'

const useLocation = () => {
    const context = useContext(LocationContext)
    if (!context) {
        throw new Error("useLocation should be used inside the LocationProvider")
    }
    return context
}
export default useLocation
