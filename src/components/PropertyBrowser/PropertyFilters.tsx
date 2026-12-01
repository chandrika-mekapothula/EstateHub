
import styles from './PropertyFilters.module.css'

export interface FilterState {
    search: string
    minPrice: string
    maxPrice: string
    bhk: string
}

interface Props {
    filters: FilterState
    onChange: (filters: FilterState) => void
}

const PropertyFilters = ({ filters, onChange }: Props) => {
    const update = (patch: Partial<FilterState>) =>
        onChange({ ...filters, ...patch })

    return (
        <div className={styles.filters}>
            <input
                type="text"
                className={styles.searchInput}
                placeholder="Search by title, locality or city"
                value={filters.search}
                onChange={(e) => update({ search: e.target.value })}
            />
            <div className={styles.filterRow}>
                <label className={styles.field}>
                    Min Price
                    <input
                        type="number"
                        min="0"
                        value={filters.minPrice}
                        onChange={(e) => update({ minPrice: e.target.value })}
                    />
                </label>
                <label className={styles.field}>
                    Max Price
                    <input
                        type="number"
                        min="0"
                        value={filters.maxPrice}
                        onChange={(e) => update({ maxPrice: e.target.value })}
                    />
                </label>
                <label className={styles.field}>
                    BHK
                    <select
                        value={filters.bhk}
                        onChange={(e) => update({ bhk: e.target.value })}
                    >
                        <option value="">Any</option>
                        <option value="1">1 BHK</option>
                        <option value="2">2 BHK</option>
                        <option value="3">3 BHK</option>
                        <option value="4">4+ BHK</option>
                    </select>
                </label>
            </div>
        </div>
    )
}

export default PropertyFilters
