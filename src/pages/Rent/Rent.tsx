
import { properties } from '../../data/properties'
import PropertyBrowser from '../../components/PropertyBrowser/PropertyBrowser'
import styles from './ListingPage.module.css'

const Rent = () => {
    const rentProperties = properties.filter((p) => p.status === 'rent')
    return (
        <div className={styles.page}>
            <h2 className={styles.heading}>Rent Properties</h2>
            <PropertyBrowser properties={rentProperties} mode="rent" />
        </div>
    )
}

export default Rent
