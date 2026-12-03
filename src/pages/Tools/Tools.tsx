import { Link, NavLink, useSearchParams } from 'react-router-dom'
import EmiCalculator from '../../components/EmiCalculator/EmiCalculator'
import InteriorCalculator from '../../components/InteriorCalculator/InteriorCalculator'
import styles from './Tools.module.css'

const Tools = () => {
    const [searchParams] = useSearchParams()
    const tool = searchParams.get('tool')

    if (tool === 'emi' || tool === 'interior') {
        return (
            <div className={styles.page}>
                <Link to="/tools" className={styles.backLink}>
                    ← Back to Tools
                </Link>
                <section className={styles.section}>
                    <h3 className={styles.sectionTitle}>
                        {tool === 'emi' ? 'EMI Calculator' : 'Interior Budget Calculator'}
                    </h3>
                    {tool === 'interior' && (
                        <p className={styles.sectionDesc}>
                            Estimate interior costs for semi-furnished properties based on
                            area and property type.
                        </p>
                    )}
                    {tool === 'emi' ? <EmiCalculator /> : <InteriorCalculator />}
                </section>
            </div>
        )
    }

    return (
        <div className={styles.page}>
            <h2 className={styles.heading}>Tools</h2>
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
        </div>
    )
}

export default Tools
