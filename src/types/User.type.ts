export type Screens = "home" | "buy" | "sell" | "rent" | "loans" | "tools" | "dashboard"
export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    accessibleScreens: Screens[];
}
export interface UserCredential extends User {
    password: string;
}
export interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    signIn: (email: string, password: string) => boolean;
    signOut: () => void;
}
