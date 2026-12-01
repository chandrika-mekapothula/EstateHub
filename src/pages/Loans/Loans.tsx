
import { loanProducts } from '../../data/loans'
import styles from './Loans.module.css'

const formatINR = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(amount)

const Loans = () => {
    return (
        <div className={styles.page}>
            <h2 className={styles.heading}>Home Loans</h2>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Lender</th>
                        <th>Interest Rate</th>
                        <th>Max Tenure</th>
                        <th>Max Amount</th>
                        <th>Processing Fee</th>
                        <th>EMI per Lakh</th>
                    </tr>
                </thead>
                <tbody>
                    {loanProducts.map((loan) => (
                        <tr key={loan.id}>
                            <td>{loan.lender}</td>
                            <td>{loan.interestRate}% p.a.</td>
                            <td>{loan.tenureMonths / 12} years</td>
                            <td>{formatINR(loan.maxAmount)}</td>
                            <td>{loan.processingFee}</td>
                            <td>{formatINR(loan.emiPerLakh)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Loans
