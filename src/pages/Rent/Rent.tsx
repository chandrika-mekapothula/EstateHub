import { properties } from '../../data/properties'
import PropertyBrowser from '../../components/PropertyBrowser/PropertyBrowser'
import useLocation from '../../hooks/useLocation'
import styles from './ListingPage.module.css'

const Rent = () => {
    const { location } = useLocation()
    const rentProperties = properties.filter(
        (p) => p.status === 'rent' && (!location || p.city === location)
    )
    return (
        <div className={styles.page}>
            <h2 className={styles.heading}>Rent Properties</h2>
            <PropertyBrowser properties={rentProperties} />
        </div>
    )
}

export default Rent
