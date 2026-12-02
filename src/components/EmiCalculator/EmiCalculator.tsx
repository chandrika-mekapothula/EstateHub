import { useState } from 'react'
import styles from './EmiCalculator.module.css'

const formatINR = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(amount)

const EmiCalculator = () => {
    const [principal, setPrincipal] = useState('5000000')
    const [rate, setRate] = useState('8.5')
    const [years, setYears] = useState('20')

    const loanAmount = Number(principal) || 0
    const annualRate = Number(rate) || 0
    const tenureYears = Number(years) || 0
    const n = tenureYears * 12
    const r = annualRate / 1200

    const emi =
        loanAmount > 0 && n > 0 && r > 0
            ? (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
            : 0
    const totalPayment = emi * n
    const totalInterest = totalPayment - loanAmount

    return (
        <div className={styles.calculator}>
            <div className={styles.inputs}>
                <label className={styles.field}>
                    Loan Amount (₹)
                    <input
                        type="number"
                        min="0"
                        value={principal}
                        onChange={(e) => setPrincipal(e.target.value)}
                    />
                </label>
                <label className={styles.field}>
                    Interest Rate (% p.a.)
                    <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={rate}
                        onChange={(e) => setRate(e.target.value)}
                    />
                </label>
                <label className={styles.field}>
                    Tenure (years)
                    <input
                        type="number"
                        min="0"
                        value={years}
                        onChange={(e) => setYears(e.target.value)}
                    />
                </label>
            </div>
            <div className={styles.results}>
                <div className={styles.resultItem}>
                    <span className={styles.resultLabel}>Monthly EMI</span>
                    <span className={styles.resultValue}>{formatINR(emi)}</span>
                </div>
                <div className={styles.resultItem}>
                    <span className={styles.resultLabel}>Total Interest</span>
                    <span className={styles.resultValue}>{formatINR(totalInterest)}</span>
                </div>
                <div className={styles.resultItem}>
                    <span className={styles.resultLabel}>Total Payment</span>
                    <span className={styles.resultValue}>{formatINR(totalPayment)}</span>
                </div>
            </div>
        </div>
    )
}

export default EmiCalculator
