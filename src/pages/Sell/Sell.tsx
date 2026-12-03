import { properties } from '../../data/properties'
import PropertyBrowser from '../../components/PropertyBrowser/PropertyBrowser'
import useLocation from '../../hooks/useLocation'
import styles from './ListingPage.module.css'

const Sell = () => {
    const { location } = useLocation()
    const sellProperties = properties.filter(
        (p) => p.status === 'sell' && (!location || p.city === location)
    )
    return (
        <div className={styles.page}>
            <h2 className={styles.heading}>Sell Properties</h2>
            <PropertyBrowser properties={sellProperties} />
        </div>
    )
}

export default Sell
