export type Screens = "buy" | "sell" | "rent" | "loans"
export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    accessibleScreens: Screens[];
}
export interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    signIn: () => void;
    signOut: () => void;
}
