import { Link } from 'react-router-dom'
import type { Property } from '../../types/Property.type'
import styles from './PropertyCard.module.css'

interface Props {
    property: Property
}

const formatPrice = (property: Property) => {
    const formatted = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(property.price)
    return property.status === 'rent' ? `${formatted}/month` : formatted
}

const PropertyCard = ({ property }: Props) => {
    return (
        <Link to={`/property/${property.id}`} className={styles.card}>
            <img
                src={property.image}
                alt={property.title}
                className={styles.image}
                loading="lazy"
            />
            <div className={styles.cardBody}>
                <div className={styles.cardHeader}>
                    <h3 className={styles.title}>{property.title}</h3>
                    <span className={styles.price}>{formatPrice(property)}</span>
                </div>
                <p className={styles.location}>{property.locality}, {property.city}</p>
                <div className={styles.details}>
                    <span>{property.bhk > 0 ? `${property.bhk} BHK` : property.propertyType}</span>
                    <span>{property.propertyType}</span>
                    <span>{property.furnishing}</span>
                    <span>{property.sqft.toLocaleString()} sqft</span>
                </div>
            </div>
        </Link>
    )
}

export default PropertyCard
