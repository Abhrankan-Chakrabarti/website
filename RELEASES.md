# Releases

### [crypto-lab v0.34.1] — 2027-01-02

**Discrete-log Concurrency & Memory Limit.**

#### Fixed
- Serialized memory-heavy discrete-log requests (`/v1/math/dlog`, `/v1/math/dh/crack`) through a single-permit `run_heavy_bound` queue so peak BSGS table usage stays near one table (~136 MiB).
- Retained permits inside the blocking closure if a client disconnects mid-request, and added a 15-second wait timeout returning `503 Service Unavailable`.

### [crypto-lab v0.34.0] — 2026-12-26

**Williams's $p + 1$ Factorization.**

#### Added
- Added public `GET /v1/math/pp1` and `POST /v1/math/pp1` endpoints using an $O(\log k)$ binary Lucas sequence ladder ($V_k(P, 1) \bmod n$) with overflow-safe `i128` modular arithmetic, discriminant checks, and configurable `b1`, `p`, and `seeds` parameters.
- Matches FoxMath's `williams_pp1` implementation and follows the existing `/v1/math/pm1` request/response conventions (118 total method-route entries in `/v1/info`, 84 Rust tests passing).

### [foxmath v0.23.0] — 2026-12-18

**Phase 13 Research Graph Integration (`foxmath` × `crypto-lab v0.33.0`).**

#### Added
- Added pure-stdlib typed Research Graph Python client (`factordb_graph`, `factordb_graph_catalog`, `factordb_graph_node`, `factordb_graph_path`, `format_factordb_graph`) targeting `crypto-lab` `GET /v1/factordb/graph`.
- Added `foxmath graph` CLI command and `foxmath-graph` entry point supporting catalog, node, and path exploration (`--json` and human-readable views).
- Added structured FactorDB exceptions (`FactorDbBadRequestError`, `FactorDbNotFoundError`, `FactorDbTimeoutError`, `FactorDbConnectionError`, `FactorDbResponseError`) inheriting from `FactorDbError(RuntimeError)`.

### [crypto-lab v0.33.0] — 2026-12-17

**Phase 12.3 Research Graph Visualization.**

#### Added
- Added zero-JS, server-rendered SVG neighborhood diagram on `/factordb/graph` with weighted edges, midpoint score badges, and accessible `<title>`/`<desc>` labels.
- Added zero-JS SVG route highlighting on `/factordb/graph/path` with directional border-trimmed arrowheads and clickable node boxes.
- Added mobile responsive scrolling (`.graph-svg-wrap`), single-column form collapse, and 82-test verification across desktop and mobile viewports.

### [crypto-lab v0.32.0] — 2026-12-17

**Phase 12.2 Research Graph JSON API.**

#### Added
- Added `GET /v1/factordb/graph` supporting `catalog`, `node`, and `path` modes with `category`, `level`, and `limit` query filters and deterministic node/edge ordering.

### [crypto-lab v0.31.0] — 2026-12-17

**Phase 12.1 Research Graph Path Finder.**

#### Added
- Added `GET /factordb/graph/path` shortest, highest-weighted path solver across all seven FactorDB node categories with hop-by-hop score explanations.

### [crypto-lab v0.30.0] — 2026-12-17

**Phase 12.0 Research Graph Navigator (alongside v0.24.0–v0.29.0 tracks, journeys, workbenches, and cross-workspace network).**

#### Added
- Added `GET /factordb/graph` node explorer across workbenches, topics, methods, records, guides, missions, and tracks.
- Integrated Adaptive Learning Tracks (`/factordb/tracks`), Personalized Journeys (`/factordb/explore/journey`), Adaptive Research Workspaces, Research Workbenches (`/factordb/workbench/:slug`), and Cross-Workspace Research Network.

### [v0.18.0] — 2026-12-13

**FactorDB Research Workspaces, Zero-Trust Lab Demonstrations, and Expanded Release Documentation.**

#### Added
- Updated the crypto-lab project showcase for v0.23.0, including its FactorDB knowledge graph, research workspaces, and public workspace links.
- Expanded the Lab page to introduce persistent FactorDB records and link directly to GNFS, ECM, and RSA workspaces, the knowledge map, exploration paths, and contextual recommendations.
- Added the live Sovereign AI Zero-Trust demonstration to the Lab and published the companion architecture article and interactive four-layer visualizer.
- Added local and live Playwright test coverage and GitHub Actions workflows for the website and Lab.

#### Updated
- Refreshed `API.md` with the current crypto-lab v0.23.0 API and the complete 109-route metadata registry.
- Updated the Chamber report to distinguish its original crypto-lab v0.8.0 implementation from the current service.
- Added crypto-lab v0.18.0–v0.23.0 release history to `RELEASES.md` and preserved the generated API, Chamber, and Releases pages.
- Updated the Projects and Now pages with the current crypto-lab capabilities and release information.

#### Verification
- Local and live Playwright test matrices pass.
- The crypto-lab API metadata and documentation agree on all 109 route declarations.

### [crypto-lab v0.23.0] — 2026-12-11

**Phase 9.1 Research Workspaces.**

#### Added
- Added `/factordb/workspaces`, plus GNFS, ECM, and RSA research dossiers.
- Each workspace combines FactorDB records, topics, guides, comparisons, timeline milestones, missions, and graph-scored recommendations.
- Added workspace routes and 75-test workspace coverage to the `crypto-lab` route registry.
- Updated the crypto-lab README and public Nginx route allowlist for workspace paths.

### [crypto-lab v0.22.0] — 2026-12-11

**Phase 8.2 Dynamic Exploration Recommendations.**

#### Added
- Added context-aware recommendation scoring across the FactorDB knowledge graph.
- Expanded `/factordb/explore/recommend` with adaptive scoring based on the selected context and learning level.

### [crypto-lab v0.21.0] — 2026-12-11

**Phase 8.1 Recommended Next Nodes.**

#### Added
- Added recommended-next-node suggestions across the FactorDB knowledge graph.

### [crypto-lab v0.20.0] — 2026-12-10

**Phase 8.1 Knowledge Map.**

#### Added
- Added `/factordb/map` as a central knowledge graph navigation hub.
- Added recommended-next-node guidance across collections, topics, methods, records, missions, and learning routes.

### [crypto-lab v0.19.0] — 2026-12-10

**Phase 8.0 Curated Exploration Paths.**

#### Added
- Added `/factordb/paths` for curated Cryptography, Factorization, Prime Discovery, and Fermat & Cunningham journeys.

### [crypto-lab v0.18.0] — 2026-12-10

**Phase 7 Research Missions.**

#### Added
- Added `/factordb/missions` and guided investigations for RSA-140, ECM vs p−1, Euler-to-Cunningham, and M127.
- Linked missions into timelines, guides, collections, topics, and record pages.

### [v0.17.0] — 2026-11-04

**Number Theory Explorer & Sharing Suite, Elliptic Curve Point Addition, Continued Fractions, and Typography Integrity.**

#### Added
- Added the **Unified Number Theory Explorer & Sharing Suite** to The Lab (`/lab.html`):
  - **Unified Explorer Card** (`#nt-explorer-form`): Consolidates the number-theory tools into a single comprehensive, parallelized analysis dashboard. Analyzes any integer $1 \le n \le 1{,}000{,}000$ to report:
    - Primality classification, prime factors with Unicode superscripts ($2^3 \times 3^2 \times 5$), distinct prime factor count $\omega(n)$, and total prime factors with multiplicity $\Omega(n)$.
    - Euler's totient function $\phi(n)$ and coprime density percentage.
    - Prime-counting function $\pi(n)$ with prime density percentage and Prime Number Theorem (PNT) asymptotic comparison ($\sim n / \ln n$).
    - Möbius function $\mu(n)$ with square-factor status.
    - Divisor count $\tau(n)$, divisor sum $\sigma(n)$, and proper aliquot sum $s(n) = \sigma(n) - n$.
    - Structural classification badges: Composite / Prime, Abundant / Deficient / Perfect (with abundance value), and Square-free / Not square-free.
    - Prime neighbors and gap ($p_{\text{prev}} \leftarrow n \rightarrow p_{\text{next}}$, prime bracket, and gap distance).
    - Complete ordered list of all positive divisors.
  - **Deep-Linking & History State Synchronization**:
    - URL query parameter support via `?explore=<n>`.
    - Auto-explores on page load when the parameter is present and pre-populates the explorer input.
    - Updates browser history dynamically (`history.pushState` for exploratory lookups and `replaceState` for URL initialization or back/forward normalization) and syncs with browser navigation (`popstate`).
  - **One-Click Sharing Suite**:
    - **Copy link** (`#copy-nt-link`): Copies canonical exploration permalinks directly to the clipboard with button-label feedback.
    - **Copy results** (`#copy-nt-results`): Formats a clean, structured mathematical plain-text report of the complete analysis featuring Unicode superscripts and compact divisor formatting.
  - **Curated Exploration Presets**: Instant analysis buttons for *360* (composite), *97* (prime), *28* (perfect), *30* (sphenic), *12* (twin-sandwich composite), and *1* (unit).
- Added **Elliptic Curve Point Addition** tool (`#ecadd-form`) in the Crypto & Number Theory section:
  - Interactive point addition $P_1 + P_2$ on named Weierstrass curves (`toy193`, `toy97`) with point at infinity $\mathcal{O}$ handling and coordinate validation.
- Added **Continued Fractions** tool (`#cf-form`) in the Crypto & Number Theory section:
  - Computes continued fraction expansions $[a_0; a_1, \dots]$ and rational convergents $p_k / q_k$ for rational inputs $num / den$.

#### Fixed
- **Mathematical Symbol & Typography Integrity**:
  - Removed `text-transform: uppercase` from `.nt-card-title`, `.lab-eyebrow`, and `.lab-kicker` in `assets/lab-api.css`, preventing Greek letters ($\phi, \pi, \mu, \tau, \sigma, \rho$) from being capitalized and resolving the Pollard's $\rho$ algorithm label collision ("POLLARD'S P ALGORITHM").
  - Corrected classification badge terminology from "Square-full" to "Not square-free (divisible by $p^2$)".
- Updated `projects.html`, `now.html`, and `README.md`.

---

### [v0.16.0] — 2026-11-03

**Shanks's Square Forms Factorization (SQUFOF) Suite, crypto-lab v0.14.0 & foxmath v0.20.0.**

#### Added
- Added **Shanks's Square Forms Factorization (SQUFOF)** across the stack:
  - **`crypto-lab` v0.14.0** (expanded registry to 70 endpoints):
    - `GET, POST /crypto-api/v1/math/squfof`: unconditionally deterministic $O(n^{1/4})$ integer factorization operating in the infrastructure of binary quadratic forms of discriminant $D = k n$. Uses 16 square-free multipliers, Cycle 1 continued fraction reductions with even-step square form detection $Q_i = r^2$, and Cycle 2 square root form descent to ambiguous forms $P_0 = P_1$ extracting non-trivial factors $\gcd(n, P_1)$.
    - Returns factor $p$, cofactor $q$, success status, multiplier $k$, Cycle 1 steps, Cycle 2 steps, square form $Q$, square root $r$, descriptive message, and execution latency in $\mu\text{s}$.
    - Expanded deterministic problem generator (`/v1/math/challenge`) with topic `"squfof"` (now 17 topics).
    - All 63 unit and HTTP integration tests passing with 0 Clippy warnings.
  - **`foxmath` v0.20.0**:
    - Pure Python implementation `squfof_factor(n, max_steps)` matching `crypto-lab` binary quadratic form infrastructure reductions.
    - CLI subcommand `foxmath squfof` and standalone symlink `foxmath-squfof`.
    - Challenge topic `"squfof"` and all 379 unit/CLI tests passing.
  - **The Lab** (`/lab.html`):
    - Interactive **Shanks's SQUFOF factoring tool** (`#crypto-squfof-form`) with reduction step controls, cycle breakdown telemetry, and one-click presets (*84923*, *1042387*, *1393429*, *2211749*, *1074200609*).
    - Added `"squfof"` option to the Challenge generator dropdown.
- Updated `projects.html`, `API.md`, `API.html`, `now.html`, and `README.md`.

---

### [v0.15.0] — 2026-11-01

**Quadratic Sieve (QS) Integer Factorization Suite, crypto-lab v0.13.0 & foxmath v0.19.0.**

#### Added
- Added **Quadratic Sieve (QS) Integer Factorization** across the stack:
  - **`crypto-lab` v0.13.0** (expanded registry to 68 endpoints):
    - `GET, POST /crypto-api/v1/math/qs`: sub-exponential integer factorization using polynomial sieving over array interval $[-M, M]$ with $Q(x) = (x + \lfloor\sqrt{n}\rfloor)^2 - n$ and factor base $F = \{-1, 2\} \cup \{p \le B \mid (n/p) = 1\}$. Employs Tonelli-Shanks modular square roots to initialize sieve offsets, logarithmic subtraction for smooth candidate selection, and null-space linear algebra over $\mathbb{F}_2$ via Gaussian elimination to yield congruent squares $X^2 \equiv Y^2 \pmod n$ and non-trivial factors $\gcd(|X - Y|, n)$.
    - Returns factor $p$, cofactor $q$, smoothness bound $B$, sieve radius $M$, factor base size, relations needed, relations found, square values $X, Y$, congruence expression string, candidates checked count, and execution latency in $\mu\text{s}$.
    - Expanded deterministic problem generator (`/v1/math/challenge`) with topic `"qs"` (now 16 topics).
    - All 60 unit and HTTP integration tests passing with 0 Clippy warnings.
  - **`foxmath` v0.19.0**:
    - Pure Python implementation `qs_factor(n, b, m)` matching `crypto-lab` polynomial logarithmic sieving and $\mathbb{F}_2$ Gaussian elimination.
    - CLI subcommand `foxmath qs` and standalone symlink `foxmath-qs`.
    - Challenge topic `"qs"` and all 367 unit/CLI tests passing.
  - **The Lab** (`/lab.html`):
    - Interactive **Quadratic Sieve factoring tool** (`#crypto-qs-form`) with sieve radius control, congruence output, factor base telemetry, and one-click presets (*84923*, *1042387*, *1393429*, *1074200609*).
    - Added `"qs"` option to the Challenge generator dropdown.
- Updated `projects.html`, `API.md`, `API.html`, `now.html`, and `README.md`.

---

### [v0.14.0] — 2026-10-31

**Dixon's Random Squares Integer Factorization Suite, crypto-lab v0.12.0 & foxmath v0.18.0.**

#### Added
- Added **Dixon's Random Squares Integer Factorization** across the stack:
  - **`crypto-lab` v0.12.0** (expanded registry to 66 endpoints):
    - `GET, POST /crypto-api/v1/math/dixon`: sub-exponential integer factorization using quadratic residues over a prime factor base $F = \{-1, 2\} \cup \{p \le B \mid \left(\frac{n}{p}\right) = 1\}$. Identifies $B$-smooth centered residues $r \equiv x^2 \pmod n$ and computes linear dependencies via Gaussian elimination over $\mathbb{F}_2$ to construct congruent squares $X^2 \equiv Y^2 \pmod n$ and extract non-trivial factors $\gcd(|X - Y|, n)$.
    - Returns factor $p$, cofactor $q$, factor base bound $B$, factor base size, relations needed, relations found, square values $X, Y$, congruence expression string, step count, and execution latency.
    - Expanded deterministic problem generator (`/v1/math/challenge`) with topic `"dixon"` (now 15 topics).
    - All 57 unit and HTTP integration tests passing with 0 Clippy warnings.
  - **`foxmath` v0.18.0**:
    - Pure Python implementation `dixon_factor(n, b, max_steps)` matching `crypto-lab` factor base filtering and $\mathbb{F}_2$ Gaussian elimination.
    - CLI subcommand `foxmath dixon` and standalone symlink `foxmath-dixon`.
    - Challenge topic `"dixon"` and all 356 unit/CLI tests passing.
  - **The Lab** (`/lab.html`):
    - Interactive **Dixon's random squares factoring tool** (`#crypto-dixon-form`) with congruence output, factor base telemetry, and one-click presets (*84923 (B=30)*, *1042387 (B=50)*, *1393429 (B=50)*, *4333703 (B=60)*).
    - Added `"dixon"` option to the Challenge generator dropdown.
- Updated `projects.html`, `API.md`, `API.html`, `now.html`, and `README.md`.

---

### [v0.13.0] — 2026-10-31

**Lenstra's ECM Elliptic Curve Factorization Suite, crypto-lab v0.11.0 & foxmath v0.17.0.**

#### Added
- Added **Lenstra's Elliptic Curve Factorization (ECM)** across the stack:
  - **`crypto-lab` v0.11.0** (expanded registry to 64 endpoints):
    - `GET, POST /crypto-api/v1/math/ecm`: two-stage Lenstra ECM integer factorization with pseudo-random Weierstrass curves $y^2 \equiv x^3 + ax + b \pmod n$ generated via deterministic SplitMix64 PRNG. Traps non-trivial factors at affine group slope divisions with $\gcd(\text{denominator}, n) > 1$. Stage 1 prime-power point multiplication ($B_1$) and Stage 2 prime difference steps ($B_2$).
    - Returns factor $p$, cofactor $q$, curve index, curves tested count, stage, curve parameters $a, b$, step count, and execution latency.
    - Expanded deterministic problem generator (`/v1/math/challenge`) with topic `"ecm"` (now 14 topics).
    - All 54 unit and HTTP integration tests passing with 0 Clippy warnings.
  - **`foxmath` v0.17.0**:
    - Pure Python implementation `lenstra_ecm(n, b1, b2, max_curves, seed)` matching `crypto-lab` PRNG determinism and two-stage logic.
    - CLI subcommand `foxmath ecm` and standalone symlink `foxmath-ecm`.
    - Challenge topic `"ecm"` and all 345 unit/CLI tests passing.
  - **The Lab** (`/lab.html`):
    - Interactive **Lenstra ECM factoring tool** (`#crypto-ecm-form`) with real-time telemetry, curve parameter readout, stage detection, and one-click presets (*1393429 (Stage 1)*, *1042387 (Stage 2)*, *Fermat F4 cofactor*, *32-bit RSA modulus*).
    - Added `"ecm"` option to the Challenge generator dropdown.
- Updated `projects.html`, `API.md`, `API.html`, `now.html`, and `README.md`.

---

### [v0.12.0] — 2026-10-30

**Two-Stage Pollard's $p-1$ Integer Factorization Suite, crypto-lab v0.10.0 & foxmath v0.16.0.**

#### Added
- Added **Two-Stage Pollard's $p-1$ Integer Factorization** across the stack:
  - **`crypto-lab` v0.10.0** (expanded registry to 62 endpoints):
    - `GET, POST /crypto-api/v1/math/pm1`: two-stage Pollard $p-1$ factoring with Stage 1 prime-power exponentiation, automatic prime backtracking on complete congruence ($\gcd = n$), and Stage 2 prime difference table for smooth factor search with bounds $B_1$ and $B_2$.
    - Returns factor $p$, cofactor $q$, smoothness verification of $p-1$ with prime factor breakdown and formatted expression, step count, and execution latency.
    - Expanded deterministic problem generator (`/v1/math/challenge`) with topic `"pm1"`.
    - All 51 unit and HTTP integration tests passing with 0 Clippy warnings.
  - **`foxmath` v0.16.0**:
    - Pure Python algorithm `pollard_pm1(n, b1, b2, a)` with Stage 1 prime powers and Stage 2 baby-step prime gaps.
    - CLI subcommand `foxmath pm1` and standalone symlink `foxmath-pm1`.
    - Challenge topic `"pm1"` and all 336 unit/CLI tests passing.
  - **The Lab** (`/lab.html`):
    - Interactive **Pollard's $p-1$ factoring tool** (`#crypto-pm1-form`) with real-time telemetry, stage detection, smoothness verification, and one-click presets (*7-smooth*, *Stage 2*, *Fermat F4 cofactor*, *30-bit modulus*).
    - Added `"pm1"` option to the Challenge generator dropdown.
- Updated `projects.html`, `API.md`, `API.html`, `now.html`, and `README.md`.

---

### [v0.11.1] — 2026-10-26

**Mersenne Primes & Euclid–Euler Essay, Lucas–Lehmer Recurrence Trace Visualizer & Lab Benchmark Presets.**

#### Added
- Published new mathematics essay [**Mersenne Primes, Lucas–Lehmer & Euclid–Euler Perfect Numbers**](/writing/mersenne-primes/) covering Euclid's Elements (IX.36), Euler's converse, Lucas's 1876 manual verification of $M_{127}$, and division-free Mersenne reduction.
- Added **Lucas–Lehmer Recurrence Trace Visualizer** in `lab.html`: renders step-by-step modular residues ($s_0 \dots s_{p-2}$) with smart truncation and visual primality badges.
- Added **Sequence Enumeration Mode** & **Historical Benchmark Presets** ($M_7$, $M_{11}$, $M_{31}$, $M_{61}$, $M_{127}$, $M_{521}$) for one-click exploration in The Lab.
- Updated `now.html` and `writing.html` catalogues.

---

### [v0.11.0] — 2026-10-25

**Mersenne primes & Lucas–Lehmer test suite, Euclid–Euler perfect numbers, Chamber of Primes Report & crypto-lab v0.9.0.**

#### Added
- Published **The Chamber of Primes Report** ([`/CHAMBER_OF_PRIMES.html`](/CHAMBER_OF_PRIMES.html) & [`/CHAMBER_OF_PRIMES.md`](/CHAMBER_OF_PRIMES.md)): comprehensive architecture report and technical specification covering Fermat factorization, ancient Egyptian hieroglyphic mathematics, Legendre residue sieve theory, and dual-mode WebSocket streaming. Added site-links navigation header across all 14 pages and responsive horizontal scrolling wrappers for mobile layouts.
- Upgraded `crypto-lab` to `v0.9.0` (expanded registry to 60 endpoints):
  - `GET, POST /crypto-api/v1/math/mersenne`: deterministic Lucas–Lehmer primality test for Mersenne numbers M<sub>p</sub> = 2<sup>p</sup> − 1 (2 ≤ p ≤ 5000), decimal digit count, bit length, and Euclid–Euler even perfect number computation via pure Rust arbitrary-precision bit arithmetic. Supports `?limit=...` to enumerate Mersenne prime exponents.
  - `GET, POST /crypto-api/v1/math/perfect`: test whether integer $n$ is a perfect number ($\sigma(n) = 2n$) or generate the even perfect number 2<sup>p−1</sup>(2<sup>p</sup> − 1) for prime exponent $p$.
  - Expanded deterministic problem generator (`/v1/math/challenge`) with topics `"mersenne"` and `"perfect"`.
  - All 48 unit and integration tests passing with 0 Clippy warnings.
- Added interactive exploration tools to **The Lab** (`/lab.html`):
  - **Mersenne primes & Lucas–Lehmer test calculator**: tests prime exponents up to $p = 5000$, displaying exact decimal values and Euclid–Euler even perfect numbers.
  - **Perfect numbers calculator**: evaluates divisor sum $\sigma(n) = 2n$ and generates even perfect numbers.
  - Added `"mersenne"` and `"perfect"` options to the Challenge generator dropdown.
- Updated `API.md` and `API.html` with complete endpoint specifications, curl examples, and JSON response models.

---

### [v0.10.0] — 2026-10-23

**The Chamber of Primes (Fermat's Difference of Squares Visualizer), WebSockets & crypto-lab v0.8.0.**

#### Added
- Launched **The Chamber of Primes** (`/chamber.html`): an ancient Egyptian-themed interactive visualizer for Fermat's Difference of Squares factorization:

  $$n = x^2 - y^2 = (x - y)(x + y)$$

  - **Geometric HTML5 Canvas**: Visualizes the outer $x \times x$ stone block and the carved $y \times y$ void, demonstrating how the gnomon rearranges into rectangle $(x - y) \times (x + y)$.
  - **Egyptian Hieroglyphic Numerals**: Real-time base-10 additive numeral converter generating authentic Unicode hieroglyphic cartouches (`𓁨 𓆐 𓂭 𓆼 𓍢 𓎆 𓏺`).
  - **Sieve of Ma'at**: 20 small prime runes ($3 \dots 73$) displaying Legendre symbol quadratic residue filtering ($(r/p) = -1$) that rejects non-squares in $O(1)$ table lookups.
  - **Pharaoh Presets**: Tutankhamun ($n = 5959$), Cleopatra ($n = 8051$), Ramses II ($n = 10969629527$ factoring a 34-bit RSA modulus in step 1), and Nefertiti ($n = 1000000007$).
  - **Dual-mode streaming**: Bidirectional WebSocket connection with automatic REST simulation fallback.
- Upgraded `crypto-lab` to `v0.8.0`:
  - `GET /crypto-api/v1/math/fermat` & `POST /crypto-api/v1/math/fermat`: difference of squares factorization endpoint with configurable iteration bounds and step tracing.
  - `GET /crypto-api/v1/math/chamber/ws`: real-time WebSocket streaming endpoint for interactive playback (play, pause, step, speed slider, stop).
  - Ported `LEGENDRE_TABLES` and exact integer square root algorithms from `diffsquare`.
  - Upgraded endpoint registry to 56 endpoints.
- Updated `API.md`, `API.html`, `lab.html`, `projects.html`, `index.html`, and `writing.html` with chamber navigation links and documentation.

---

### [v0.9.9] — 2026-10-22

**Textbook cryptosystems suite (RSA & Diffie–Hellman), 14 new endpoints & crypto-lab v0.7.0.**

#### Added
- Upgraded `crypto-lab` to `v0.7.0`, adding pure Rust textbook cryptosystems matching `foxmath v0.14.0`:
  - `GET /crypto-api/v1/math/rsa/keygen` & `POST /crypto-api/v1/math/rsa/keygen`: generates textbook RSA keypairs $(p, q, n, e, d, \phi, \lambda, d_p, d_q, q_{\text{inv}})$ with configurable modulus bit length ($8 \le \text{bits} \le 62$, default 32).
  - `GET /crypto-api/v1/math/rsa/encrypt` & `POST /crypto-api/v1/math/rsa/encrypt`: textbook RSA encryption ($c \equiv m^e \pmod n$) with message validation ($0 \le m < n$).
  - `GET /crypto-api/v1/math/rsa/decrypt` & `POST /crypto-api/v1/math/rsa/decrypt`: textbook RSA decryption ($m \equiv c^d \pmod n$) with optional Chinese Remainder Theorem (CRT) acceleration when prime factors $p$ and $q$ are provided.
  - `GET /crypto-api/v1/math/rsa/crack` & `POST /crypto-api/v1/math/rsa/crack`: Pollard $\rho$ modulus factoring attack, recovering private exponent $d$ and decrypting ciphertext $c$ if supplied.
  - `GET /crypto-api/v1/math/dh/keygen` & `POST /crypto-api/v1/math/dh/keygen`: Diffie–Hellman keypair generation ($A \equiv g^a \pmod p$).
  - `GET /crypto-api/v1/math/dh/derive` & `POST /crypto-api/v1/math/dh/derive`: Diffie–Hellman shared secret derivation ($S \equiv B^a \pmod p$).
  - `GET /crypto-api/v1/math/dh/crack` & `POST /crypto-api/v1/math/dh/crack`: Baby-step Giant-step discrete logarithm solver to recover private key $a$.
  - Added `"rsa"` and `"dh"` topics to the seeded challenge generator (`/crypto-api/v1/math/challenge`) and interactive challenge mode on `lab.html`.
  - Added interactive playground cards for **Textbook RSA cryptosystem** (`#crypto-rsa-form`) and **Diffie–Hellman protocol** (`#crypto-dh-form`) to `lab.html` with real-time telemetry, operation switching, and cURL copy buttons.
- Updated `API.md` and `API.html` with contract documentation, examples, and updated endpoint catalogue (53 total endpoints).
- All 39 `crypto-lab` unit and HTTP integration tests passing with 0 compiler or Clippy warnings.

---

### [v0.9.8] — 2026-10-15

**Jacobi symbol, Solovay–Strassen primality test & crypto-lab v0.6.0.**

#### Added
- Upgraded `crypto-lab` to `v0.6.0`, introducing quadratic reciprocity and probabilistic primality primitives:
  - `GET /crypto-api/v1/math/jacobi` & `POST /crypto-api/v1/math/jacobi`: evaluates the Jacobi symbol $(a/n)$ for odd positive integers $n$ in $O(\log n)$ Euclidean steps using quadratic reciprocity without integer factorization.
  - `GET /crypto-api/v1/math/solovay` & `POST /crypto-api/v1/math/solovay`: Solovay–Strassen randomized primality test verifying Euler's criterion $a^{(n-1)/2} \equiv (a/n) \pmod n$ across $k$ rounds with error probability bounded by $2^{-k}$.
  - Added `"jacobi"` topic to seeded challenge generator (`/crypto-api/v1/math/challenge`) and interactive challenge mode on `lab.html`.
  - Added interactive cards for **Jacobi symbol** (`#crypto-jacobi-form`) and **Solovay–Strassen test** (`#crypto-solovay-form`) to `lab.html` with real-time telemetry and cURL buttons.
- Updated `API.md` and `API.html` with contract documentation, examples, and updated endpoint catalogue (39 total endpoints).
- All 35 `crypto-lab` unit and HTTP integration tests passing with 0 compiler or Clippy warnings.

---

### [v0.9.7] — 2026-10-14

**Unified arithmetic suite (/v1/math/arith), telemetry race condition fix & crypto-lab v0.5.1.**

#### Added
- Upgraded `crypto-lab` to `v0.5.1`, introducing a unified arithmetic suite endpoint:
  - `GET /crypto-api/v1/math/arith` & `POST /crypto-api/v1/math/arith`: efficiently factorizes $n$ once via Pollard's $\rho$ / trial division, deriving Möbius $\mu(n)$, divisor sum $\sigma_k(n)$, and divisor count $\tau(n)$ in $O(1)$ from the shared factorization.
  - Preserved standalone `/v1/math/mobius`, `/v1/math/sigma`, and `/v1/math/tau` routes for backward-compatible and granular queries.
- Updated `API.md` and `API.html` with contract documentation, examples, and updated endpoint catalogue (35 total endpoints).
- All 33 `crypto-lab` unit and HTTP integration tests passing.

#### Fixed
- Fixed a frontend telemetry race condition on `lab.html` in `#crypto-arith-form`:
  - Previously, `runCryptoArith` fired three concurrent asynchronous requests (`mobius`, `sigma`, `tau`) into `Promise.all` targeting the same DOM result element. As requests resolved non-deterministically, subsequent responses clobbered the telemetry container, displaying inaccurate latency and partial cURL commands.
  - Migrated `runCryptoArith` to the single `/crypto-api/v1/math/arith` endpoint, providing an atomic request with a single, accurate telemetry badge, true total latency, and a complete cURL command.

---

### [v0.9.6] — 2026-10-14

**Discrete logarithm (BSGS), classical arithmetic functions & crypto-lab v0.5.0.**

#### Added
- Upgraded `crypto-lab` to `v0.5.0`, adding pure Rust discrete logarithm and classical arithmetic functions:
  - `GET /crypto-api/v1/math/dlog` & `POST /crypto-api/v1/math/dlog`: Baby-step Giant-step discrete log solver ($g^x \equiv h \pmod p$) in $O(\sqrt{\mathrm{ord}_p(g)})$ time and space.
  - `GET /crypto-api/v1/math/mobius` & `POST /crypto-api/v1/math/mobius`: Möbius function $\mu(n)$.
  - `GET /crypto-api/v1/math/sigma` & `POST /crypto-api/v1/math/sigma`: Sum of divisors function $\sigma_k(n)$ (defaults to $k=1$).
  - `GET /crypto-api/v1/math/tau` & `POST /crypto-api/v1/math/tau`: Divisor count function $\tau(n)$.
  - Added `"dlog"` topic to seeded challenge generator (`/crypto-api/v1/math/challenge`) and interactive challenge mode on `lab.html`.
  - Added interactive cards for **Discrete Logarithm** and **Classical Arithmetic Functions** to `lab.html`.
- Updated FoxMath description and highlights in `projects.html` for `v0.12.0` parity.
- Documented new math routes and curl examples in `API.md` and `API.html`.
- All 33 `crypto-lab` unit and HTTP integration tests passing.

---

### [v0.9.5] — 2026-10-14

**Euler's totient, Carmichael function, multiplicative order & crypto-lab v0.4.0.**

#### Added
- Upgraded `crypto-lab` to `v0.4.0`, introducing pure Rust modular order and totient primitives:
  - `GET /crypto-api/v1/math/totient` & `POST /crypto-api/v1/math/totient`: Euler's totient $\phi(n)$, Carmichael's $\lambda(n)$, and cyclic group detection.
  - `GET /crypto-api/v1/math/order` & `POST /crypto-api/v1/math/order`: multiplicative order $\mathrm{ord}_m(a)$ via prime-factor stripping over $\lambda(m)$ and primitive root verification.
  - Added `"totient"` topic to seeded challenge generator (`/crypto-api/v1/math/challenge`) and interactive challenge mode on `lab.html`.
  - Added dedicated Pollard's $\rho$ integer factorization card to `lab.html`.
- Updated FoxMath project highlights in `projects.html`.
- Documented `/crypto-api/v1/math/totient` and `/crypto-api/v1/math/order` contracts and curl examples in `API.md` and `API.html`.
- All 30 `crypto-lab` unit and HTTP integration tests passing.

---

### [v0.9.4] — 2026-10-13

**Integer factorization via Pollard's rho & crypto-lab v0.3.0.**

#### Added
- Upgraded `crypto-lab` to `v0.3.0`, introducing pure Rust prime factorization:
  - `GET /crypto-api/v1/math/factor` & `POST /crypto-api/v1/math/factor`: trial division + Pollard's $\rho$ (Brent's variant) with deterministic Miller-Rabin primality verification.
  - Added `"factor"` topic to seeded challenge generator (`/crypto-api/v1/math/challenge`).
- Added Factorization topic to the interactive challenge generator in `lab.html`.
- Documented `/crypto-api/v1/math/factor` contract and curl examples in `API.md` and `API.html`.
- All 28 `crypto-lab` unit and HTTP integration tests passing.

---

### [v0.9.3] — 2026-10-13

**FoxMath number theory and elliptic curve cryptography in the Lab.**

#### Added
- Added interactive FoxMath cryptography exploration tools to the live Lab:
  - Modular square roots via Tonelli-Shanks algorithm ($\sqrt{a} \pmod p$)
  - Legendre symbol evaluation using Euler's criterion ($a/p$)
  - Weierstrass elliptic curve scalar multiplication ($k \cdot G$ on `toy193` and `toy97`)
  - Chinese Remainder Theorem multi-congruence solver ($x \equiv r_i \pmod{m_i}$)
  - Seeded practice challenge problem generator with interactive answer reveal
- Documented `crypto-lab` v0.2.0 API contract and public routing in `API.md`.
- Added GitHub Actions continuous integration workflow to `crypto-lab`.
- Added `FoxMath` and updated `crypto-lab` project cards in `projects.html`.

#### Compatibility & Deployment
- FoxMath exploration endpoints below `/crypto-api/v1/math/*` are public and require no authentication.
- Existing SHA-2 hashing, HMAC generation, and constant-time verification endpoints remain secured by Nginx HTTP Basic Authentication.
- All 25 unit and HTTP integration tests passing.

---

### [v0.9.2] — 2026-10-10

**Positive-divisor enumeration for the arithmetic Lab.**

#### Added
- Added `GET /v1/math/divisors/{n}` for sorted positive divisors.
- Added an interactive Lab tool for listing divisors and verifying the
  divisor-count and divisor-sum functions.

#### Safety
- The endpoint uses the bounded factorisation core and accepts
  `n ≤ 1,000,000`.

---

### [v0.9.1] — 2026-10-10

**Divisor-count and divisor-sum arithmetic functions.**

#### Added
- Added `GET /v1/math/divisor-count/{n}` for τ(n).
- Added `GET /v1/math/divisor-sum/{n}` for σ(n).
- Added interactive Lab tools, telemetry, and cURL support for both endpoints.

#### Safety
- Both endpoints use the bounded factorisation core and accept `n ≤ 1,000,000`.

---

### [v0.9.0] — 2026-10-09

**Bounded factorisation and multiplicative number-theory APIs.**

#### Added
- Added prime factorisation: GET /v1/math/factor/{n}
- Added Euler's totient function: GET /v1/math/totient/{n}
- Added the Möbius function: GET /v1/math/mobius/{n}
- Added shared factorisation utilities for the new number-theory endpoints.
- Added unit and API tests covering edge cases, multiplicative functions, and over-limit requests.
- Updated the public metadata endpoint to advertise the new mathematical routes.

#### Safety
- Factorisation, totient, and Möbius requests are limited to `n ≤ 1,000,000`.
- The endpoints use bounded trial division for lab demonstrations and are not intended to be a general factoring service.
- Existing localhost-only binding, HTTPS, Basic Authentication, snapshot protection, and School Database authorization boundaries remain unchanged.

#### Compatibility
- Existing Catalan, Fibonacci, GCD, prime, snapshot, metadata, School Database, and importer functionality remain unchanged.
- The new endpoints are public, read-only GET routes and use the existing mathematical response conventions.

#### Validation
- cargo fmt passes.
- cargo test passes with 75 tests.
- Verified:
  - factor(360) → 2³ · 3² · 5
  - φ(36) → 12
  - μ(30) → -1
  - μ(36) → 0
- Verified rejection of values above the configured factorisation limit.

#### Status
- ✅ Prime factorisation
- ✅ Euler's totient function φ(n)
- ✅ Möbius function μ(n)
- ✅ Bounded trial-division safety limit
- ✅ API metadata and documentation updated

---

### [v0.8.0] — 2026-10-07

**Prime-number module, prime-counting support, and expanded mathematical APIs.**

#### Added
- Added a dedicated prime-number module.
- Added primality testing: GET /v1/math/is-prime/{n}
- Added next-prime computation: GET /v1/math/next-prime/{n}
- Added previous-prime computation: GET /v1/math/previous-prime/{n}
- Added prime-gap computation: GET /v1/math/prime-gap/{n}
- Added prime-counting function support: GET /v1/math/prime-pi/{n}
- Added GET /v1/math/pi/{n} as a convenience alias for the prime-counting function π(n).
- Added module-level tests covering:
  - primality testing
  - next-prime computation
  - previous-prime computation
  - prime-gap computation
  - prime-counting
- Added API tests covering all prime-number endpoints.

#### Performance
- Implemented π(n) using a sieve-based prime-counting algorithm.
- Added bounded limits for public prime-counting requests to ensure predictable memory usage on low-resource deployments.

#### Security
- Added validation limits for prime-counting requests.
- Existing localhost-only binding remains unchanged.
- Existing HTTPS, Basic Authentication, snapshot protection, and School Database authorization boundaries remain unchanged.

#### Compatibility
- Existing Catalan, Fibonacci, GCD, metadata, snapshot, School Database, and importer functionality remain unchanged.
- Added /v1/math/pi/{n} as an alias while preserving the explicit /v1/math/prime-pi/{n} route.
- Existing deployment architecture remains unchanged.

#### Validation
- cargo fmt passes.
- cargo test passes.
- Debug test suite: 65/65 tests passed.
- Verified:
  - is-prime(97) → true
  - next-prime(100) → 101
  - π(1000) → 168
  - prime-gap(1000) → previous=997, next=1009, gap=12
- Verified rejection of prime-counting requests exceeding the configured sieve limit.

#### Status
- ✅ Prime-number module
- ✅ Prime-counting function π(n)
- ✅ Primality testing
- ✅ Next-prime computation
- ✅ Prime-gap computation
- ✅ Expanded mathematical API coverage
- 🔒 Existing School Database scope preserved

---

## [v0.7.1] — 2026-10-02

**School Database student-view toggle for privacy-filtered and admin detail modes.**

### Added

- Added a portal control to switch between privacy-filtered student details and full admin details when authorized.
- Preserved the existing safe-detail fallback for users without admin access.

### Security

- Full student details remain behind Nginx Basic Authentication and the `LAB_API_ADMIN_USERS` allowlist.
- The toggle does not grant privileges; backend authorization remains authoritative.

---

## [v0.7.0] — 2026-09-28

**Admin-only full student details with authenticated-user authorization.**

### Added

- Added a `student_detail_full(table, student_id)` database method for retrieving complete student records.
- Added schema-driven full student-detail retrieval using the table's dynamically discovered columns.
- Added an admin-only student-detail endpoint:

  ```http
  GET /school/api/admin/tables/{table}/students/{student_code}
  ```

- Added application-level admin authorization using the authenticated Nginx user.
- Added configurable administrator allowlisting through `LAB_API_ADMIN_USERS`.
- Added support for returning sensitive student fields through the explicitly protected admin endpoint.
- Added tests covering full student-detail retrieval, `Roll No`-based lookup, missing students, admin access, non-admin access, and missing authentication headers.
- Updated the School Database frontend to try the admin full-detail endpoint first and fall back to the privacy-filtered endpoint for non-admin users.
- Added explicit frontend access-state indicators for full admin records and privacy-filtered records.

### Security

- The existing privacy-filtered student-detail endpoint remains unchanged.
- Full student details are available only through the dedicated admin endpoint.
- Requests without an authenticated user are rejected with HTTP 403.
- Requests from users not included in `LAB_API_ADMIN_USERS` are rejected with HTTP 403.
- The portal does not determine admin privileges itself; a `403` from the admin endpoint is treated as the authorization boundary and triggers the safe fallback.
- Nginx injects `X-Authenticated-User` from the authenticated Basic Auth username for the protected `/school/` location.
- The public `/school/api/health` endpoint remains outside the authenticated-user header boundary.
- The lab API continues to bind to localhost, keeping the authenticated Nginx proxy as the external access boundary.

### Configuration

- Administrator usernames are configured through:

  ```text
  LAB_API_ADMIN_USERS=abhrankan,teacher1,principal
  ```

- The existing Nginx HTTPS and Basic Authentication deployment remains in use.

### Compatibility

- The existing privacy-aware student-detail endpoint remains available:

  ```http
  GET /school/api/tables/{table}/students/{student_id}
  ```

- Existing School Database table discovery, schema discovery, pagination, search, and health endpoints remain available.
- Existing read-only database behavior remains unchanged for normal School Database access.
- No additional database server, container stack, or external service is required.

### Status

- ✅ Admin-only full student-detail endpoint
- ✅ Configurable admin allowlist
- ✅ Authenticated-user propagation from Nginx
- ✅ 403 enforcement for unauthenticated/non-admin users
- ✅ Existing privacy-filtered endpoint preserved
- 🔒 Sensitive fields remain restricted to the admin endpoint
- 🔒 School Database runtime remains read-only

---

## [v0.6.0] — 2026-09-13

**Schema-driven student details with dynamic primary-key discovery and privacy-aware responses.**

### Added

- Added schema-driven student identification for student-detail lookups.
- Added dynamic discovery of a table's single-column primary key.
- Added support for student tables using `Roll No` as the primary key instead of requiring `Student Code`.
- Added schema-driven student-detail column selection.
- Added privacy-aware student-detail responses that include ordinary student information while excluding highly sensitive fields.
- Added support for ordinary detail fields such as `Father Name` and `Mother Name`.
- Updated the School Database portal to use the discovered primary key instead of assuming `Student Code`.
- Added tests for primary-key discovery, missing primary keys, alternate primary keys, and student-detail lookup using `Roll No`.
- Added API coverage for the updated student-detail privacy boundary.

### Security

- Student identifiers are discovered from SQLite primary-key metadata rather than being hard-coded.
- Student-detail queries safely quote dynamically discovered identifiers and use parameterized values.
- Missing and composite primary keys are rejected for student-detail lookup.
- Unsafe student identifier columns are rejected.
- Student-detail responses exclude highly sensitive fields, including:

  - `Guardian Number`
  - `Student Contact Number`
  - `Guardian Contact Number`
  - `Bank IFS Code`
  - `Bank A/C number`
  - `Aadhaar Y/N`

- The normal School Database list and pagination API retains its more restrictive safe-column policy.
- Existing read-only SQLite access, bounded search, SQL identifier validation, and parameterized queries remain unchanged.
- Existing Nginx HTTPS and Basic Authentication boundaries remain unchanged.

### Compatibility

- Existing School Database table and schema discovery endpoints remain available.
- Existing pagination and search behavior remains unchanged.
- Existing student-detail URL structure remains available:

  ```http
  GET /school/api/tables/{table}/students/{student_id}
  ```

- Student-detail lookup is no longer tied specifically to a `Student Code` column.
- Existing health, mathematical, metadata, snapshot, and importer functionality remains unchanged.
- The existing localhost/systemd/Nginx deployment shape remains unchanged.
- No additional application runtime, database server, container, or external service is required.

### Validation

- `cargo fmt` passes.
- Debug test suite: **44/44 tests passed**.
- Database-focused test suite: **29/29 tests passed**.
- Verified primary-key discovery for both `Student Code` and `Roll No`.
- Verified rejection of missing and composite primary keys.
- Verified student-detail responses exclude highly sensitive fields.
- Verified ordinary student information, including `Father Name` and `Mother Name`, is available through the detail endpoint.
- Verified the updated School Database API tests pass.

### Status

- ✅ Schema-driven student identification
- ✅ Dynamic primary-key discovery
- ✅ `Roll No`-based student-detail support
- ✅ Privacy-aware student-detail responses
- ✅ Sensitive-field exclusion
- ✅ Schema-driven School Database portal behavior
- ✅ Expanded database and API test coverage
- 🔒 School Database runtime remains read-only

---

## [v0.5.1] — 2026-09-12

**School Database importer with validation and rollback-safe activation.**

### Added

- Added a one-shot School Database importer:
  - `lab-api import <candidate.db>`
- Added SQLite integrity validation before activation.
- Added schema validation for imported School Database files.
- Added safe activation of validated database files.
- Added Unix atomic-rename activation.
- Added rollback-safe activation behavior for Windows.
- Failed imports leave the currently active database unchanged.
- Added importer tests covering validation and activation behavior.

### Security and Reliability

- Imported databases are validated before becoming active.
- SQLite integrity checks prevent corrupted databases from being activated.
- Schema validation ensures compatibility with the School Database API.
- Database replacement is performed only after successful validation.
- The running API continues using the existing database if import validation fails.
- The importer does not start the HTTP server.

### Configuration

- The importer uses the configured `SCHOOL_DB_PATH`.
- Production School Database location:

  ```text
  /var/lib/lab-api/School.db
  ```

- The API continues to bind to:

  ```text
  127.0.0.1:8088
  ```

- Public access remains behind the existing Nginx HTTPS and Basic Authentication boundary.

### Compatibility

- Existing core API endpoints remain unchanged.
- Existing School Database API routes remain available.
- Existing deployment architecture remains unchanged.
- No additional database server, queue, container stack, or external service is required.

### Validation

- All 39 tests passed.
- `cargo clippy -- -D warnings` completed successfully.
- The importer was tested against a real School Database file.
- Production deployment and database activation were verified.

### Status

- ✅ Validated School Database importer
- ✅ SQLite integrity and schema validation
- ✅ Safe database activation
- ✅ Rollback-safe replacement behavior
- ✅ One-shot import CLI
- ✅ Existing API compatibility maintained
- 🔒 Runtime remains read-only

---

## [v0.5.0] — 2026-09-08

**Improved School Database browsing with pagination, search, and student details.**

### Added

- Added real pagination totals through the `total` field.
- Added debounced School Database search.
- Added clickable student rows in the School frontend.
- Added a student-detail route.
- Added safe student-detail responses.
- Added deterministic ordering for School Database results.
- Added tests for pagination, search, ordering, and student-detail behavior.

### Security

- Student details are returned through controlled, read-only API responses.
- Search remains bounded and uses literal substring matching.
- Database access continues to use safe column handling and parameterized SQL.
- Existing Nginx HTTPS and Basic Authentication protections remain unchanged.

### Compatibility

- Existing API endpoints remain unchanged.
- Existing table discovery and schema routes remain available.
- Existing deployment architecture remains unchanged.
- No additional runtime service or database infrastructure is required.

### Validation

- Pagination totals were verified.
- Deterministic ordering was verified.
- Pagination results were checked for consistency and non-overlap.
- School Database API and frontend behavior were tested.

### Status

- ✅ Improved School Database pagination
- ✅ Debounced search
- ✅ Clickable student rows
- ✅ Student-detail route
- ✅ Safe student-detail responses
- ✅ Deterministic result ordering
- 🔒 School Database runtime remains read-only

---

## [v0.4.0] — 2026-09-08

**Initial read-only School Database API backed by SQLite.**

### Added

- Added a read-only School Database API backed by SQLite.
- Added dynamic table discovery:

  ```http
  GET /school/api/tables
  ```

- Added dynamic schema discovery:

  ```http
  GET /school/api/tables/{table}/schema
  ```

- Added paginated table access:

  ```http
  GET /school/api/tables/{table}
  ```

- Added bounded literal substring search.
- Added School Database health endpoint:

  ```http
  GET /school/api/health
  ```

- Added the School Database web portal:

  ```text
  /school/
  ```

- Added comprehensive database-layer tests covering:
  - Table and column validation
  - Pagination
  - Search
  - Schema discovery
  - Table discovery
  - Deterministic ordering
  - Sensitive-column filtering

### Security

- School Database access is strictly read-only.
- SQLite is opened using read-only flags.
- Only approved columns are exposed.
- Table and column identifiers are validated and safely quoted.
- SQL queries use parameterized values.
- `LIKE` patterns are escaped safely.
- Pagination and search inputs are bounded.
- Public access remains protected by Nginx HTTPS and Basic Authentication.
- The database is stored outside the repository and is not directly exposed.

### Configuration

- Database path is configured through:

  ```text
  SCHOOL_DB_PATH
  ```

- Production database path:

  ```text
  /var/lib/lab-api/School.db
  ```

- The API binds to:

  ```text
  127.0.0.1:8088
  ```

- Nginx remains the public HTTPS and authentication boundary.

### Compatibility

- Existing API endpoints remain unchanged.
- The Catalan compatibility alias remains available.
- Existing deployment architecture remains unchanged.
- No additional runtime, database server, container, or external service is required.

### Validation

- `cargo fmt` completed successfully.
- Debug test suite passed: 22/22.
- Release test suite passed: 22/22.
- Debug and release builds completed successfully.

### Status

- ✅ Read-only School Database API
- ✅ Dynamic table and schema discovery
- ✅ Pagination and bounded search
- ✅ School Database web portal
- ✅ Database-layer test coverage
- ✅ Nginx HTTPS and Basic Authentication integration
- 🔒 School Database scope frozen
- 🔒 Runtime remains read-only

---

## [v0.3.0] — 2026-09-08

**Math endpoints and protected API snapshot functionality.**

### Added

- Added Catalan number endpoint.
- Added Fibonacci number endpoint.
- Added greatest-common-divisor endpoint.
- Added tests for the new mathematical endpoints.
- Added a Catalan compatibility alias.
- Added public API information at:

  ```http
  GET /v1/info
  ```

- Added protected API snapshot endpoint:

  ```http
  GET /v1/snapshot
  ```

### Compatibility

- Existing API routes remain available.
- Existing deployment and authentication architecture remains unchanged.
- The service remains lightweight and self-hosted.

### Status

- ✅ Catalan numbers
- ✅ Fibonacci numbers
- ✅ Greatest common divisor
- ✅ Public API information
- ✅ Protected API snapshot
- 🔒 Read-only API scope maintained

---

## [v0.2.0] — 2026-08-30

### Added

- Added public service metadata endpoint:

  ```http
  GET /api/v1/info
  ```

- Added an API information panel to the Lab frontend.

### Backend

- Reports service name, API version, package version, route list, build profile, and environment label.
- Keeps the existing authentication model unchanged.
- Only `/api/v1/snapshot` remains protected.
- No new infrastructure or separate service was added.

---

## [v1.0.0] — 2026-08-29

**Stable production release: site navigation, consistent styling, and complete API documentation.**

### Added

#### Site-wide Navigation Consistency

- Unified navigation across all pages:
  - Home
  - Projects
  - Writing
  - Now
  - Lab
- Lab navigation link points to `/lab.html`.
- Added the proper `.active` state on the current page.
- Added navigation to the `lab.html` header.

#### Lab API Page Improvements

- Added a header with navigation and subtitle.
- Added a centered layout matching the main content width.
- Added a footer with copyright information.
- Added a favicon for site branding.
- Integrated the main site stylesheet.

#### API Documentation

Added complete `API.md` documentation covering:

- Health, Catalan, and snapshot endpoints
- Request and response examples
- `curl` commands
- HTTP status codes
- Error handling
- Authentication behavior
- Security model
- Nginx routing
- systemd deployment
- Rate-limiting recommendations
- Catalan number `u128` limitations
- Monitoring and integration guidance

### Fixed

- Standardized the footer format across all pages.
- Fixed Lab page layout centering.
- Fixed the CSS cascade for Lab API overrides.
- Fixed body-width constraints on the Lab page.

### Updated Pages

- `index.html` — Renamed navigation label from “Lab API” to “Lab”.
- `projects.html` — Added Lab to navigation.
- `writing.html` — Added Lab to navigation and updated the footer.
- `now.html` — Added Lab to navigation.
- `lab.html` — Complete overhaul with header, navigation, footer, favicon, and styling.
- `writing/calculating-pi/index.html` — Updated footer and added Lab navigation.
- `writing/golden-ratio/index.html` — Updated footer and added Lab navigation.
- `writing/history-of-cryptography/index.html` — Updated footer and added Lab navigation.
- `writing/pythagorean-triples/index.html` — Updated footer and added Lab navigation.
- `README.md` — Added the Lab API section with a link to `API.md`.
- `API.md` — Added production-quality API reference documentation.

### Status

- ✅ Frontend navigation is consistent.
- ✅ Site styling and layouts are consistent.
- ✅ Lab page includes header, navigation, footer, favicon, and centered layout.
- ✅ API is documented and production-ready.
- ✅ Nginx routing, systemd, HTTPS, and authentication were verified.
- 🔒 No further v1.0.0 feature additions planned.

**This release marked the completion of the site redesign and API documentation.**

---

## [v0.1.0] — 2026-08-29

**Initial release of `crypto-lab`, a small self-hosted Rust cryptography API.**

### Added

- SHA-256 hashing endpoint.
- SHA-512 hashing endpoint.
- HMAC-SHA256 generation.
- HMAC-SHA512 generation.
- Constant-time HMAC verification.
- Public health endpoint.
- Public service information endpoint.
- JSON-based HTTP API built with Axum and Tokio.
- Input and request-body size limits.
- Production-oriented systemd service configuration.
- Nginx reverse-proxy deployment under `/crypto-api/`.

### API

- `GET /health`
- `GET /v1/info`
- `POST /v1/hash`
- `POST /v1/hmac`
- `POST /v1/hmac/verify`

### Security

- HMAC verification uses constant-time comparison.
- Cryptographic operations are protected by Nginx Basic Authentication.
- The service binds only to `127.0.0.1:8089`.
- Request bodies are limited to 64 KiB.
- Individual textual inputs are limited to 32 KiB.
- No private-key storage, wallet functionality, payment processing, or credential-management features are included.

### Infrastructure

- Runs as a dedicated systemd service.
- Exposed through the existing Nginx HTTPS endpoint.
- Reuses the existing authentication configuration.
- Requires no database, queue, container stack, or additional monitoring infrastructure.

### Status

- ✅ SHA-256 and SHA-512 hashing
- ✅ HMAC generation and verification
- ✅ Constant-time verification
- ✅ Public service metadata
- ✅ Request-size limits
- ✅ systemd deployment
- ✅ Nginx HTTPS integration
- 🔒 v0.1.0 scope frozen

**`crypto-lab` is intentionally minimal and focused on cryptographic hashing and HMAC experimentation.**
