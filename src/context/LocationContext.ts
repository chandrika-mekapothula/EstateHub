import { createContext } from 'react'

export interface LocationContextType {
    location: string | null;
    setLocation: (location: string | null) => void;
}

export const LocationContext = createContext<LocationContextType | null>(null);
