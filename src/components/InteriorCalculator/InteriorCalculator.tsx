import { useState } from 'react'
import styles from './InteriorCalculator.module.css'

const interiorRates: Record<string, number> = {
    '2BHK': 1200,
    '3BHK': 1400,
    'Villa': 1800,
    'Independent House': 2000,
}

const propertyTypes = Object.keys(interiorRates)

const formatINR = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(amount)

const InteriorCalculator = () => {
    const [sqft, setSqft] = useState('1200')
    const [propertyType, setPropertyType] = useState('2BHK')
    const [includeInterior, setIncludeInterior] = useState(true)

    const area = Number(sqft) || 0
    const rate = interiorRates[propertyType] ?? 0
    const estimatedCost = includeInterior ? area * rate : 0

    return (
        <div className={styles.calculator}>
            <div className={styles.inputs}>
                <label className={styles.field}>
                    Land / Carpet Area (sqft)
                    <input
                        type="number"
                        min="0"
                        value={sqft}
                        onChange={(e) => setSqft(e.target.value)}
                    />
                </label>
                <label className={styles.field}>
                    Property Type
                    <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                    >
                        {propertyTypes.map((t) => (
                            <option key={t} value={t}>
                                {t}
                            </option>
                        ))}
                    </select>
                </label>
                <label className={styles.checkboxField}>
                    <input
                        type="checkbox"
                        checked={includeInterior}
                        onChange={(e) => setIncludeInterior(e.target.checked)}
                    />
                    Semi-furnished — include interior cost
                </label>
            </div>

            {includeInterior ? (
                <div className={styles.breakdown}>
                    <div className={styles.resultItem}>
                        <span className={styles.resultLabel}>Area</span>
                        <span className={styles.resultValue}>{area.toLocaleString()} sqft</span>
                    </div>
                    <div className={styles.resultItem}>
                        <span className={styles.resultLabel}>Rate ({propertyType})</span>
                        <span className={styles.resultValue}>{formatINR(rate)}/sqft</span>
                    </div>
                    <div className={styles.resultItem}>
                        <span className={styles.resultLabel}>Estimated Interior Cost</span>
                        <span className={styles.resultValue}>{formatINR(estimatedCost)}</span>
                    </div>
                </div>
            ) : (
                <p className={styles.note}>
                    Interior cost is excluded. Check the box above to estimate interior budgeting
                    for a semi-furnished property.
                </p>
            )}
        </div>
    )
}

export default InteriorCalculator
