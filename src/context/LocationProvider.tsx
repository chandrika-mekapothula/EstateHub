import { useState, type ReactNode } from 'react'
import { LocationContext } from './LocationContext'

const LocationProvider = ({ children }: { children: ReactNode }) => {
    const [location, setLocation] = useState<string | null>(null);

    return (
        <LocationContext.Provider value={{ location, setLocation }}>
            {children}
        </LocationContext.Provider>
    )
}

export default LocationProvider
