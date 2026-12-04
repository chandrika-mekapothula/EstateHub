# EstateHub — Product Specification (As-Built)

EstateHub is a real-estate portal for browsing properties to **buy, sell, and rent**, comparing **home loan products**, and using **financial calculators**. It is a fully client-side React application — all data comes from static in-memory datasets; there is no backend, database, or real authentication service.

## Tech Stack

| Layer | Technology |
|---|---|
| UI | React 19.3 |
| Language | TypeScript ~6.0 |
| Build / Dev | Vite 8 (`@vitejs/plugin-react`) |
| Routing | react-router-dom 7.18 |
| State | React Context (`AuthContext`, `LocationContext`) — no external state library |
| Styling | Per-component CSS modules (`*.module.css`) |
| Data | Static TypeScript datasets under `src/data/` (Unsplash images for property photos) |

Scripts (`package.json`): `npm run dev`, `npm run build` (`tsc -b && vite build`), `npm run lint`, `npm run preview`. No test framework is configured.

## Architecture

```
src/
├── main.tsx / App.tsx            # Providers + router mount
├── routes/AppRoutes.tsx          # All route definitions
├── pages/                        # Route-level screens
│   ├── Login/                    # /  (public sign-in)
│   ├── Home/                     # /home  (search, popular, agents, tools)
│   ├── Buy/ Sell/ Rent/          # /buy /sell /rent  (listing browsers)
│   ├── Loans/                    # /loans (loan product table)
│   ├── Tools/                    # /tools (calculator hub, ?tool=emi|interior)
│   ├── Dashboard/                # /dashboard (admin-only welcome)
│   ├── PropertyDetails/          # /property/:id
│   ├── NotFound/                 # * catch-all
│   └── unAuthorized/             # /unAuthorized
├── components/
│   ├── MainLayout/               # Header + NavBar + <Outlet/>
│   ├── Header/                   # Logo, selected city, user info, sign out
│   ├── NavBar/                   # Screen links filtered by accessibleScreens
│   ├── ProtectedRoute/           # Auth + per-screen authorization guard
│   ├── LocationModal/            # City picker overlay
│   ├── PropertyBrowser/          # Filter bar + results grid
│   ├── PropertyFilters/          # search / min-max price / BHK filters
│   ├── PropertyCard/             # Listing card linking to /property/:id
│   ├── EmiCalculator/            # Home-loan EMI calculator
│   └── InteriorCalculator/       # Interior budgeting calculator
├── context/ + hooks/             # AuthProvider/useAuth, LocationProvider/useLocation
├── data/                         # properties, propertyDetails, agents, loans, locations, User
└── types/                        # Property, Agent, User, LoanProduct
```

## Routing & Access Control

| Path | Screen | Access |
|---|---|---|
| `/` | Login | Public; redirects to `/home` if already signed in |
| `/home` | Home | Authenticated + `home` screen |
| `/buy` | Buy listings | Authenticated + `buy` screen |
| `/sell` | Sell listings | Authenticated + `sell` screen |
| `/rent` | Rent listings | Authenticated + `rent` screen |
| `/loans` | Loan products | Authenticated + `loans` screen |
| `/tools` | Calculators | Authenticated + `tools` screen |
| `/dashboard` | Dashboard | Authenticated + `dashboard` screen (admin only) |
| `/property/:id` | Property details | Any authenticated user (inside `MainLayout`, no per-screen guard) |
| `/unAuthorized` | Unauthorized | Authenticated users lacking screen access |
| `*` | Not Found | Catch-all |

`MainLayout` redirects unauthenticated users to `/`. Each protected route is wrapped in `<ProtectedRoute screen="...">`, which redirects to `/` when signed out and to `/unAuthorized` when the user's `accessibleScreens` doesn't include that screen.

## Authentication & Roles

- Sign-in is email + password checked against the hardcoded `users` array in `src/data/User.ts`.
- The session lives in `AuthContext` state only — **it is lost on page refresh** (no persistence/token).
- Seeded accounts:

| Name | Email | Password | Role | Screens |
|---|---|---|---|---|
| Mekapothula | chadrikamekapothula@estatehub.com | admin123 | admin | all 7 screens (incl. dashboard) |
| User | user@gmail.com | user123 | buyer | home, buy, sell, rent, loans, tools |
| Seller User | seller@gmail.com | seller123 | seller | home, buy, sell, rent, loans, tools |

- `NavBar` renders only links whose screen is in `user.accessibleScreens`, so non-admin users never see Dashboard.

## Location Scoping

- `LocationContext` holds the selected city (`string | null`).
- On first visit to `/home` with no city selected, `LocationModal` blocks the page until a city is chosen.
- Supported cities (`src/data/locations.ts`): Bengaluru, Hyderabad, Mumbai, Kolkata, Delhi, Pune, Chennai.
- The selected city filters listings on Home, Buy, Sell, and Rent (`p.city === location`); a "Change" button on Home reopens the picker. The city is displayed in the Header.

## Pages

### Home (`/home`)

- Location bar showing the active city + Change button.
- **Search bar**: free-text query (matched against title, locality, city) plus dropdowns for category (residential / commercial / agriculture), configuration (Flat, 1–4+ BHK, Villa, Independent House), and property type (Apartment, Studio, Penthouse, Villa, Office, Showroom, Commercial Land, Agricultural Land, Plot). Search executes on button click and shows a results grid with a count.
- **Popular in {city}**: properties flagged `isPopular` for the selected city.
- **Top Agents**: cards from `src/data/agents.ts` with photo, agency, deal count, rating, phone, email.
- **Tools**: shortcut cards linking to `/tools?tool=emi` and `/tools?tool=interior`.

### Buy / Sell / Rent (`/buy`, `/sell`, `/rent`)

- Each page filters `properties` by `status` (`buy` | `sell` | `rent`) and the selected city, then renders the shared `PropertyBrowser`.
- `PropertyBrowser` provides:
  - Text search over title / locality / city.
  - Min / max price (numeric inputs, inclusive bounds).
  - BHK filter: 1–3 match exactly; "4" matches `bhk >= 4`.
  - Live result count and empty state.
- `PropertyCard` shows image, title, INR-formatted price (with `/month` suffix for rentals), locality/city, BHK or property type, furnishing, and sqft; clicking navigates to `/property/:id`.

### Property Details (`/property/:id`)

- Looks up the property in the static dataset; shows "Property not found" for unknown IDs.
- `getPropertyDetails()` (`src/data/propertyDetails.ts`) derives display fields:
  - Title/subtitle, super built-up area, rate per sqft (price ÷ sqft; `/month` for rent).
  - Floor (explicit or derived from `totalFloors`, default "Ground Floor"), transaction type (default "Resale"), status label ("Ready to Move" / "Available for Rent"), facing (default "East"), ownership (default "Freehold"), construction age (default "New Construction"), overlooking (default "Main Road").
  - Price breakup with approximate registration charges — explicit `registrationCharges` or `6%` of price for non-rent listings.
  - Address assembled from locality + city + state mapping.
  - Amenities (explicit list or 5 defaults: Power Backup, Reserved Parking, 24x7 Security, Air Conditioning, RO Water System).
  - Auto-generated description when none is provided.
  - "Listed By" agent card resolved via `agentId`.
- Ends with the same Tools shortcut section as Home.

### Loans (`/loans`)

- Table of 5 seeded `LoanProduct`s:

| Lender | Rate | Max Tenure | Max Amount | Processing Fee | EMI / Lakh |
|---|---|---|---|---|---|
| HDFC Bank | 8.50% | 240 mo | ₹5 Cr | 0.5% + GST | ₹8,669 |
| SBI | 8.40% | 240 mo | ₹4.5 Cr | 0.35% + GST | ₹8,611 |
| ICICI Bank | 8.75% | 300 mo | ₹7 Cr | 0.5% + GST | ₹8,337 |
| Axis Bank | 8.90% | 240 mo | ₹5.5 Cr | 1% + GST | ₹8,731 |
| LIC Housing Finance | 9.10% | 300 mo | ₹5 Cr | 0.25% + GST | ₹8,587 |

### Tools (`/tools`)

- Query-param driven via `?tool=`:
  - **EMI Calculator** (`?tool=emi`): inputs loan amount (₹), interest rate (% p.a.), tenure (years); outputs monthly EMI (standard amortization formula), total interest, and total payment. Defaults: ₹50,00,000 @ 8.5% for 20 years.
  - **Interior Budget Calculator** (`?tool=interior`): inputs carpet/land area (sqft) and property type (2BHK ₹1,200 / 3BHK ₹1,400 / Villa ₹1,800 / Independent House ₹2,000 per sqft); a "Semi-furnished — include interior cost" checkbox toggles the estimate. Shows area, rate, and estimated interior cost breakdown.
- `/tools` with no param shows a tool-selection grid.

### Dashboard (`/dashboard`)

- Admin-only. Shows a welcome card with the signed-in user's name, role, and email. (No analytics or management features yet.)

## Data Model

### `Property` (`src/types/Property.type.ts`)

```ts
interface Property {
  id: string; title: string; locality: string; city: string;
  price: number; bhk: number; propertyType: string; furnishing: string;
  sqft: number; status: "buy" | "sell" | "rent";
  category: "residential" | "commercial" | "agriculture";
  image: string; isPopular?: boolean; agentId?: string;
  floor?: string; totalFloors?: number; transactionType?: string;
  facing?: string; ownership?: string; constructionAge?: string;
  overlooking?: string; registrationCharges?: number;
  amenities?: string[]; description?: string;
}
```

~300-line seed dataset (`src/data/properties.ts`) across all 7 cities and all three statuses; extended fields are optional and fall back to defaults in `getPropertyDetails()`.

### Other types

- `Agent`: id, name, phone, email, agency, deals, rating, image.
- `LoanProduct`: id, lender, interestRate, tenureMonths, maxAmount, processingFee, emiPerLakh.
- `User` / `UserCredential`: id, name, email, role, `accessibleScreens: Screens[]` (+ `password` on credentials).
- `Screens` union: `"home" | "buy" | "sell" | "rent" | "loans" | "tools" | "dashboard"`.

## Known Limitations / Non-Goals

- **No backend**: all data is static; listings, users, loans, and agents cannot be created or edited at runtime.
- **Insecure demo auth**: passwords stored in plaintext in source; no hashing, tokens, or sessions; auth state resets on refresh.
- `/property/:id` is reachable by any authenticated user regardless of `accessibleScreens` (no per-property screen guard).
- Location selection is in-memory only and resets on reload.
- No tests, no CI, no lint type-checking rules beyond the default ESLint config.
- Property images are hot-linked from Unsplash.
