import { useMemo, useState } from 'react'
import type { Property } from '../../types/Property.type'
import PropertyFilters, { type FilterState } from './PropertyFilters'
import PropertyCard from './PropertyCard'
import styles from './PropertyBrowser.module.css'

interface Props {
    properties: Property[]
    mode: 'buy' | 'sell' | 'rent'
}

const initialFilters: FilterState = {
    search: '',
    minPrice: '',
    maxPrice: '',
    bhk: '',
}

const PropertyBrowser = ({ properties, mode }: Props) => {
    const [filters, setFilters] = useState<FilterState>(initialFilters)

    const filtered = useMemo(() => {
        const min = filters.minPrice ? Number(filters.minPrice) : null
        const max = filters.maxPrice ? Number(filters.maxPrice) : null
        const query = filters.search.trim().toLowerCase()

        return properties.filter((p) => {
            if (query) {
                const haystack = `${p.title} ${p.locality} ${p.city}`.toLowerCase()
                if (!haystack.includes(query)) return false
            }
            if (min !== null && p.price < min) return false
            if (max !== null && p.price > max) return false
            if (filters.bhk) {
                const bhkFilter = filters.bhk === '4' ? 4 : Number(filters.bhk)
                const matches = filters.bhk === '4' ? p.bhk >= 4 : p.bhk === bhkFilter
                if (!matches) return false
            }
            return true
        })
    }, [properties, filters])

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
                        <PropertyCard key={p.id} property={p} mode={mode} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default PropertyBrowser
