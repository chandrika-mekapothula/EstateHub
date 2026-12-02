import { useState } from 'react'
import type { Property } from '../../types/Property.type'
import PropertyFilters, { type FilterState } from './PropertyFilters'
import PropertyCard from '../PropertyCard/PropertyCard'
import styles from './PropertyBrowser.module.css'

interface Props {
    properties: Property[]
}

const initialFilters: FilterState = {
    search: '',
    minPrice: '',
    maxPrice: '',
    bhk: '',
}

const PropertyBrowser = ({ properties }: Props) => {
    const [filters, setFilters] = useState<FilterState>(initialFilters)

    const filtered = properties.filter((p) => {
        const query = filters.search.trim().toLowerCase()
        if (query) {
            const haystack = `${p.title} ${p.locality} ${p.city}`.toLowerCase()
            if (!haystack.includes(query)) return false
        }
        const min = filters.minPrice ? Number(filters.minPrice) : null
        const max = filters.maxPrice ? Number(filters.maxPrice) : null
        if (min !== null && p.price < min) return false
        if (max !== null && p.price > max) return false
        if (filters.bhk) {
            const matches = filters.bhk === '4' ? p.bhk >= 4 : p.bhk === Number(filters.bhk)
            if (!matches) return false
        }
        return true
    })

    return (
        <div className={styles.browser}>
            <PropertyFilters filters={filters} onChange={setFilters} />
            <p className={styles.resultCount}>
                {filtered.length} {filtered.length === 1 ? 'property' : 'properties'} found
            </p>
            {filtered.length === 0 ? (
                <p className={styles.empty}>No properties match your filters.</p>
            ) : (
                <div className={styles.grid}>
                    {filtered.map((p) => (
                        <PropertyCard key={p.id} property={p} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default PropertyBrowser
