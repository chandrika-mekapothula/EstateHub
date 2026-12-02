import EmiCalculator from '../../components/EmiCalculator/EmiCalculator'
import InteriorCalculator from '../../components/InteriorCalculator/InteriorCalculator'
import styles from './Tools.module.css'

const Tools = () => {
    return (
        <div className={styles.page}>
            <h2 className={styles.heading}>Tools</h2>

            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>EMI Calculator</h3>
                <EmiCalculator />
            </section>

            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Interior Budget Calculator</h3>
                <p className={styles.sectionDesc}>
                    Estimate interior costs for semi-furnished properties based on area and
                    property type.
                </p>
                <InteriorCalculator />
            </section>
        </div>
    )
}

export default Tools
