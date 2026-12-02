import { locations } from '../../data/locations'
import styles from './LocationModal.module.css'

interface Props {
    onSelect: (location: string) => void
}

const LocationModal = ({ onSelect }: Props) => {
    return (
        <>

            <div className={styles.overlay}>
                <div className={styles.logo}>
                    <h1>ESTATE HUB</h1>
                </div>
                <div className={styles.modal}>
                    <h2 className={styles.title}>Choose your location</h2>
                    <p className={styles.subtitle}>Select a city to see properties and agents</p>
                    <div className={styles.grid}>
                        {locations.map((city) => (
                            <button
                                key={city}
                                className={styles.cityButton}
                                onClick={() => onSelect(city)}
                            >
                                {city}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </>

    )
}

export default LocationModal
