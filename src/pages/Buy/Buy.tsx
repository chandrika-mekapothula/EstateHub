import { properties } from '../../data/properties'
import PropertyBrowser from '../../components/PropertyBrowser/PropertyBrowser'
import useLocation from '../../hooks/useLocation'
import styles from './ListingPage.module.css'

const Buy = () => {
    const { location } = useLocation()
    const buyProperties = properties.filter(
        (p) => p.status === 'buy' && (!location || p.city === location)
    )
    return (
        <div className={styles.page}>
            <h2 className={styles.heading}>Buy Properties</h2>
            <PropertyBrowser properties={buyProperties} />
        </div>
    )
}

export default Buy
