export type PropertyCategory = "residential" | "commercial" | "agriculture"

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
    category: PropertyCategory;
    image: string;
    isPopular?: boolean;
    agentId?: string;
    floor?: string;
    totalFloors?: number;
    transactionType?: string;
    facing?: string;
    ownership?: string;
    constructionAge?: string;
    overlooking?: string;
    registrationCharges?: number;
    amenities?: string[];
    description?: string;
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
