import type { Property } from "../types/Property.type";
import type { Agent } from "../types/Agent.type";
import { agents } from "./agents";

export interface PropertyDetails {
    title: string;
    subtitle: string;
    superBuiltUpArea: string;
    ratePerSqft: string;
    floor: string;
    transactionType: string;
    statusLabel: string;
    facing: string;
    furnishedStatus: string;
    ownership: string;
    constructionAge: string;
    overlooking: string;
    price: number;
    registrationCharges: number;
    address: string;
    furnishing: string;
    amenities: string[];
    description: string;
    agent: Agent | undefined;
}

const inr = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
});

const inrCompact = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
    notation: "compact",
});

const cityState: Record<string, string> = {
    Bengaluru: "Karnataka",
    Hyderabad: "Telangana",
    Mumbai: "Maharashtra",
    Kolkata: "West Bengal",
    Delhi: "Delhi",
    Pune: "Maharashtra",
    Chennai: "Tamil Nadu",
};

const defaultAmenities = [
    "Power Backup",
    "Reserved Parking",
    "24x7 Security",
    "Air Conditioning",
    "RO Water System",
];

const statusLabels: Record<Property["status"], string> = {
    buy: "Ready to Move",
    sell: "Ready to Move",
    rent: "Available for Rent",
};

const statusAction: Record<Property["status"], string> = {
    buy: "For Sale",
    sell: "For Sale",
    rent: "For Rent",
};

const configLabel = (p: Property) =>
    p.bhk > 0 ? `${p.bhk} BHK` : p.propertyType;

const formatRate = (p: Property) => {
    if (p.status === "rent") return `${inr.format(p.price)}/month`;
    if (p.sqft > 0) {
        const perSqft = Math.round(p.price / p.sqft);
        return `${inr.format(perSqft)}/sqft`;
    }
    return "";
};

const generateDescription = (p: Property, priceLabel: string): string => {
    if (p.description) return p.description;
    const parts = [
        `This well maintained ${configLabel(p)} ${p.propertyType.toLowerCase()} is currently offered ${statusAction[p.status].toLowerCase()} in ${p.locality}, ${p.city}.`,
    ];
    if (p.status !== "rent") {
        parts.push(
            `This ready to move property located in ${p.locality} is available at the price of ${priceLabel}.`
        );
    } else {
        parts.push(
            `This ${configLabel(p).toLowerCase()} available for rent in ${p.locality} is listed at ${priceLabel}.`
        );
    }
    parts.push(
        `The property offers a super built-up area of ${p.sqft.toLocaleString()} sqft and comes ${p.furnishing.toLowerCase()}.`,
        `The apartment is provided with ${defaultAmenities.map((a) => a.toLowerCase()).join(", ")}.`
    );
    return parts.join(" ");
};

export const getPropertyDetails = (property: Property): PropertyDetails => {
    const priceLabel =
        property.status === "rent"
            ? `${inr.format(property.price)}/month`
            : `${inrCompact.format(property.price)}`;

    const registrationCharges =
        property.registrationCharges ??
        (property.status === "rent" ? 0 : Math.round(property.price * 0.06));

    const state = cityState[property.city] ?? "India";

    const details: PropertyDetails = {
        title: `${configLabel(property)} ${property.sqft.toLocaleString()} Sqft ${property.propertyType} ${statusAction[property.status]} in ${property.locality}, ${property.city}`,
        subtitle: priceLabel,
        superBuiltUpArea: `${property.sqft.toLocaleString()} sqft`,
        ratePerSqft: formatRate(property),
        floor:
            property.floor ??
            (property.totalFloors
                ? `Floor ${property.totalFloors - 1} (Out of ${property.totalFloors} Floors)`
                : "Ground Floor"),
        transactionType: property.transactionType ?? "Resale",
        statusLabel: statusLabels[property.status],
        facing: property.facing ?? "East",
        furnishedStatus: property.furnishing,
        ownership: property.ownership ?? "Freehold",
        constructionAge: property.constructionAge ?? "New Construction",
        overlooking: property.overlooking ?? "Main Road",
        price: property.price,
        registrationCharges,
        address: `${property.locality}, ${property.city}, ${state}`,
        furnishing: property.furnishing,
        amenities: property.amenities ?? defaultAmenities,
        description: "",
        agent: agents.find((a) => a.id === property.agentId),
    };
    details.description = generateDescription(property, priceLabel);
    return details;
};
