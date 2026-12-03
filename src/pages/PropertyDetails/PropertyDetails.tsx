import { NavLink, useParams } from 'react-router-dom'
import { properties } from '../../data/properties'
import { getPropertyDetails } from '../../data/propertyDetails'
import styles from './PropertyDetails.module.css'

const inr = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
})

const PropertyDetails = () => {
    const { id } = useParams<{ id: string }>()
    const property = properties.find((p) => p.id === id)

    if (!property) {
        return (
            <div className={styles.page}>
                <h2 className={styles.heading}>Property not found</h2>
                <p className={styles.empty}>
                    The property you're looking for doesn't exist or has been removed.
                </p>
                {/* <Link to="/buy" className={styles.backLink}>
                    ← Back to listings
                </Link> */}
            </div>
        )
    }

    const details = getPropertyDetails(property)

    const coreDetails: { label: string; value: string }[] = [
        { label: 'Super Built-up Area', value: `${details.superBuiltUpArea} · ${details.ratePerSqft}` },
        { label: 'Floor', value: details.floor },
        { label: 'Transaction type', value: details.transactionType },
        { label: 'Status', value: details.statusLabel },
        { label: 'Facing', value: details.facing },
        { label: 'Furnished Status', value: details.furnishedStatus },
        { label: 'Type of Ownership', value: details.ownership },
        { label: 'Age Of Construction', value: details.constructionAge },
    ]

    return (
        <div className={styles.page}>
            {/* <Link to={`/${property.status === 'buy' ? 'buy' : property.status === 'sell' ? 'sell' : 'rent'}`} className={styles.backLink}>
                ← Back to listings
            </Link> */}

            <section className={styles.section}>
                <h2 className={styles.title}>{details.title}</h2>
                <p className={styles.subtitle}>{details.subtitle}</p>
                <img
                    src={property.image}
                    alt={property.title}
                    className={styles.image}
                />
                <dl className={styles.detailsGrid}>
                    {coreDetails.map((item) => (
                        <div key={item.label} className={styles.detailItem}>
                            <dt className={styles.detailLabel}>{item.label}</dt>
                            <dd className={styles.detailValue}>{item.value}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>More Details</h3>
                <dl className={styles.detailsGrid}>
                    <div className={styles.detailItem}>
                        <dt className={styles.detailLabel}>Price Breakup</dt>
                        <dd className={styles.detailValue}>
                            {inr.format(details.price)}
                            {property.status !== 'rent' && details.registrationCharges > 0 && (
                                <span className={styles.charges}>
                                    {' '}| {inr.format(details.registrationCharges)} Approx. Registration Charges
                                </span>
                            )}
                        </dd>
                    </div>
                    <div className={styles.detailItem}>
                        <dt className={styles.detailLabel}>Address</dt>
                        <dd className={styles.detailValue}>{details.address}</dd>
                    </div>
                    <div className={styles.detailItem}>
                        <dt className={styles.detailLabel}>Furnishing</dt>
                        <dd className={styles.detailValue}>{details.furnishing}</dd>
                    </div>
                    <div className={styles.detailItem}>
                        <dt className={styles.detailLabel}>Type of Ownership</dt>
                        <dd className={styles.detailValue}>{details.ownership}</dd>
                    </div>
                    <div className={styles.detailItem}>
                        <dt className={styles.detailLabel}>Overlooking</dt>
                        <dd className={styles.detailValue}>{details.overlooking}</dd>
                    </div>
                    <div className={styles.detailItem}>
                        <dt className={styles.detailLabel}>Age of Construction</dt>
                        <dd className={styles.detailValue}>{details.constructionAge}</dd>
                    </div>
                </dl>

                {details.amenities.length > 0 && (
                    <div className={styles.amenities}>
                        <h4 className={styles.amenitiesTitle}>Amenities</h4>
                        <div className={styles.amenityList}>
                            {details.amenities.map((a) => (
                                <span key={a} className={styles.amenity}>{a}</span>
                            ))}
                        </div>
                    </div>
                )}

                <div className={styles.description}>
                    <h4 className={styles.descriptionTitle}>Description</h4>
                    <p className={styles.descriptionText}>{details.description}</p>
                </div>
            </section>

            {details.agent && (
                <section className={styles.section}>
                    <h3 className={styles.sectionTitle}>Listed By</h3>
                    <div className={styles.agentCard}>
                        <img
                            src={details.agent.image}
                            alt={details.agent.name}
                            className={styles.agentAvatar}
                        />
                        <div className={styles.agentInfo}>
                            <div className={styles.agentName}>{details.agent.name}</div>
                            <div className={styles.agentAgency}>{details.agent.agency}</div>
                            <div className={styles.agentMeta}>
                                <span>{details.agent.deals} deals</span>
                                <span>★ {details.agent.rating}</span>
                            </div>
                            <div className={styles.agentContact}>
                                {details.agent.phone} · {details.agent.email}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Tools</h3>
                <div className={styles.toolGrid}>
                    <NavLink to="/tools?tool=emi" className={styles.toolCard}>
                        <span className={styles.toolTitle}>EMI Calculator</span>
                        <span className={styles.toolDesc}>
                            Estimate your monthly home loan EMI
                        </span>
                    </NavLink>
                    <NavLink to="/tools?tool=interior" className={styles.toolCard}>
                        <span className={styles.toolTitle}>Interior Budget Calculator</span>
                        <span className={styles.toolDesc}>
                            Plan interior costs for semi-furnished homes
                        </span>
                    </NavLink>
                </div>
            </section>
        </div>
    )
}

export default PropertyDetails
