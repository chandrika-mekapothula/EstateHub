
import type { Property } from '../../types/Property.type'
import styles from './PropertyCard.module.css'

interface Props {
    property: Property
    mode: 'buy' | 'sell' | 'rent'
}

const formatPrice = (price: number, mode: Props['mode']) => {
    const formatted = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(price)
    return mode === 'rent' ? `${formatted}/month` : formatted
}

const PropertyCard = ({ property, mode }: Props) => {
    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h3 className={styles.title}>{property.title}</h3>
                <span className={styles.price}>{formatPrice(property.price, mode)}</span>
            </div>
            <p className={styles.location}>{property.locality}, {property.city}</p>
            <div className={styles.details}>
                <span>{property.bhk} BHK</span>
                <span>{property.propertyType}</span>
                <span>{property.furnishing}</span>
                <span>{property.sqft.toLocaleString()} sqft</span>
            </div>
        </div>
    )
}

export default PropertyCard
