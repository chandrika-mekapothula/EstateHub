import type { UserCredential } from "../types/User.type";

const allScreens = [
    "home",
    "buy",
    "sell",
    "rent",
    "loans",
    "tools",
    "dashboard",
] as const;

const standardScreens = allScreens.filter((s) => s !== "dashboard");

export const users: UserCredential[] = [
    {
        id: "101",
        name: "Mekapothula",
        email: "chadrikamekapothula@estatehub.com",
        password: "admin123",
        role: "admin",
        accessibleScreens: [...allScreens],
    },
    {
        id: "102",
        name: "Buyer User",
        email: "buyer@gmail.com",
        password: "buyer123",
        role: "buyer",
        accessibleScreens: [...standardScreens],
    },
    {
        id: "103",
        name: "Seller User",
        email: "seller@gmail.com",
        password: "seller123",
        role: "seller",
        accessibleScreens: [...standardScreens],
    },
];
