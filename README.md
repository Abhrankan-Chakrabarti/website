# Abhrankan Chakrabarti's website

[![Playwright Tests](https://github.com/Abhrankan-Chakrabarti/website/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/Abhrankan-Chakrabarti/website/actions/workflows/playwright.yml)

Personal website and portfolio for Abhrankan Chakrabarti:

- [Home](index.html) — introduction and featured work
- [Projects](projects.html) — current projects and external repositories
- [Writing](writing.html) — notes on systems security, AI infrastructure, mathematics, algorithms, and cryptography
- [Now](now.html) — current focus and activity
- [Lab](lab.html) — live service checks and interactive API tools
- [Chamber](chamber.html) — The Chamber of Primes: Fermat's difference of squares visualizer & Sieve of Ma'at
- [The Chamber of Primes Report](CHAMBER_OF_PRIMES.md) — architecture, Fermat engine, Legendre sieve, and visualizer implementation report
- [API documentation](API.md) — production-facing contracts for `lab-api` and `crypto-lab`
- [Releases](RELEASES.md) — project and website release history

The production site is served as a static website by Nginx at:

<https://abhrankan.duckdns.org>

## Repository structure

```text
website/
├── .github/
│   └── workflows/
│       └── playwright.yml    # CI workflow for Playwright smoke tests & daily checks
├── index.html                 # Home page
├── projects.html              # Project portfolio
├── writing.html               # Writing index
├── now.html                  # Current work and focus
├── lab.html                  # Interactive lab and service checks
├── chamber.html               # The Chamber of Primes visualizer
├── CHAMBER_OF_PRIMES.md      # Source Markdown for CHAMBER_OF_PRIMES.html
├── CHAMBER_OF_PRIMES.html    # Architecture and implementation report for The Chamber of Primes
├── API.md                    # Source Markdown for API.html
├── API.html                  # Generated API documentation page
├── RELEASES.md               # Source Markdown for RELEASES.html
├── RELEASES.html             # Generated release history page
├── style.css                 # Shared site styles
├── package.json              # Project metadata & test scripts
├── package-lock.json         # Lockfile for dev dependencies
├── playwright.config.js      # Playwright multi-project test configuration
├── tests/
│   ├── chamber.spec.js        # The Chamber of Primes E2E visualizer & WebSocket test suite
│   ├── lab-smoke.spec.js      # End-to-end smoke & regression test suite
│   ├── research-graph.spec.js # Interactive Research Graph Explorer Playwright tests
│   └── sovereign-ai.spec.js   # Sovereign AI Zero-Trust visualizer & live demo tests
├── assets/
│   ├── chamber.css           # Chamber visualizer styles
│   ├── chamber.js            # Chamber WebSocket client & canvas visualizer
│   ├── lab-api.css           # Lab-specific styles
│   ├── lab-api.js            # Lab API client and interactions
│   └── css/style.css         # Additional shared stylesheet
└── writing/
    ├── calculating-pi/
    ├── chamber-of-primes/
    ├── golden-ratio/
    ├── history-of-cryptography/
    ├── mersenne-primes/
    ├── pythagorean-triples/
    └── zero-trust-silicon-to-vram/
```

`API.html` and `RELEASES.html` are generated from their Markdown sources. Update
the corresponding `.md` files rather than editing the generated HTML directly.

## Lab integrations

The Lab page is a frontend for two local services published through Nginx.

### `lab-api`

`lab-api` is a Rust/Axum service bound to `127.0.0.1:8088`. The website uses
its public routes for:

- service health
- application metadata
- Catalan numbers
- Fibonacci numbers
- greatest common divisors
- primality testing
- next-prime, previous-prime, and prime-gap calculations
- the prime-counting function π(n)
- bounded prime factorisation
- Euler's totient function φ(n)
- Möbius function μ(n)
- Divisor-count function τ(n)
- Divisor-sum function σ(n)
- Sorted positive divisors

The factorisation, totient, Möbius, divisor-count, divisor-sum, and divisors
tools support `0 ≤ n ≤ 1,000,000` (Number Theory Explorer: `1 ≤ n ≤ 1,000,000`)
and use bounded trial division for demonstrations rather than general-purpose
factoring. The Lab page includes a unified Number Theory Explorer dashboard
consolidating these endpoints with deep-linking (`?explore=<n>`), permalink sharing,
and structured mathematical plain-text copying, alongside request latency, status, and cURL telemetry.

The School portal is served by the same backend below `/school/`. The website
documents the complete route and authentication contract in [API.md](API.md).

Repository: <https://github.com/Abhrankan-Chakrabarti/lab-api>

### `crypto-lab`

`crypto-lab` is a separate Rust/Axum service bound to `127.0.0.1:8089`. The
Lab page uses its public health, information, and FoxMath number theory exploration routes,
and provides interactive tools for:

- Number-theoretic & elliptic curve exploration (Tonelli-Shanks, Legendre, CRT, continued fractions, ECC point ops)
- Textbook cryptosystems suite (RSA keygen, encrypt, decrypt with CRT, crack; Diffie–Hellman keygen, derive, crack)
- Two-stage Pollard's p - 1 integer factorization (B1, B2) with automatic prime backtracking and prime gap difference tables
- Lenstra's ECM elliptic curve integer factorization (B1, B2) with random Weierstrass curves and SplitMix64 PRNG
- Dixon's random squares integer factorization with quadratic residue factor base and GF(2) linear algebra
- Quadratic Sieve (QS) integer factorization: polynomial sieving over [-M, M] with Tonelli-Shanks root initialization and GF(2) linear algebra
- Shanks's Square Forms Factorization (SQUFOF): unconditionally deterministic O(n^(1/4)) binary quadratic form factoring
- Fermat's difference of squares factorization engine & WebSocket streaming endpoint (`/v1/math/chamber/ws`)
- Mersenne primes, deterministic Lucas–Lehmer primality testing, and prime sequence enumeration (M<sub>p</sub> = 2<sup>p</sup> − 1) with recurrence step tracing
- Euclid–Euler even perfect numbers (2<sup>p−1</sup>(2<sup>p</sup> − 1)) and aliquot sum verification (σ(n) = 2n)
- Seeded, reproducible challenge generation across 17 mathematical & cryptographic topics
- **Interactive Research Graph Explorer (`#graph-explorer`)**: In-page Catalog browsing, Node neighborhood drill-down, weighted Path Finder (`from` → `to`), adaptive difficulty (`beginner`, `intermediate`, `advanced`), request cancellation, error handling, and progressive-enhancement links to server-rendered FactorDB Navigator, Path Finder, Knowledge Map, and Research Workspaces
- SHA-256 and SHA-512 hashing (authenticated)
- HMAC generation (authenticated)
- HMAC verification (authenticated)

Credentials are requested only per protected operation (hash/HMAC), sent only with that request,
and cleared from the form afterward. The page does not persist credentials. Math routes are public.

Repository: <https://github.com/foxhackerzdevs/crypto-lab>

### The Chamber of Primes (`chamber.html`)

An Ancient Egyptian-themed real-time interactive visualizer for Fermat's Difference of Squares factorization:

$$
n = x^2 - y^2 = (x - y)(x + y)
$$

- **Geometric HTML5 Canvas:** Dynamically visualizes the outer $x \times x$ stone square and the carved $y \times y$ void, demonstrating the gnomon's reassembly into $(x - y) \times (x + y)$.
- **Egyptian Hieroglyphic Numerals:** Real-time base-10 additive numeral converter generating authentic Unicode hieroglyphs (`𓁨 𓆐 𓂭 𓆼 𓍢 𓎆 𓏺`).
- **The Sieve of Ma'at:** 20 small prime runes ($p \in [3, 73]$) providing live visual feedback for Legendre quadratic residue rejection where $(r/p) = -1$, eliminating $>99.999\%$ of non-squares.
- **Dual-Mode Streaming:** Bidirectional WebSocket stream (`/crypto-api/v1/math/chamber/ws`) with automated REST simulation fallback.
- **Pharaoh Presets:** Tutankhamun ($n = 5959$), Cleopatra ($n = 8051$), Ramses II ($n = 10969629527$ factoring a 34-bit RSA modulus in step 1), and Nefertiti ($n = 1000000007$).

## Nginx routing

The static website is served from the Nginx document root. Nginx proxies the
backend services while preserving the public URL shape:

```text
/api/*         → http://127.0.0.1:8088/*
/school/*      → http://127.0.0.1:8088/school/*
/crypto-api/*  → http://127.0.0.1:8089/*
```

The School portal UI and `/school/api/health` are public. The remaining School
API routes use Nginx Basic Authentication, and admin routes additionally rely
on the authenticated-user allowlist enforced by `lab-api`.

The core lab API health, metadata, mathematical routes, and Catalan alias are
public. The system snapshot is protected by Basic Authentication.

The `crypto-lab` health, information, `/crypto-api/v1/math/*`, and public FactorDB Research Graph / exploration routes (including `GET /crypto-api/v1/factordb/graph` and `/crypto-api/factordb/{graph,graph/path,map,workspaces}`) are public. Hash, HMAC, and FactorDB mutation routes are protected by Basic Authentication.

See [API.md](API.md) for the complete public contract and example Nginx
configuration.

## Local preview

The site is static and can be previewed with any local HTTP server. For
example, from the repository root:

```bash
python3 -m http.server 8000
```

Then open <http://127.0.0.1:8000/>.

When opening `lab.html` directly as a `file:` URL, the frontend falls back to
the production API host. When served over HTTP, it uses the relative `/api/`
and `/crypto-api/` paths expected from the Nginx deployment.

## Automated testing

The repository includes a persistent, reusable Playwright smoke and regression test suite covering:

- **Explorer Presets**: Mathematical verification of presets `360` (composite, abundant, not square-free), `97` (prime, deficient, square-free), `28` (perfect number, $2^2 \times 7$), `30` (sphenic composite, $\mu = -1$), `12` (twin-sandwich composite), and `1` (unit, empty product).
- **Bounds & Parameter Sanitization**: Verifies that out-of-bounds ($n < 1, n > 1{,}000{,}000$) or malformed (`?explore=abc`, `?explore=-15`) query parameters are cleaned on load via `replaceState` without triggering invalid queries, and that manual out-of-bounds input is blocked client-side.
- **Sharing Actions**: Verifies clipboard write permissions, button-label feedback (`Link copied` and `Results copied`), permalink format, and structured Unicode plain-text report generation ($2³ \times 3² \times 5$).
- **Mobile Viewport & Overflow**: Audits iPhone SE ($375 \times 667$) and iPhone 13/14 ($390 \times 844$) viewports to ensure zero horizontal page scroll (`document.documentElement.scrollWidth <= window.innerWidth`).
- **Category Filter Navigation**: Tests dynamic filtering across Number Theory, Simulation, Crypto & Stego, and System categories with `aria-pressed` states.
- **Browser History & State Sync**: Traverses multi-step navigation (`pushState` → `goBack()` → `goForward()`) to confirm input values, search parameters, and explorer cards restore correctly without reloads.
- **Protected API Authentication**: Validates client-side credential requirements, verifies HTTP 401 rejection and password wipe on invalid Basic Auth credentials (`#snapshot-form`, `#hash-form`), and asserts Nginx edge `WWW-Authenticate` realm headers across `/api/v1/snapshot`, `/crypto-api/v1/hash`, and `/school/api/tables` while keeping health routes public.
- **Crypto & Factorization Tools**: Tests operational status badges and metadata discovery, Pollard's rho integer factorization (prime 104729 and composite 8051 = 83 × 97), Fermat's difference of squares (5959 = 59 × 101), Mersenne prime verification via Lucas–Lehmer test (M_31 = 2^31 - 1), Diffie–Hellman key exchange (g=5, p=23, a=6 → A=8), Shanks's SQUFOF factorization ($84{,}923 = 163 \times 521$ with Cycle 1 & Cycle 2 verification), Lenstra's ECM elliptic curve factorization ($1{,}393{,}429 = 1{,}009 \times 1{,}381$), and Two-stage Pollard's $p - 1$ factorization ($1{,}393{,}429 = 1{,}009 \times 1{,}381$).
- **The Chamber of Primes Suite (`tests/chamber.spec.js`)**: Full E2E coverage for the interactive visualizer on `/chamber.html`:
  - **Cartouche & Stone Tablet**: Verifies page title, cartouche header, stone tablet default values ($n = 5{,}959, x = 78, r = 125$), and Unicode Egyptian hieroglyphic numerals (`𓆼`).
  - **Pharaoh Presets**: Validates interactive preset switching across Cleopatra ($8{,}051$), Ramses II ($10{,}969{,}629{,}527$), Nefertiti ($1{,}000{,}000{,}007$), and Tutankhamun ($5{,}959$), asserting tablet synchronization and hieroglyph updates.
  - **Factorization Victory**: Triggers factorization and asserts revelation of the gold victory banner displaying non-trivial factors ($5959 = 59 \times 101$) and final tablet dimensions ($x = 80, y = 21$).
  - **Manual Single-Step Iteration**: Tests `#chamber-btn-step` executing individual Fermat iterations without runaway timer advancement in REST simulation or WebSocket streaming.
  - **Animation Speed Slider**: Validates interactive animation delay slider adjustments and telemetry label sync (`60 ms` → `150 ms`).
  - **Mobile Responsiveness**: Asserts zero horizontal overflow (`scrollWidth <= innerWidth`) on mobile viewport benchmarks (iPhone SE and iPhone 13/14).
- **Interactive Research Graph Explorer (`tests/research-graph.spec.js`)**: Verifies Catalog browsing, Node neighborhood drill-down, difficulty level switching (`beginner` / `intermediate` / `advanced`), weighted Path Finder (`from` → `to`) + Swap + Reset, accessible validation and HTTP 404/network error handling, keyboard navigation, and zero horizontal overflow at `375px` mobile width.
- **Sovereign AI Zero-Trust (`tests/sovereign-ai.spec.js`)**: Covers the interactive 4-layer visualizer and live Lab SPDM / `.safetensors` verification demo.
- **Console & Network Error Tracking**: Asserts zero uncaught runtime exceptions (`pageerror`) and zero unhandled rejections during interaction flows.

To run the suite:

```bash
# Run all projects
npm test

# Run against live production deployment (https://abhrankan.duckdns.org) -> generates playwright-live-report
npm run test:live

# Run against local static preview (auto-starts python server with contract mocks) -> generates playwright-local-report
npm run test:local
```

### GitHub Actions CI

The `.github/workflows/playwright.yml` workflow runs a parallel matrix job on every push and pull request to `main`, plus daily scheduled health checks at 04:00 UTC:
- **`live`**: Runs `npm run test:live` (38 tests across `chamber.spec.js`, `lab-smoke.spec.js`, `research-graph.spec.js`, and `sovereign-ai.spec.js`) against production and publishes `playwright-live-report` artifact on failure.
- **`local`**: Runs `npm run test:local` (38 tests across `chamber.spec.js`, `lab-smoke.spec.js`, `research-graph.spec.js`, and `sovereign-ai.spec.js`) against the local static preview with contract mocks and publishes `playwright-local-report` artifact on failure.
- Both matrix jobs use Chromium `stable` pinned via `browser-actions/setup-chrome@v2` with `--with-deps`.

## Updating and deploying

1. Edit the source HTML, CSS, JavaScript, or Markdown files.
2. Regenerate `API.html` or `RELEASES.html` when their Markdown sources change.
3. Preview the static site locally.
4. Copy the updated static files to `/var/www/abhrankan`.
5. Validate and reload Nginx:

   ```bash
   sudo nginx -t
   sudo systemctl reload nginx
   ```

The website repository contains no application server, database, build output,
or runtime dependency. Backend deployment and service management are handled
by the separate `lab-api` and `crypto-lab` repositories.

## License

See [LICENSE](LICENSE).
