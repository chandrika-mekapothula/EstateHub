
import { properties } from '../../data/properties'
import PropertyBrowser from '../../components/PropertyBrowser/PropertyBrowser'
import styles from './ListingPage.module.css'

const Buy = () => {
    const buyProperties = properties.filter((p) => p.status === 'buy')
    return (
        <div className={styles.page}>
            <h2 className={styles.heading}>Buy Properties</h2>
            <PropertyBrowser properties={buyProperties} mode="buy" />
        </div>
    )
}

export default Buy
