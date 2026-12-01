export interface Property {
    id: string;
    title: string;
    locality: string;
    city: string;
    price: number;
    bhk: number;
    propertyType: string;
    furnishing: string;
    sqft: number;
    status: "buy" | "sell" | "rent";
}

export interface LoanProduct {
    id: string;
    lender: string;
    interestRate: number;
    tenureMonths: number;
    maxAmount: number;
    processingFee: string;
    emiPerLakh: number;
}
