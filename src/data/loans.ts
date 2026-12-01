import type { LoanProduct } from "../types/Property.type";

export const loanProducts: LoanProduct[] = [
    {
        id: "L001",
        lender: "HDFC Bank",
        interestRate: 8.50,
        tenureMonths: 240,
        maxAmount: 50000000,
        processingFee: "0.5% + GST",
        emiPerLakh: 8669
    },
    {
        id: "L002",
        lender: "SBI",
        interestRate: 8.40,
        tenureMonths: 240,
        maxAmount: 45000000,
        processingFee: "0.35% + GST",
        emiPerLakh: 8611
    },
    {
        id: "L003",
        lender: "ICICI Bank",
        interestRate: 8.75,
        tenureMonths: 300,
        maxAmount: 70000000,
        processingFee: "0.5% + GST",
        emiPerLakh: 8337
    },
    {
        id: "L004",
        lender: "Axis Bank",
        interestRate: 8.90,
        tenureMonths: 240,
        maxAmount: 55000000,
        processingFee: "1% + GST",
        emiPerLakh: 8731
    },
    {
        id: "L005",
        lender: "LIC Housing Finance",
        interestRate: 9.10,
        tenureMonths: 300,
        maxAmount: 50000000,
        processingFee: "0.25% + GST",
        emiPerLakh: 8587
    }
];
