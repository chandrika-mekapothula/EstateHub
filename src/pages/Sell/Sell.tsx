
import { properties } from '../../data/properties'
import PropertyBrowser from '../../components/PropertyBrowser/PropertyBrowser'
import styles from './ListingPage.module.css'

const Sell = () => {
    const sellProperties = properties.filter((p) => p.status === 'sell')
    return (
        <div className={styles.page}>
            <h2 className={styles.heading}>Sell Properties</h2>
            <PropertyBrowser properties={sellProperties} mode="sell" />
        </div>
    )
}

export default Sell
