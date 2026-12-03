import { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { properties } from '../../data/properties'
import { agents } from '../../data/agents'
import useLocation from '../../hooks/useLocation'
import LocationModal from '../../components/LocationModal/LocationModal'
import PropertyCard from '../../components/PropertyCard/PropertyCard'
import type { PropertyCategory } from '../../types/Property.type'
import styles from './Home.module.css'

interface SearchFilters {
    query: string
    category: string
    configuration: string
    propertyType: string
}

const emptyFilters: SearchFilters = {
    query: '',
    category: '',
    configuration: '',
    propertyType: '',
}

const configurationOptions = [
    { value: '', label: 'Any Configuration' },
    { value: 'flat', label: 'Flat' },
    { value: '1', label: '1 BHK' },
    { value: '2', label: '2 BHK' },
    { value: '3', label: '3 BHK' },
    { value: '4', label: '4+ BHK' },
    { value: 'villa', label: 'Villa' },
    { value: 'independent', label: 'Independent House' },
]

const propertyTypeOptions = [
    { value: '', label: 'Any Property Type' },
    { value: 'Apartment', label: 'Apartment' },
    { value: 'Studio', label: 'Studio' },
    { value: 'Penthouse', label: 'Penthouse' },
    { value: 'Villa', label: 'Villa' },
    { value: 'Office', label: 'Office' },
    { value: 'Showroom', label: 'Showroom' },
    { value: 'Commercial Land', label: 'Commercial Land' },
    { value: 'Agricultural Land', label: 'Agricultural Land' },
    { value: 'Plot', label: 'Plot' },
]

const matchesConfiguration = (p: (typeof properties)[number], config: string) => {
    if (!config) return true
    if (config === 'flat') {
        return ['Apartment', 'Studio'].includes(p.propertyType)
    }
    if (config === 'villa') return p.propertyType === 'Villa'
    if (config === 'independent') return p.propertyType === 'Independent House'
    const bhk = Number(config)
    return config === '4' ? p.bhk >= 4 : p.bhk === bhk
}

const Home = () => {
    const { location, setLocation } = useLocation()
    const [showModal, setShowModal] = useState(false)
    const [draft, setDraft] = useState<SearchFilters>(emptyFilters)
    const [applied, setApplied] = useState<SearchFilters | null>(null)

    const handleSelectLocation = (city: string) => {
        setLocation(city)
        setShowModal(false)
        setApplied(null)
        setDraft(emptyFilters)
    }

    const handleSearch = () => {
        setApplied({ ...draft })
    }

    const cityProperties = useMemo(
        () => properties.filter((p) => p.city === location),
        [location]
    )

    const popular = useMemo(
        () => cityProperties.filter((p) => p.isPopular),
        [cityProperties]
    )

    const searchResults = useMemo(() => {
        if (!applied || !location) return []
        const query = applied.query.trim().toLowerCase()
        return cityProperties.filter((p) => {
            if (applied.category && p.category !== applied.category) return false
            if (!matchesConfiguration(p, applied.configuration)) return false
            if (
                applied.propertyType &&
                p.propertyType.toLowerCase() !== applied.propertyType.toLowerCase()
            ) return false
            if (query) {
                const haystack = `${p.title} ${p.locality} ${p.city}`.toLowerCase()
                if (!haystack.includes(query)) return false
            }
            return true
        })
    }, [applied, cityProperties, location])

    if (!location) {
        return <LocationModal onSelect={handleSelectLocation} />
    }

    return (
        <div className={styles.home}>
            {showModal && (
                <LocationModal onSelect={handleSelectLocation} />
            )}

            <div className={styles.locationBar}>
                <span className={styles.locationLabel}>
                    Showing properties in <strong>{location}</strong>
                </span>
                <button
                    className={styles.changeButton}
                    onClick={() => setShowModal(true)}
                >
                    Change
                </button>
            </div>

            <div className={styles.searchBar}>
                <input
                    type="text"
                    className={styles.searchInput}
                    placeholder={`Search in ${location}`}
                    value={draft.query}
                    onChange={(e) => setDraft({ ...draft, query: e.target.value })}
                />
                <select
                    className={styles.dropdown}
                    value={draft.category}
                    onChange={(e) =>
                        setDraft({ ...draft, category: e.target.value as PropertyCategory | '' })
                    }
                >
                    <option value="">All Categories</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="agriculture">Agriculture</option>
                </select>
                <select
                    className={styles.dropdown}
                    value={draft.configuration}
                    onChange={(e) =>
                        setDraft({ ...draft, configuration: e.target.value })
                    }
                >
                    {configurationOptions.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </select>
                <select
                    className={styles.dropdown}
                    value={draft.propertyType}
                    onChange={(e) =>
                        setDraft({ ...draft, propertyType: e.target.value })
                    }
                >
                    {propertyTypeOptions.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </select>
                <button className={styles.searchButton} onClick={handleSearch}>
                    Search
                </button>
            </div>

            {applied && (
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                        {searchResults.length} result{searchResults.length === 1 ? '' : 's'} in {location}
                    </h2>
                    {searchResults.length === 0 ? (
                        <p className={styles.empty}>No properties match your search.</p>
                    ) : (
                        <div className={styles.grid}>
                            {searchResults.map((p) => (
                                <PropertyCard key={p.id} property={p} />
                            ))}
                        </div>
                    )}
                </section>
            )}

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Popular in {location}</h2>
                {popular.length === 0 ? (
                    <p className={styles.empty}>No popular listings in {location} yet.</p>
                ) : (
                    <div className={styles.grid}>
                        {popular.map((p) => (
                            <PropertyCard key={p.id} property={p} />
                        ))}
                    </div>
                )}
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Top Agents</h2>
                <div className={styles.agentGrid}>
                    {agents.map((agent) => (
                        <div key={agent.id} className={styles.agentCard}>
                            <img
                                src={agent.image}
                                alt={agent.name}
                                className={styles.agentAvatar}
                            />
                            <div className={styles.agentName}>{agent.name}</div>
                            <div className={styles.agentAgency}>{agent.agency}</div>
                            <div className={styles.agentMeta}>
                                <span>{agent.deals} deals</span>
                                <span>★ {agent.rating}</span>
                            </div>
                            <div className={styles.agentContact}>
                                {agent.phone} · {agent.email}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Tools</h2>
                <div className={styles.toolGrid}>
                    <NavLink to="/tools?tool=emi" className={styles.toolCard}>
                        <span className={styles.toolTitle}>EMI Calculator</span>
                        <span className={styles.toolDesc}>
                            Estimate your monthly home loan EMI
                        </span>
                    </NavLink>
                    <NavLink to="/tools?tool=interior" className={styles.toolCard}>
                        <span className={styles.toolTitle}>Interior Budget Calculator</span>
                        <span className={styles.toolDesc}>
                            Plan interior costs for semi-furnished homes
                        </span>
                    </NavLink>
                </div>
            </section>
        </div>
    )
}

export default Home
