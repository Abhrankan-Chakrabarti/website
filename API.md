# API contracts: lab-api and crypto-lab

This document describes the current production-facing contracts for `lab-api` and `crypto-lab` as deployed today.

The service is intentionally small and intentionally narrow:

- the Rust application listens only on `127.0.0.1:8088`
- Nginx is the public entry point over HTTPS
- the backend is not directly exposed to the Internet
- the core `/api/*` service provides health, application metadata, read-only mathematical calculations, and an authenticated system snapshot; it does not use a database
- the separate `/school/*` surface contains a public static UI and a read-only SQLite API configured by `SCHOOL_DB_PATH`
- the public School UI and exact `/school/api/health` route are not authenticated; the remaining `/school/api/` routes are protected by Nginx HTTP Basic Authentication
- `crypto-lab` under `/crypto-api/*` is a separate Rust/Axum process for cryptographic demonstrations, number-theory tooling, and the persistent FactorDB learning platform; it does not store production secrets or replace a KMS

## Service architecture

```text
Internet
   ↓
HTTPS
   ↓
Nginx
  ├── /api/* and /school/* → 127.0.0.1:8088 → lab-api → systemd
  └── /crypto-api/*        → 127.0.0.1:8089 → crypto-lab → systemd
```

## Public URL vs local backend URL

### Public URL

```text
https://abhrankan.duckdns.org/api/health
https://abhrankan.duckdns.org/api/v1/info
https://abhrankan.duckdns.org/api/v1/math/catalan/10
https://abhrankan.duckdns.org/api/v1/math/fibonacci/10
https://abhrankan.duckdns.org/api/v1/math/gcd/84/30
https://abhrankan.duckdns.org/api/v1/math/is-prime/97
https://abhrankan.duckdns.org/api/v1/math/next-prime/100
https://abhrankan.duckdns.org/api/v1/math/previous-prime/100
https://abhrankan.duckdns.org/api/v1/math/prime-gap/1000
https://abhrankan.duckdns.org/api/v1/math/prime-pi/1000
https://abhrankan.duckdns.org/api/v1/math/pi/1000
https://abhrankan.duckdns.org/api/v1/math/factor/360
https://abhrankan.duckdns.org/api/v1/math/totient/36
https://abhrankan.duckdns.org/api/v1/math/mobius/30
https://abhrankan.duckdns.org/api/v1/math/divisor-count/360
https://abhrankan.duckdns.org/api/v1/math/divisor-sum/360
https://abhrankan.duckdns.org/api/v1/math/divisors/360
https://abhrankan.duckdns.org/api/v1/snapshot
https://abhrankan.duckdns.org/school/
https://abhrankan.duckdns.org/school/api/health
https://abhrankan.duckdns.org/school/api/tables
https://abhrankan.duckdns.org/school/api/tables/II_A/students/1001
https://abhrankan.duckdns.org/school/api/admin/tables/II_A/students/1001
https://abhrankan.duckdns.org/school/api/admin/audit
```

These are consumed through Nginx, which terminates TLS and forwards traffic to the backend.

### Local backend URL

```text
http://127.0.0.1:8088/health
http://127.0.0.1:8088/v1/info
http://127.0.0.1:8088/v1/math/catalan/10
http://127.0.0.1:8088/v1/math/fibonacci/10
http://127.0.0.1:8088/v1/math/gcd/84/30
http://127.0.0.1:8088/v1/math/is-prime/97
http://127.0.0.1:8088/v1/math/next-prime/100
http://127.0.0.1:8088/v1/math/previous-prime/100
http://127.0.0.1:8088/v1/math/prime-gap/1000
http://127.0.0.1:8088/v1/math/prime-pi/1000
http://127.0.0.1:8088/v1/math/pi/1000
http://127.0.0.1:8088/v1/math/factor/360
http://127.0.0.1:8088/v1/math/totient/36
http://127.0.0.1:8088/v1/math/mobius/30
http://127.0.0.1:8088/v1/math/divisor-count/360
http://127.0.0.1:8088/v1/math/divisor-sum/360
http://127.0.0.1:8088/v1/math/divisors/360
http://127.0.0.1:8088/v1/snapshot
http://127.0.0.1:8088/school/
http://127.0.0.1:8088/school/api/health
http://127.0.0.1:8088/school/api/tables
http://127.0.0.1:8088/school/api/tables/II_A/students/1001
http://127.0.0.1:8088/school/api/admin/tables/II_A/students/1001
http://127.0.0.1:8088/school/api/admin/audit
```

The backend itself is only accessible from the local machine. It should not be exposed directly on a public interface or a public port.

## Endpoint summary

The routes in this table are **backend** paths. Public clients prefix core routes with `/api`. School routes already include their `/school` prefix.

| Method | Endpoint | Auth (public edge) | Purpose |
| --- | --- | --- | --- |
| GET | `/health` | None | Service health |
| GET | `/v1/info` | None | Non-sensitive application metadata and endpoint discovery |
| GET | `/v1/math/catalan/:n` | None | Catalan number, `0 ≤ n ≤ 34` |
| GET | `/v1/math/fibonacci/:n` | None | Fibonacci number, `0 ≤ n ≤ 186` |
| GET | `/v1/math/gcd/:a/:b` | None | Greatest common divisor of two `u64` values |
| GET | `/v1/math/is-prime/:n` | None | Primality test, `0 ≤ n ≤ 1,000,000` |
| GET | `/v1/math/next-prime/:n` | None | Next prime greater than `n`, `0 ≤ n ≤ 1,000,000` |
| GET | `/v1/math/previous-prime/:n` | None | Previous prime less than `n`, `2 < n ≤ 1,000,000` |
| GET | `/v1/math/prime-gap/:n` | None | Surrounding prime gap, `2 < n ≤ 1,000,000` |
| GET | `/v1/math/prime-pi/:n` | None | Prime-counting function π(n), `0 ≤ n ≤ 1,000,000` |
| GET | `/v1/math/pi/:n` | None | Prime-counting function π(n), compatibility alias |
| GET | `/v1/math/factor/:n` | None | Prime factorisation, `0 ≤ n ≤ 1,000,000` |
| GET | `/v1/math/totient/:n` | None | Euler's totient φ(n), `0 ≤ n ≤ 1,000,000` |
| GET | `/v1/math/mobius/:n` | None | Möbius function μ(n), `0 ≤ n ≤ 1,000,000` |
| GET | `/v1/math/divisor-count/:n` | None | Divisor-count function τ(n), `0 ≤ n ≤ 1,000,000` |
| GET | `/v1/math/divisor-sum/:n` | None | Divisor-sum function σ(n), `0 ≤ n ≤ 1,000,000` |
| GET | `/v1/math/divisors/:n` | None | Sorted positive divisors of `n`, `0 ≤ n ≤ 1,000,000` |
| GET | `/v1/catalan/:n` | None | Deprecated Catalan compatibility alias; use `/v1/math/catalan/:n`, `0 ≤ n ≤ 34` |
| GET | `/v1/snapshot` | Nginx Basic Auth | Host/system snapshot |
| GET | `/school/` | None | Public School portal UI and static assets |
| GET | `/school/api/health` | None | School API health |
| GET | `/school/api/tables` | Nginx Basic Auth | Available School tables |
| GET | `/school/api/tables/{table}` | Nginx Basic Auth | Paginated, searchable safe student rows |
| GET | `/school/api/tables/{table}/schema` | Nginx Basic Auth | Discovered table schema |
| GET | `/school/api/tables/{table}/students/{student_id}` | Nginx Basic Auth | Privacy-filtered student detail |
| GET | `/school/api/admin/tables/{table}/students/{student_id}` | Nginx Basic Auth + admin allowlist | Full student detail and audit event |
| GET | `/school/api/admin/audit` | Nginx Basic Auth + admin allowlist | Paginated admin student-detail audit events |

`{table}` is a discovered class table name (for example `II_A`, `LPP`). `{student_id}` is the table’s primary-key value (for example `Student Code` or `Roll No`), not a nested path segment named `students`.

## School API

The core `/api/*` service does not use a database. The separate School API under `/school/` reads SQLite from `SCHOOL_DB_PATH` and is read-only during normal runtime. The `/school/` UI is served from the backend's `static/school` directory.

In production, the public `/school/` location serves the UI and static assets without authentication. The exact `/school/api/health` location is also public for health checks. Nginx Basic Authentication applies to `/school/api/` for table, schema, student, admin, and audit requests. The Rust process itself does not enforce Basic Authentication; it assumes that Nginx provides this edge protection. Admin detail and audit add an application allowlist on top of that.

The Nginx exact health location takes precedence over the broader protected `/school/api/` prefix:

```nginx
location = /school/api/health {
    proxy_pass http://127.0.0.1:8088;
}

location /school/api/ {
    auth_basic "School Database";
    auth_basic_user_file /etc/nginx/school.htpasswd;
    proxy_pass http://127.0.0.1:8088;
    proxy_set_header X-Authenticated-User $remote_user;
}

location /school/ {
    proxy_pass http://127.0.0.1:8088;
}
```

The `/school/api/` proxy preserves the `/school/api/...` path when forwarding to Axum. The `/school/` location is for the portal UI and static assets, not for bypassing API authorization.

### Table listing and schema

```http
GET /school/api/tables
GET /school/api/tables/{table}?limit=25&offset=0&search=Abhrankan
GET /school/api/tables/{table}/schema
```

All three routes require Nginx Basic Authentication. The table route returns
safe/display columns only and supports optional `limit`, `offset`, and `search`
query parameters. The default page size is 25 and the backend caps page sizes
at 100. Schema discovery returns the table's columns and primary-key metadata.

### Safe student detail

```http
GET /school/api/tables/{table}/students/{student_id}
```

Example:

```http
GET /school/api/tables/II_A/students/1001
```

This endpoint excludes explicitly sensitive contact, financial, and identity fields.

### Admin full student detail

```http
GET /school/api/admin/tables/{table}/students/{student_id}
```

Example:

```http
GET /school/api/admin/tables/II_A/students/1001
```

The admin endpoint returns every column discovered from the selected table schema. It requires both:

1. Nginx Basic Authentication for the protected `/school/api/` location.
2. The authenticated username in the backend `X-Authenticated-User` header and in `LAB_API_ADMIN_USERS`.

Configure the backend with a comma-separated allowlist, for example:

```text
LAB_API_ADMIN_USERS=abhrankan,teacher1,principal
```

Missing authentication at Nginx yields **401 Unauthorized**.  
Authenticated but non-admin (or missing `X-Authenticated-User`) yields **403 Forbidden**:

```json
{
  "error": "admin access required"
}
```

The backend listens only on `127.0.0.1:8088`, so the authenticated identity header is intended to be supplied by the local Nginx reverse proxy rather than by an Internet client. Nginx should set it inside the authenticated `/school/api/` location:

```nginx
location /school/api/ {
    auth_basic "School Database";
    auth_basic_user_file /etc/nginx/school.htpasswd;

    proxy_pass http://127.0.0.1:8088;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Authenticated-User $remote_user;
}
```

Do not expose the backend directly on a public interface. The public health route does not provide table or student data.

### Admin audit

```http
GET /school/api/admin/audit?limit=50&offset=0
```

This route requires both School API Basic Authentication and an authenticated
username listed in `LAB_API_ADMIN_USERS`. It returns recent admin student-detail
access events. `limit` defaults to 50 and is capped at 100; `offset` defaults
to 0. Admin student-detail responses are returned only after the corresponding
audit event is recorded.

## HTTP status codes

| Status | Meaning |
| --- | --- |
| 200 OK | Successful request |
| 400 Bad Request | Invalid mathematical input, including values above the documented prime limits |
| 401 Unauthorized | Missing or invalid HTTP Basic credentials at Nginx for protected School/API routes or the snapshot |
| 403 Forbidden | Authenticated School user is not on the admin allowlist (admin detail only) |
| 404 Not Found | Route not defined, or unknown table/student |
| 500 Internal Server Error | Unexpected backend failure |

The most important contract checks are:

- `GET /health` succeeds with `200`
- `GET /v1/info` succeeds with `200` and returns non-sensitive metadata
- `GET /v1/math/catalan/:n` succeeds with `200` when `0 ≤ n ≤ 34`
- `GET /v1/math/fibonacci/:n` succeeds with `200` when `0 ≤ n ≤ 186`
- `GET /v1/math/gcd/:a/:b` succeeds with `200` for valid `u64` path values
- `GET /v1/math/is-prime/:n` succeeds with `200` when `0 ≤ n ≤ 1,000,000`
- `GET /v1/math/next-prime/:n` succeeds with `200` when `0 ≤ n ≤ 1,000,000`
- `GET /v1/math/previous-prime/:n` succeeds with `200` when `2 < n ≤ 1,000,000`
- `GET /v1/math/prime-gap/:n` succeeds with `200` when `2 < n ≤ 1,000,000`
- `GET /v1/math/prime-pi/:n` and `/v1/math/pi/:n` succeed with `200` when `0 ≤ n ≤ 1,000,000`
- `GET /v1/math/factor/:n` succeeds with `200` when `0 ≤ n ≤ 1,000,000`
- `GET /v1/math/totient/:n` succeeds with `200` when `0 ≤ n ≤ 1,000,000`
- `GET /v1/math/mobius/:n` succeeds with `200` when `0 ≤ n ≤ 1,000,000`
- `GET /v1/math/divisor-count/:n`, `/v1/math/divisor-sum/:n`, and `/v1/math/divisors/:n` succeed with `200` when `0 ≤ n ≤ 1,000,000`
- The factorisation, totient, and Möbius routes return `400` when `n > 1,000,000`
- `GET /v1/catalan/:n` remains available as a deprecated compatibility alias; new clients should use `/v1/math/catalan/:n`
- `GET /v1/catalan/:n` fails with `400` when `n > 34`
- `GET /v1/math/fibonacci/:n` fails with `400` when `n > 186`
- `GET /v1/snapshot` fails with `401` without valid Basic Auth
- `GET /school/` succeeds without Basic Auth and serves the public portal
- `GET /school/api/health` succeeds without Basic Auth
- `GET /school/api/tables`, table, schema, student, admin, and audit routes fail with `401` without valid Basic Auth at the public edge
- `GET /school/api/admin/...` fails with `403` for non-admin users

## Math endpoints

The math endpoints are public, read-only GET routes. They use `u128` arithmetic where applicable and return numeric values as strings to preserve the exact result in JSON clients.

### Catalan

```http
GET /v1/math/catalan/:n
```

Supports `0 ≤ n ≤ 34`. The existing `GET /v1/catalan/:n` route is retained as a deprecated compatibility alias with the same response and limit.

### Fibonacci

```http
GET /v1/math/fibonacci/:n
```

Supports `0 ≤ n ≤ 186`. `F(186)` is the largest Fibonacci value representable by the implementation’s `u128` boundary; `n = 187` returns `400 Bad Request`.

Example response:

```json
{
  "n": 10,
  "value": "55"
}
```

### Greatest common divisor

```http
GET /v1/math/gcd/:a/:b
```

Computes the GCD of two `u64` path values using the Euclidean algorithm. Zero is valid, including `gcd(0, 0) = 0`.

```bash
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/gcd/84/30'
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/fibonacci/10'
```

```json
{
  "a": 84,
  "b": 30,
  "gcd": 6
}
```

### Prime-number endpoints

```http
GET /v1/math/is-prime/:n
GET /v1/math/next-prime/:n
GET /v1/math/previous-prime/:n
GET /v1/math/prime-gap/:n
GET /v1/math/prime-pi/:n
GET /v1/math/pi/:n
```

These public, read-only endpoints support values up to `1,000,000`. The
`/v1/math/pi/:n` route is a compatibility alias for `/v1/math/prime-pi/:n`.
Prime-counting uses a bounded sieve so requests above the limit return
`400 Bad Request` rather than allocating unbounded memory. Prime searches and
prime gaps use the same upper bound.

Examples:

```bash
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/is-prime/97'
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/next-prime/100'
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/previous-prime/100'
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/prime-gap/1000'
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/prime-pi/1000'
```

```json
{
  "n": 97,
  "prime": true
}
```

`next-prime` and prime-counting return `{ "n": ..., "value": "..." }`.
`previous-prime` returns the greatest prime strictly less than `n` using the
same response shape. It returns `400 Bad Request` for `n ≤ 2`.
`prime-gap` returns the previous prime, next prime, and gap:

```json
{
  "n": 1000,
  "previous_prime": 997,
  "next_prime": 1009,
  "gap": 12
}
```

### Factorisation and multiplicative functions

```http
GET /v1/math/factor/:n
GET /v1/math/totient/:n
GET /v1/math/mobius/:n
GET /v1/math/divisor-count/:n
GET /v1/math/divisor-sum/:n
GET /v1/math/divisors/:n
```

These public, read-only endpoints support values from `0` through `1,000,000`.
They use bounded trial division and are intended for demonstrations, not as a
general-purpose factoring service. Values above the limit return `400 Bad
Request`.

Prime factors are returned in ascending order. The value `1` has no prime
factors, so factorisation returns an empty list for `n = 1`.

Factorisation example:

```bash
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/factor/360'
```

```json
{
  "n": 360,
  "factors": [
    { "prime": 2, "power": 3 },
    { "prime": 3, "power": 2 },
    { "prime": 5, "power": 1 }
  ]
}
```

Totient and Möbius examples:

```bash
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/totient/36'
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/mobius/30'
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/divisor-count/360'
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/divisor-sum/360'
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/divisors/12'
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/mobius/36'
```

```json
{ "n": 36, "value": "12" }
{ "n": 30, "value": -1 }
{ "n": 36, "value": 0 }
```

The endpoint semantics are:

- `φ(0) = 0` and `φ(1) = 1`
- `μ(0) = 0` and `μ(1) = 1`
- `μ(n) = 0` when a prime square divides `n`
- otherwise, `μ(n)` is `1` or `-1` according to the parity of its distinct prime factors

The divisor functions use the same factorisation:

- `τ(360) = 24` counts the positive divisors of 360
- `σ(360) = 1170` sums the positive divisors of 360

```http
GET /v1/math/divisor-count/:n
GET /v1/math/divisor-sum/:n
```

Both routes support `0 ≤ n ≤ 1,000,000` and return the standard string-valued
mathematical response. For `n = 0`, both return `0`; for `n = 360`, they
return `24` and `1170`, respectively.

The divisors route returns all positive divisors in ascending order:

```http
GET /v1/math/divisors/:n
```

For `n = 12`:

```json
{
  "n": 12,
  "divisors": [1, 2, 3, 4, 6, 12]
}
```

For `n = 0`, `divisors` is an empty array. The list verifies
`τ(n) = divisors.length` and `σ(n) = sum(divisors)`.

## Application information endpoint

### Route

```http
GET /v1/info
```

This public endpoint describes the running application and its public route surface. It does not require authentication and must not expose hostnames, filesystem paths, credentials, secret environment variables, or system snapshot data. The `environment` field is only a non-secret deployment label.

### Request examples

```bash
curl -sS 'https://abhrankan.duckdns.org/api/v1/info'
curl -sS 'http://127.0.0.1:8088/v1/info'
```

### Response

```json
{
  "service": "lab-api",
  "api_version": "v1",
  "app_version": "0.9.2",
  "endpoints": [
    "GET /health",
    "GET /v1/info",
    "GET /v1/math/catalan/:n",
    "GET /v1/math/fibonacci/:n",
    "GET /v1/math/gcd/:a/:b",
    "GET /v1/math/is-prime/:n",
    "GET /v1/math/next-prime/:n",
    "GET /v1/math/previous-prime/:n",
    "GET /v1/math/prime-pi/:n",
    "GET /v1/math/pi/:n",
    "GET /v1/math/prime-gap/:n",
    "GET /v1/math/factor/:n",
    "GET /v1/math/totient/:n",
    "GET /v1/math/mobius/:n",
    "GET /v1/math/divisor-count/:n",
    "GET /v1/math/divisor-sum/:n",
    "GET /v1/math/divisors/:n",
    "GET /v1/catalan/:n",
    "GET /v1/snapshot",
    "GET /school/",
    "GET /school/api/health",
    "GET /school/api/tables",
    "GET /school/api/tables/:table",
    "GET /school/api/tables/:table/schema",
    "GET /school/api/tables/:table/students/:student_code",
    "GET /school/api/admin/tables/:table/students/:student_code",
    "GET /school/api/admin/audit"
  ],
  "build_profile": "release",
  "environment": "production"
}
```

### Status

- `200 OK` — Metadata returned
- `500 Internal Server Error` — Unexpected backend failure

`app_version` is taken from the package version at build time. `build_profile` identifies whether the binary was compiled with debug assertions. `environment` is an optional `LAB_API_ENV` deployment label, defaults to `unknown`, and must remain free of secrets.

## Health endpoint

### Request

```bash
curl -sS https://abhrankan.duckdns.org/api/health
```

### Response

```json
{
  "ok": true,
  "service": "lab-api"
}
```

### Local backend example

```bash
curl -sS http://127.0.0.1:8088/health
```

### Status

- `200 OK`
- No authentication required

This endpoint is intended to remain publicly readable for simple service checks and monitoring.

## Catalan number endpoint

### Route

```http
GET /v1/math/catalan/:n
```

### Request examples

```bash
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/catalan/0'
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/catalan/10'
curl -sS 'https://abhrankan.duckdns.org/api/v1/math/catalan/34'
```

### Success response

```json
{
  "n": 10,
  "value": "16796"
}
```

### Maximum supported value

The implementation computes Catalan numbers in `u128` and therefore intentionally limits input to:

```text
0 ≤ n ≤ 34
```

This is a deliberate product choice, not a general-purpose arbitrary-precision implementation.

The calculation uses the standard recurrence:

```text
C(0) = 1
C(n) = C(n-1) * 2 * (2n - 1) / (n + 1)
```

### Out-of-range error

```bash
curl -sS -i 'https://abhrankan.duckdns.org/api/v1/math/catalan/35'
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": "n must be <= 34 for this demo (u128 limit)"
}
```

### Status

- `200 OK` when `0 ≤ n ≤ 34`
- `400 Bad Request` when `n > 34`
- no authentication required

## Snapshot endpoint

### Route

```http
GET /v1/snapshot
```

This endpoint provides a minimal system summary from the host running `lab-api`.

### Example response

```json
{
  "hostname": "ip-172-31-77-184.ec2.internal",
  "uptime": "up 2 days, 2 hours, 52 minutes",
  "loadavg": "0.13 0.15 0.13",
  "mem_available_kb": 580200
}
```

### Data collected

- hostname
- system uptime
- 1, 5, and 15 minute load averages
- available memory in KiB

### Request example

```bash
curl -sS -u 'username:password' https://abhrankan.duckdns.org/api/v1/snapshot
```

### Local backend example

```bash
curl -sS -u 'username:password' http://127.0.0.1:8088/v1/snapshot
```

### Authentication behavior

The snapshot endpoint is protected by Nginx HTTP Basic Authentication.

The Rust application itself does not enforce credentials for this route. Authentication is enforced at the public entry point before traffic reaches the backend.

If the client omits credentials or provides invalid credentials, the response is:

```http
HTTP/1.1 401 Unauthorized
```

This is intentional. The endpoint exposes host-level information and is therefore treated as sensitive.

## Authentication model

### Core `/api/*` (public edge)

- `GET /health` — unauthenticated
- `GET /v1/info` — unauthenticated
- `GET /v1/math/catalan/:n` — unauthenticated
- `GET /v1/math/fibonacci/:n` — unauthenticated
- `GET /v1/math/gcd/:a/:b` — unauthenticated
- `GET /v1/math/is-prime/:n` — unauthenticated
- `GET /v1/math/next-prime/:n` — unauthenticated
- `GET /v1/math/previous-prime/:n` — unauthenticated
- `GET /v1/math/prime-gap/:n` — unauthenticated
- `GET /v1/math/prime-pi/:n` — unauthenticated
- `GET /v1/math/pi/:n` — unauthenticated
- `GET /v1/math/factor/:n` — unauthenticated
- `GET /v1/math/totient/:n` — unauthenticated
- `GET /v1/math/mobius/:n` — unauthenticated
- `GET /v1/math/divisor-count/:n` — unauthenticated
- `GET /v1/math/divisor-sum/:n` — unauthenticated
- `GET /v1/math/divisors/:n` — unauthenticated
- `GET /v1/catalan/:n` — unauthenticated
- `GET /v1/snapshot` — Nginx HTTP Basic Auth

### School `/school/*` (public edge)

- `GET /school/` and static assets — unauthenticated
- `GET /school/api/health` — unauthenticated
- `GET /school/api/tables`, table, schema, and privacy-filtered student routes — Nginx HTTP Basic Auth
- `GET /school/api/admin/tables/...` and `GET /school/api/admin/audit` — Nginx HTTP Basic Auth **and** username in `LAB_API_ADMIN_USERS` via `X-Authenticated-User`

### Auth implementation

For `/v1/snapshot`, Nginx enforces HTTP Basic Authentication before proxying; the core Rust handler does not validate those credentials.

For School, Nginx authenticates only the protected `/school/api/` API location and forwards `$remote_user` as `X-Authenticated-User`. The admin detail and audit handlers additionally check that value against `LAB_API_ADMIN_USERS`. The public UI and health route do not receive this authentication gate.

Do not expose port `8088` publicly: without Nginx, School routes would not have the edge Basic Auth gate.

### Example Nginx blocks

```nginx
# Public core API (no auth)
location /api/ {
    proxy_pass http://127.0.0.1:8088/;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}

# Snapshot only
location = /api/v1/snapshot {
    auth_basic "Private API";
    auth_basic_user_file /etc/nginx/status.htpasswd;
    proxy_pass http://127.0.0.1:8088/v1/snapshot;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}

# Public School health
location = /school/api/health {
    proxy_pass http://127.0.0.1:8088;
}

# Protected School API
location /school/api/ {
    auth_basic "School Database";
    auth_basic_user_file /etc/nginx/school.htpasswd;
    proxy_pass http://127.0.0.1:8088;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Authenticated-User $remote_user;
}

# Public School UI and static assets
location /school/ {
    proxy_pass http://127.0.0.1:8088;
}
```

Exact matches for `/api/v1/snapshot` take precedence over the `/api/` prefix. Health, info, math, and the Catalan alias remain public.

## Nginx routing

```text
https://abhrankan.duckdns.org/api/...     →  http://127.0.0.1:8088/...
https://abhrankan.duckdns.org/school/...  →  http://127.0.0.1:8088/school/...
```

Examples:

```text
https://abhrankan.duckdns.org/api/health
  → http://127.0.0.1:8088/health

https://abhrankan.duckdns.org/api/v1/math/catalan/10
  → http://127.0.0.1:8088/v1/math/catalan/10

https://abhrankan.duckdns.org/api/v1/info
  → http://127.0.0.1:8088/v1/info

https://abhrankan.duckdns.org/school/api/tables/II_A/students/1001
  → http://127.0.0.1:8088/school/api/tables/II_A/students/1001
```

## Security model

- only localhost binding: `127.0.0.1:8088`
- no public TCP exposure for the Rust process
- HTTPS termination at Nginx
- Basic Auth for `/api/v1/snapshot`
- public `/school/` UI and `/school/api/health`
- Basic Auth for the protected `/school/api/` routes
- admin allowlist for full School student detail and audit access
- no database for the core `/api/*` service
- School SQLite via `SCHOOL_DB_PATH`, read-only at runtime
- no token system, OAuth, or general session framework

## crypto-lab API

`crypto-lab` is a separate Rust/Axum service on `127.0.0.1:8089`. Nginx
publishes it under `/crypto-api/`, leaves health, info, and math exploration public,
and protects hash/HMAC operations with HTTP Basic Authentication.

Repository: [foxhackerzdevs/crypto-lab](https://github.com/foxhackerzdevs/crypto-lab)

### Purpose and non-goals

**Purpose:** self-hosted service for SHA-2 hashing, HMAC generate/verify,
number-theoretic / elliptic curve cryptography exploration (FoxMath algorithms),
and the FactorDB knowledge graph and learning platform.

**Non-goals (intentionally unsupported):**

- key storage, KMS, or secret management
- password hashing / login / session APIs
- JWT, cookies, or OAuth
- encryption, signatures beyond HMAC tags, or “crypto as a product”
- wallets, mining, payments, or long-term custody of production secrets

**Warning:** do not submit production private keys, passwords, API tokens, or
other long-lived secrets. Examples use throwaway strings only.

### Public and local URLs

```text
https://abhrankan.duckdns.org/crypto-api/health
https://abhrankan.duckdns.org/crypto-api/v1/info
https://abhrankan.duckdns.org/crypto-api/v1/math/legendre
https://abhrankan.duckdns.org/crypto-api/v1/math/jacobi
https://abhrankan.duckdns.org/crypto-api/v1/math/solovay
https://abhrankan.duckdns.org/crypto-api/v1/math/sqrtmod
https://abhrankan.duckdns.org/crypto-api/v1/math/factor
https://abhrankan.duckdns.org/crypto-api/v1/math/totient
https://abhrankan.duckdns.org/crypto-api/v1/math/order
https://abhrankan.duckdns.org/crypto-api/v1/math/dlog
https://abhrankan.duckdns.org/crypto-api/v1/math/mobius
https://abhrankan.duckdns.org/crypto-api/v1/math/sigma
https://abhrankan.duckdns.org/crypto-api/v1/math/tau
https://abhrankan.duckdns.org/crypto-api/v1/math/arith
https://abhrankan.duckdns.org/crypto-api/v1/math/crt
https://abhrankan.duckdns.org/crypto-api/v1/math/cf
https://abhrankan.duckdns.org/crypto-api/v1/math/ecadd
https://abhrankan.duckdns.org/crypto-api/v1/math/ecmul
https://abhrankan.duckdns.org/crypto-api/v1/math/challenge
https://abhrankan.duckdns.org/crypto-api/v1/math/rsa/keygen
https://abhrankan.duckdns.org/crypto-api/v1/math/rsa/encrypt
https://abhrankan.duckdns.org/crypto-api/v1/math/rsa/decrypt
https://abhrankan.duckdns.org/crypto-api/v1/math/rsa/crack
https://abhrankan.duckdns.org/crypto-api/v1/math/dh/keygen
https://abhrankan.duckdns.org/crypto-api/v1/math/dh/derive
https://abhrankan.duckdns.org/crypto-api/v1/math/dh/crack
https://abhrankan.duckdns.org/crypto-api/v1/math/fermat
https://abhrankan.duckdns.org/crypto-api/v1/math/chamber/ws
https://abhrankan.duckdns.org/crypto-api/v1/math/mersenne
https://abhrankan.duckdns.org/crypto-api/v1/math/perfect
https://abhrankan.duckdns.org/crypto-api/v1/math/pm1
https://abhrankan.duckdns.org/crypto-api/v1/math/pp1
https://abhrankan.duckdns.org/crypto-api/v1/math/ecm
https://abhrankan.duckdns.org/crypto-api/v1/math/dixon
https://abhrankan.duckdns.org/crypto-api/v1/math/qs
https://abhrankan.duckdns.org/crypto-api/v1/math/squfof
https://abhrankan.duckdns.org/crypto-api/v1/hash
https://abhrankan.duckdns.org/crypto-api/v1/hmac
https://abhrankan.duckdns.org/crypto-api/v1/hmac/verify

http://127.0.0.1:8089/health
http://127.0.0.1:8089/v1/info
http://127.0.0.1:8089/v1/math/legendre
http://127.0.0.1:8089/v1/math/jacobi
http://127.0.0.1:8089/v1/math/solovay
http://127.0.0.1:8089/v1/math/sqrtmod
http://127.0.0.1:8089/v1/math/factor
http://127.0.0.1:8089/v1/math/totient
http://127.0.0.1:8089/v1/math/order
http://127.0.0.1:8089/v1/math/dlog
http://127.0.0.1:8089/v1/math/mobius
http://127.0.0.1:8089/v1/math/sigma
http://127.0.0.1:8089/v1/math/tau
http://127.0.0.1:8089/v1/math/arith
http://127.0.0.1:8089/v1/math/crt
http://127.0.0.1:8089/v1/math/cf
http://127.0.0.1:8089/v1/math/ecadd
http://127.0.0.1:8089/v1/math/ecmul
http://127.0.0.1:8089/v1/math/challenge
http://127.0.0.1:8089/v1/math/rsa/keygen
http://127.0.0.1:8089/v1/math/rsa/encrypt
http://127.0.0.1:8089/v1/math/rsa/decrypt
http://127.0.0.1:8089/v1/math/rsa/crack
http://127.0.0.1:8089/v1/math/dh/keygen
http://127.0.0.1:8089/v1/math/dh/derive
http://127.0.0.1:8089/v1/math/dh/crack
http://127.0.0.1:8089/v1/math/fermat
http://127.0.0.1:8089/v1/math/chamber/ws
http://127.0.0.1:8089/v1/math/mersenne
http://127.0.0.1:8089/v1/math/perfect
http://127.0.0.1:8089/v1/math/pm1
http://127.0.0.1:8089/v1/math/pp1
http://127.0.0.1:8089/v1/math/ecm
http://127.0.0.1:8089/v1/math/dixon
http://127.0.0.1:8089/v1/math/qs
http://127.0.0.1:8089/v1/math/squfof
http://127.0.0.1:8089/v1/hash
http://127.0.0.1:8089/v1/hmac
http://127.0.0.1:8089/v1/hmac/verify
```

### Authentication and routing

| Route | Auth |
|--------|------|
| `GET /crypto-api/health` | None |
| `GET /crypto-api/v1/info` | None |
| `GET, POST /crypto-api/v1/math/legendre` | None |
| `GET, POST /crypto-api/v1/math/jacobi` | None |
| `GET, POST /crypto-api/v1/math/solovay` | None |
| `GET, POST /crypto-api/v1/math/sqrtmod` | None |
| `GET, POST /crypto-api/v1/math/factor` | None |
| `GET, POST /crypto-api/v1/math/totient` | None |
| `GET, POST /crypto-api/v1/math/order` | None |
| `GET, POST /crypto-api/v1/math/dlog` | None |
| `GET, POST /crypto-api/v1/math/mobius` | None |
| `GET, POST /crypto-api/v1/math/sigma` | None |
| `GET, POST /crypto-api/v1/math/tau` | None |
| `GET, POST /crypto-api/v1/math/arith` | None |
| `GET, POST /crypto-api/v1/math/crt` | None |
| `GET, POST /crypto-api/v1/math/cf` | None |
| `GET, POST /crypto-api/v1/math/ecadd` | None |
| `GET, POST /crypto-api/v1/math/ecmul` | None |
| `GET, POST /crypto-api/v1/math/challenge` | None |
| `GET, POST /crypto-api/v1/math/rsa/keygen` | None |
| `GET, POST /crypto-api/v1/math/rsa/encrypt` | None |
| `GET, POST /crypto-api/v1/math/rsa/decrypt` | None |
| `GET, POST /crypto-api/v1/math/rsa/crack` | None |
| `GET, POST /crypto-api/v1/math/dh/keygen` | None |
| `GET, POST /crypto-api/v1/math/dh/derive` | None |
| `GET, POST /crypto-api/v1/math/dh/crack` | None |
| `GET, POST /crypto-api/v1/math/fermat` | None |
| `GET /crypto-api/v1/math/chamber/ws` | None |
| `GET, POST /crypto-api/v1/math/mersenne` | None |
| `GET, POST /crypto-api/v1/math/perfect` | None |
| `GET, POST /crypto-api/v1/math/pm1` | None |
| `GET, POST /crypto-api/v1/math/pp1` | None |
| `GET, POST /crypto-api/v1/math/ecm` | None |
| `GET, POST /crypto-api/v1/math/dixon` | None |
| `GET, POST /crypto-api/v1/math/qs` | None |
| `GET, POST /crypto-api/v1/math/squfof` | None |
| `POST /crypto-api/v1/hash` | Nginx Basic Auth |
| `POST /crypto-api/v1/hmac` | Nginx Basic Auth |
| `POST /crypto-api/v1/hmac/verify` | Nginx Basic Auth |

Example Nginx (htpasswd path is site-specific):

```nginx
location = /crypto-api/health {
    proxy_pass http://127.0.0.1:8089/health;
}

location = /crypto-api/v1/info {
    proxy_pass http://127.0.0.1:8089/v1/info;
}

# Public math & number theory endpoints (FoxMath)
location /crypto-api/v1/math/ {
    proxy_pass http://127.0.0.1:8089/v1/math/;
}

location /crypto-api/ {
    auth_basic "crypto-lab";
    auth_basic_user_file /etc/nginx/status.htpasswd;
    proxy_pass http://127.0.0.1:8089/;
}
```

Exact health/info and math prefix matches keep those exploration endpoints public. Trailing slash on `/crypto-api/` maps
`/crypto-api/v1/hash` → `/v1/hash` on the backend.

### Concepts (contract-level)

| Operation | Role |
|-----------|------|
| **Hash** | Digest of `data` only. Does not prove who sent the data. |
| **HMAC** | Tag over `data` under a shared `key`. Verifier needs the same key. |
| **Verify** | Recomputes the tag and compares in **constant time**. Wrong but well-formed MAC → `200` + `"valid": false`. Malformed hex → `400`. |
| **Legendre** | Euler's criterion $(a/p)$ over odd prime $p$. Returns $1$, $-1$, or $0$. |
| **Jacobi** | Evaluates the Jacobi symbol $(a/n)$ for odd positive $n$ via quadratic reciprocity in $O(\log n)$ without factoring. |
| **Solovay–Strassen** | Probabilistic primality test verifying Euler's criterion $a^{(n-1)/2} \equiv (a/n) \pmod n$ with error bound $\le 2^{-\text{rounds}}$. |
| **SqrtMod** | Tonelli-Shanks modular square roots modulo odd prime $p$. Returns positive roots. |
| **CRT** | Extended Euclidean GCD solver for simultaneous modular congruences. |
| **CF** | Continued fraction expansions and rational convergents for $num/den$. |
| **EC Add / Mul** | Weierstrass curve group addition and scalar multiplication ($k \cdot P$) over finite field $\mathbb{F}_p$. Built-in presets: `toy97` and `toy193`. |
| **Dlog** | Discrete logarithm ($g^x \equiv h \pmod p$) via Baby-step Giant-step. |
| **Arithmetic** | Foundational multiplicative functions: Möbius $\mu(n)$, divisor sum $\sigma_k(n)$, divisor count $\tau(n)$ via individual routes or unified suite (`/arith`). |
| **Challenge** | Deterministic seeded problem generator for practice and self-study. |
| **RSA Keygen** | Generates $p, q, n, e, d, \phi, \lambda, d_p, d_q, q_{\text{inv}}$ for textbook RSA ($8 \le \text{bits} \le 62$). |
| **RSA Encrypt** | Computes ciphertext $c \equiv m^e \pmod n$. |
| **RSA Decrypt** | Decrypts $m \equiv c^d \pmod n$ with optional Chinese Remainder Theorem (CRT) acceleration. |
| **RSA Crack** | Modulus factoring attack via Pollard $\rho$; recovers $p, q, d$ and decrypts ciphertext. |
| **DH Keygen** | Generates Diffie–Hellman private key $a$ and public key $A \equiv g^a \pmod p$. |
| **DH Derive** | Derives shared secret $S \equiv B^a \pmod p$ from peer's public key $B$. |
| **DH Crack** | Recovers private exponent $a$ via Baby-step Giant-step discrete logarithm solver. |
| **Fermat Factorization** | Fermat's difference of squares factorization ($n = x^2 - y^2$) with Legendre quadratic residue sieve. |
| **Chamber WebSocket** | Real-time WebSocket streaming endpoint for step-by-step visual factorization ("The Chamber of Primes"). |
| **Mersenne Primality** | Deterministic Lucas–Lehmer primality test for Mersenne numbers M<sub>p</sub> = 2<sup>p</sup> − 1 (2 ≤ p ≤ 5000) and Euclid–Euler even perfect numbers. Also enumerates known Mersenne primes via `?limit=...`. |
| **Perfect Numbers** | Euclid–Euler even perfect number verification (σ(n) = 2n) or generation for prime exponent p (2<sup>p−1</sup>(2<sup>p</sup> − 1)). |
| **Pollard's p − 1** | Two-stage Pollard's $p-1$ algorithm ($B_1, B_2$) for composite integers with smooth prime factors. |
| **Williams's p + 1** | Williams's $p+1$ algorithm ($B_1$, starting Lucas parameter $P$, seed count) using an $O(\log k)$ binary Lucas ladder. |
| **Lenstra ECM** | Two-stage Lenstra elliptic curve factorization ($B_1, B_2$) with random Weierstrass curves. |
| **Dixon's Factorization** | Dixon's random squares integer factorization ($B$-smooth quadratic residues with $\mathbb{F}_2$ Gaussian elimination). |
| **Quadratic Sieve (QS)** | Quadratic Sieve integer factorization over polynomial sieve array and $\mathbb{F}_2$ Gaussian elimination. |
| **Shanks's SQUFOF** | Shanks's square forms integer factorization ($O(n^{1/4})$ infrastructure reduction). |
| **FactorDB** | Persistent factorization records, status/history lookup, discovery analytics, collections, topics, timelines, comparisons, missions, paths, knowledge map, recommendations, and research workspaces. |

### FactorDB routes

Public JSON read routes:

```text
GET /crypto-api/v1/factordb/lookup?n=<integer>
GET /crypto-api/v1/factordb/status?n=<integer>
GET /crypto-api/v1/factordb/history?n=<integer>
GET /crypto-api/v1/factordb/stats
GET /crypto-api/v1/factordb/recent
GET /crypto-api/v1/factordb/methods
GET /crypto-api/v1/factordb/completions
GET /crypto-api/v1/factordb/dashboard
GET /crypto-api/v1/factordb/graph
```

FactorDB submission and server-side improvement remain protected by Nginx Basic Auth:

```text
POST /crypto-api/v1/factordb/submit
POST /crypto-api/v1/factordb/improve
```

Public server-rendered FactorDB routes:

```text
/crypto-api/factordb
/crypto-api/factordb/dashboard
/crypto-api/factordb/highlights
/crypto-api/factordb/recent
/crypto-api/factordb/partially-factored
/crypto-api/factordb/completions
/crypto-api/factordb/largest
/crypto-api/factordb/random
/crypto-api/factordb/methods
/crypto-api/factordb/collections
/crypto-api/factordb/collections/:slug
/crypto-api/factordb/workspaces
/crypto-api/factordb/workspaces/:slug
/crypto-api/factordb/workbench/:slug
/crypto-api/factordb/tracks
/crypto-api/factordb/tracks/:slug
/crypto-api/factordb/topics
/crypto-api/factordb/topics/:slug
/crypto-api/factordb/learn
/crypto-api/factordb/learn/advanced
/crypto-api/factordb/timeline
/crypto-api/factordb/compare
/crypto-api/factordb/explore/which-algorithm
/crypto-api/factordb/explore/recommend
/crypto-api/factordb/explore/journey
/crypto-api/factordb/guides
/crypto-api/factordb/guides/:slug
/crypto-api/factordb/missions
/crypto-api/factordb/paths
/crypto-api/factordb/map
/crypto-api/factordb/graph
/crypto-api/factordb/graph/path
/crypto-api/factordb/method/:method
/crypto-api/factordb/history/:n
/crypto-api/factordb/:n
```

#### Research Graph JSON API (`/v1/factordb/graph`)

Returns deterministic JSON representations of the FactorDB Research Graph in catalog, node neighborhood, or shortest-path mode.

- **Method**: `GET /crypto-api/v1/factordb/graph` (unauthenticated, rate-limited under the public FactorDB Nginx block)
- **Query parameters**:
  - `category` (string, optional): filter catalog nodes by category — `workbench`, `topic`, `method`, `record`, `guide`, `mission`, `track`, or `all` (aliases such as plural forms and `workspace`/`workspaces` are accepted).
  - `level` (string, optional, default: `intermediate`): recommendation difficulty (`beginner`, `intermediate`, `advanced`).
  - `node` (string, optional): inspect a single node's neighborhood (e.g., `topic:ecm`, `workbench:gnfs`).
  - `from`, `to` (strings, optional): compute a path between two graph nodes (both are required together, e.g., `from=track:foundations&to=record:RSA-155`).
  - `limit` (integer, optional): edge cap clamped to `[1, 500]`.
- **Status codes**:
  - `200 OK` — graph payload returned for catalog, node, or path mode.
  - `400 Bad Request` — unknown `category`, or only one of `from`/`to` supplied.
  - `404 Not Found` — unknown or empty `node`, `from`, or `to` identifier.

### Application information

```bash
curl -sS https://abhrankan.duckdns.org/crypto-api/v1/info
```

```json
{
  "service": "crypto-lab",
  "api": "v1",
  "version": "0.34.1",
  "endpoints": [
    "GET /health",
    "GET /v1/info",
    "POST /v1/hash",
    "POST /v1/hmac",
    "POST /v1/hmac/verify",
    "GET /v1/math/legendre",
    "POST /v1/math/legendre",
    "GET /v1/math/jacobi",
    "POST /v1/math/jacobi",
    "GET /v1/math/solovay",
    "POST /v1/math/solovay",
    "GET /v1/math/sqrtmod",
    "POST /v1/math/sqrtmod",
    "GET /v1/math/factor",
    "POST /v1/math/factor",
    "GET /v1/math/totient",
    "POST /v1/math/totient",
    "GET /v1/math/order",
    "POST /v1/math/order",
    "GET /v1/math/dlog",
    "POST /v1/math/dlog",
    "GET /v1/math/mobius",
    "POST /v1/math/mobius",
    "GET /v1/math/sigma",
    "POST /v1/math/sigma",
    "GET /v1/math/tau",
    "POST /v1/math/tau",
    "GET /v1/math/arith",
    "POST /v1/math/arith",
    "GET /v1/math/crt",
    "POST /v1/math/crt",
    "GET /v1/math/cf",
    "POST /v1/math/cf",
    "GET /v1/math/ecadd",
    "POST /v1/math/ecadd",
    "GET /v1/math/ecmul",
    "POST /v1/math/ecmul",
    "GET /v1/math/challenge",
    "POST /v1/math/challenge",
    "GET /v1/math/rsa/keygen",
    "POST /v1/math/rsa/keygen",
    "GET /v1/math/rsa/encrypt",
    "POST /v1/math/rsa/encrypt",
    "GET /v1/math/rsa/decrypt",
    "POST /v1/math/rsa/decrypt",
    "GET /v1/math/rsa/crack",
    "POST /v1/math/rsa/crack",
    "GET /v1/math/dh/keygen",
    "POST /v1/math/dh/keygen",
    "GET /v1/math/dh/derive",
    "POST /v1/math/dh/derive",
    "GET /v1/math/dh/crack",
    "POST /v1/math/dh/crack",
    "GET /v1/math/fermat",
    "POST /v1/math/fermat",
    "GET /v1/math/chamber/ws",
    "GET /v1/math/mersenne",
    "POST /v1/math/mersenne",
    "GET /v1/math/perfect",
    "POST /v1/math/perfect",
    "GET /v1/math/pm1",
    "POST /v1/math/pm1",
    "GET /v1/math/pp1",
    "POST /v1/math/pp1",
    "GET /v1/math/ecm",
    "POST /v1/math/ecm",
    "GET /v1/math/dixon",
    "POST /v1/math/dixon",
    "GET /v1/math/qs",
    "POST /v1/math/qs",
    "GET /v1/math/squfof",
    "POST /v1/math/squfof",
    "GET /v1/factordb/lookup",
    "GET /v1/factordb/status",
    "GET /v1/factordb/history",
    "GET /v1/factordb/stats",
    "GET /v1/factordb/recent",
    "GET /v1/factordb/methods",
    "GET /v1/factordb/completions",
    "GET /v1/factordb/dashboard",
    "GET /v1/factordb/graph",
    "GET /factordb",
    "GET /factordb/dashboard",
    "GET /factordb/highlights",
    "GET /factordb/recent",
    "GET /factordb/partially-factored",
    "GET /factordb/completions",
    "GET /factordb/largest",
    "GET /factordb/random",
    "GET /factordb/methods",
    "GET /factordb/collections",
    "GET /factordb/collections/:slug",
    "GET /factordb/workspaces",
    "GET /factordb/workspaces/:slug",
    "GET /factordb/workbench/:slug",
    "GET /factordb/tracks",
    "GET /factordb/tracks/:slug",
    "GET /factordb/topics",
    "GET /factordb/topics/:slug",
    "GET /factordb/learn",
    "GET /factordb/learn/advanced",
    "GET /factordb/timeline",
    "GET /factordb/compare",
    "GET /factordb/explore/which-algorithm",
    "GET /factordb/explore/recommend",
    "GET /factordb/explore/journey",
    "GET /factordb/guides",
    "GET /factordb/guides/:slug",
    "GET /factordb/missions",
    "GET /factordb/paths",
    "GET /factordb/map",
    "GET /factordb/graph",
    "GET /factordb/graph/path",
    "GET /factordb/method/:method",
    "GET /factordb/history/:n",
    "GET /factordb/:n",
    "POST /v1/factordb/submit",
    "POST /v1/factordb/improve"
  ],
  "build_profile": "release",
  "environment": "production"
}
```

`environment` is an optional non-secret deployment label (e.g. `LAB_API_ENV`); default `unknown`.

### Hash

```bash
curl -sS -u 'username:password' \
  -H 'Content-Type: application/json' \
  -d '{"algorithm":"sha256","data":"hello"}' \
  https://abhrankan.duckdns.org/crypto-api/v1/hash
```

```json
{
  "algorithm": "sha256",
  "digest": "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"
}
```

### HMAC generation

```bash
curl -sS -u 'username:password' \
  -H 'Content-Type: application/json' \
  -d '{"algorithm":"sha256","key":"secret","data":"message"}' \
  https://abhrankan.duckdns.org/crypto-api/v1/hmac
```

```json
{
  "algorithm": "sha256",
  "mac": "8b5f48702995c1598c573db1e21866a9b825d4a794d169d7060a03605796360b"
}
```

### HMAC verification

```bash
curl -sS -u 'username:password' \
  -H 'Content-Type: application/json' \
  -d '{"algorithm":"sha256","key":"secret","data":"message","mac":"8b5f48702995c1598c573db1e21866a9b825d4a794d169d7060a03605796360b"}' \
  https://abhrankan.duckdns.org/crypto-api/v1/hmac/verify
```

```json
{
  "algorithm": "sha256",
  "valid": true
}
```

### Number theory and elliptic curves (FoxMath Core)

All math endpoints accept either query parameters (`GET`) or a JSON payload (`POST`). No authentication is required for `/crypto-api/v1/math/*`.

#### Legendre symbol

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/legendre?a=10&p=13"
```

```json
{"a": 10, "p": 13, "value": 1}
```

#### Jacobi symbol

Evaluates the Jacobi symbol $(a/n)$ for odd positive integer $n$ via quadratic reciprocity without factoring:

- **Methods**: `GET /crypto-api/v1/math/jacobi?a={a}&n={n}` or `POST /crypto-api/v1/math/jacobi`
- **Request parameters / payload**:
  - `a` (integer, required): Numerator integer (can be positive, negative, or zero).
  - `n` (integer, required): Modulus integer. Must be a positive odd integer ($n \ge 1$, $n \equiv 1 \pmod 2$).
- **Response**:
  - `a` (integer): Echo of input $a$.
  - `n` (integer): Echo of modulus $n$.
  - `value` (integer): Jacobi symbol $(a/n) \in \{1, -1, 0\}$ ($1$ indicates quadratic residue or pseudo-residue, $-1$ quadratic non-residue, $0$ indicates $\gcd(a, n) > 1$). Note: $(a/1) = 1$ for all $a$.
- **Errors**: `400 Bad Request` if $n < 1$, $n$ is even, or inputs are not valid 64-bit integers.

```bash
# GET via query parameters
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/jacobi?a=10&n=21"
```

```json
{"a": 10, "n": 21, "value": -1}
```

```bash
# POST via JSON payload
curl -sS -H "Content-Type: application/json" \
  -d '{"a": 2, "n": 15}' \
  https://abhrankan.duckdns.org/crypto-api/v1/math/jacobi
```

```json
{"a": 2, "n": 15, "value": 1}
```

#### Solovay–Strassen primality test

Probabilistic primality test verifying Euler's criterion $a^{(n-1)/2} \equiv (a/n) \pmod n$ for $k$ random bases $a$:

- **Methods**: `GET /crypto-api/v1/math/solovay?n={n}&rounds={k}&seed={s}` or `POST /crypto-api/v1/math/solovay`
- **Request parameters / payload**:
  - `n` (integer, required): Candidate integer to test. Must be an integer $\ge 2$.
  - `rounds` (integer, optional): Number of randomized bases to test, $1 \le \text{rounds} \le 100$ (default: `20`, guaranteeing error probability $\le 2^{-20} \approx 9.5 \times 10^{-7}$).
  - `seed` (integer, optional): Optional 64-bit unsigned integer seed for deterministic PRNG sequences.
- **Response**:
  - `n` (integer): Tested candidate.
  - `rounds` (integer): Number of verification rounds executed.
  - `is_prime` (boolean): `true` if candidate is probably prime; `false` if an Euler witness proved composite.
  - `method` (string): Primality test identifier (`"solovay_strassen"`).
- **Errors**: `400 Bad Request` if $n < 2$, `rounds` not in $[1, 100]$, or inputs are non-integers.

```bash
# GET via query parameters (probable prime)
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/solovay?n=104729&rounds=20"
```

```json
{"n": 104729, "rounds": 20, "is_prime": true, "method": "solovay_strassen"}
```

```bash
# POST via JSON payload (detects Carmichael composite)
curl -sS -H "Content-Type: application/json" \
  -d '{"n": 561, "rounds": 20, "seed": 42}' \
  https://abhrankan.duckdns.org/crypto-api/v1/math/solovay
```

```json
{"n": 561, "rounds": 20, "is_prime": false, "method": "solovay_strassen"}
```

#### Modular square root (Tonelli-Shanks)

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/sqrtmod?a=10&p=13"
```

```json
{"a": 10, "p": 13, "roots": [6, 7]}
```

#### Prime factorization (Pollard's $\rho$)

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/factor?n=360"
```

```json
{"n": 360, "factors": [{"prime": 2, "power": 3}, {"prime": 3, "power": 2}, {"prime": 5, "power": 1}], "prime_factors": [2, 3, 5], "expression": "2^3 * 3^2 * 5", "is_prime": false}
```

#### Euler's totient & Carmichael function

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/totient?n=360"
```

```json
{"n": 360, "phi": 96, "lambda": 12, "is_cyclic": false}
```

#### Multiplicative order & primitive roots

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/order?a=3&m=7"
```

```json
{"a": 3, "m": 7, "order": 6, "is_primitive_root": true}
```

#### Discrete logarithm (BSGS)

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/dlog?g=3&h=6&p=7"
```

```json
{"g": 3, "h": 6, "p": 7, "x": 3, "order": 6}
```

#### Classical arithmetic functions (Möbius, divisor sum, divisor count)

Unified arithmetic suite (evaluates $\mu(n)$, $\sigma_k(n)$, and $\tau(n)$ in one request via a single factorization):

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/arith?n=12&k=1"
```

```json
{"n": 12, "k": 1, "mobius": 0, "sigma": 28, "tau": 6}
```

Individual endpoints:

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/mobius?n=30"
```

```json
{"n": 30, "value": -1}
```

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/sigma?n=12&k=1"
```

```json
{"n": 12, "k": 1, "value": 28}
```

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/tau?n=12"
```

```json
{"n": 12, "value": 6}
```

#### Chinese Remainder Theorem

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/crt?r=2,3,2&m=3,5,7"
```

```json
{"remainders": [2, 3, 2], "moduli": [3, 5, 7], "x": 23, "modulus": 105}
```

#### Continued fractions

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/cf?num=355&den=113"
```

```json
{"num": 355, "den": 113, "cf": [3, 7, 16], "convergents": [[3, 1], [22, 7], [355, 113]]}
```

#### Elliptic curve scalar multiplication ($k \cdot P$)

```bash
curl -sS -H "Content-Type: application/json" \
  -d '{"curve":"toy193","k":7}' \
  https://abhrankan.duckdns.org/crypto-api/v1/math/ecmul
```

```json
{"curve": "toy193", "k": 7, "point": [1, 59], "result": [66, 24], "result_on_curve": true}
```

#### Seeded challenge generator

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/challenge?topic=mixed&seed=42"
```

```json
{"topic": "mixed", "seed": 42, "count": 1, "problems": [{"topic": "sqrtmod", "question": "Smaller positive root of x² ≡ 12 (mod 13)", "answer": 5}]}
```

#### Textbook RSA key generation (`/v1/math/rsa/keygen`)

Generates a public/private keypair $(p, q, n, e, d, \phi, \lambda, d_p, d_q, q_{\text{inv}})$ with configurable modulus bit length ($8 \le \text{bits} \le 62$, default `32`).

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/rsa/keygen?bits=32&seed=42"
```

```json
{
  "p": 60169,
  "q": 54979,
  "n": 3307991451,
  "e": 65537,
  "d": 100729793,
  "phi": 3307876304,
  "lambda": 1653938152,
  "dp": 48113,
  "dq": 32805,
  "qinv": 53066
}
```

#### Textbook RSA encryption (`/v1/math/rsa/encrypt`)

Encrypts integer plaintext $m$ under public key $(e, n)$ via $c \equiv m^e \pmod n$. Validates $0 \le m < n$.

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/rsa/encrypt?m=42&e=65537&n=3233"
```

```json
{"m": 42, "e": 65537, "n": 3233, "c": 2557}
```

#### Textbook RSA decryption (`/v1/math/rsa/decrypt`)

Decrypts ciphertext $c$ under private exponent $d$ via $m \equiv c^d \pmod n$. Supports Chinese Remainder Theorem (CRT) acceleration when prime factors $p$ and $q$ are supplied ($d_p \equiv d \pmod{p-1}$, $d_q \equiv d \pmod{q-1}$, $q_{\text{inv}} \equiv q^{-1} \pmod p$).

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/rsa/decrypt?c=2557&d=2753&n=3233&p=61&q=53"
```

```json
{"c": 2557, "d": 2753, "n": 3233, "m": 42, "crt_used": true}
```

#### RSA modulus factoring attack (`/v1/math/rsa/crack`)

Demonstrates textbook RSA cryptanalysis by factoring modulus $n$ via Pollard $\rho$, deriving $\lambda(n) = \mathrm{lcm}(p-1, q-1)$ and private exponent $d \equiv e^{-1} \pmod{\lambda(n)}$, and decrypting ciphertext $c$ if provided.

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/rsa/crack?n=3233&e=17&c=2557"
```

```json
{
  "n": 3233,
  "e": 17,
  "p": 61,
  "q": 53,
  "phi": 3120,
  "lambda": 780,
  "d": 2753,
  "c": 2557,
  "m": 42
}
```

#### Diffie–Hellman key generation (`/v1/math/dh/keygen`)

Generates a Diffie–Hellman keypair: private scalar $a \in [2, p-2]$ and public key $A \equiv g^a \pmod p$.

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/dh/keygen?p=23&g=5&private_key=6"
```

```json
{"p": 23, "g": 5, "private_key": 6, "public_key": 8}
```

#### Diffie–Hellman shared secret derivation (`/v1/math/dh/derive`)

Derives shared secret $S \equiv B^a \pmod p$ given private scalar $a$ and peer's public key $B$.

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/dh/derive?private_key=6&peer_public_key=19&p=23"
```

```json
{"private_key": 6, "peer_public_key": 19, "p": 23, "shared_secret": 2}
```

#### Diffie–Hellman discrete log attack (`/v1/math/dh/crack`)

Solves the discrete logarithm $g^a \equiv A \pmod p$ via Baby-step Giant-step in $O(\sqrt{p})$ time and space, recovering private key $a$.

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/dh/crack?g=5&public_key=8&p=23"
```

```json
{"g": 5, "public_key": 8, "p": 23, "private_key": 6}
```

#### Fermat's difference of squares factorization (`/v1/math/fermat`)

Factors an odd composite integer $n$ by searching for $x, y$ such that:

$$n = x^2 - y^2 = (x - y)(x + y)$$

Starting at $x = \lceil\sqrt{n}\rceil$, each iteration checks whether $r = x^2 - n$ is a quadratic residue across a 20-prime Legendre symbol sieve ($3, 5, 7, \dots, 73$), eliminating $>99.999\%$ of non-squares in $O(1)$ table lookups before evaluating an exact integer square root.

Parameters:
- `n` (string or integer, required): odd integer $\ge 3$.
- `max_steps` (integer, optional, default: 1000): upper bound on search iterations.
- `record_steps` (boolean, optional, default: true): whether to return intermediate iteration records.

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/fermat?n=5959"
```

```json
{
  "ok": true,
  "n": 5959,
  "initial_x": 78,
  "steps_count": 3,
  "found": true,
  "p": 59,
  "q": 101,
  "x": 80,
  "y": 21,
  "elapsed_us": 42,
  "reason": "found",
  "steps": [
    { "step": 1, "x": 78, "r": 125, "sieve_passed": false, "rejected_by": 3, "is_square": false },
    { "step": 2, "x": 79, "r": 282, "sieve_passed": false, "rejected_by": 5, "is_square": false },
    { "step": 3, "x": 80, "r": 441, "sieve_passed": true, "is_square": true, "y": 21 }
  ],
  "steps_truncated": false
}
```

#### The Chamber of Primes WebSocket (`/v1/math/chamber/ws`)

Bidirectional WebSocket streaming endpoint for real-time factorization visualization and step-by-step playback on `chamber.html`.

- **Client Action Frames**:
  - `{"action": "start", "n": "5959", "delay_ms": 50, "max_steps": 1000}`
  - `{"action": "pause"}`
  - `{"action": "resume"}`
  - `{"action": "step"}`
  - `{"action": "speed", "delay_ms": 20}`
  - `{"action": "stop"}`

- **Server Event Frames**:
  - `{"type": "start", "n": 5959, "initial_x": 78}`
  - `{"type": "step", "step": 1, "x": 78, "r": 125, "sieve_passed": false, "rejected_by": 3, "is_square": false}`
  - `{"type": "candidate", "step": 3, "x": 80, "r": 441, "sieve_passed": true, "is_square": true, "y": 21}`
  - `{"type": "found", "step": 3, "x": 80, "y": 21, "p": 59, "q": 101, "elapsed_us": 42}`
  - `{"type": "done", "reason": "found", "step": 3, "p": 59, "q": 101, "elapsed_us": 42}`

#### Mersenne numbers & Lucas–Lehmer test (`/v1/math/mersenne`)

Performs the deterministic Lucas–Lehmer primality test on Mersenne number $M_p = 2^p - 1$ for exponent $2 \le p \le 5000$. When $M_p$ is prime, also computes the corresponding Euclid–Euler even perfect number 2<sup>p−1</sup>(2<sup>p</sup> − 1) using pure Rust arbitrary-precision bit arithmetic.

Parameters:
- `p` (integer, optional): prime exponent to evaluate.
- `limit` (integer, optional, default: 127): when `p` is omitted, returns a list of all prime exponents $\le \text{limit}$ yielding Mersenne primes.

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/mersenne?p=31"
```

```json
{
  "p": 31,
  "mp": "2147483647",
  "p_is_prime": true,
  "is_prime": true,
  "bits": 31,
  "digits": 10,
  "perfect_number": "2305843008139952128"
}
```

Enumerate Mersenne prime exponents up to limit:

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/mersenne?limit=127"
```

```json
{
  "limit": 127,
  "primes": [2, 3, 5, 7, 13, 17, 19, 31, 61, 89, 107, 127]
}
```

#### Euclid–Euler perfect numbers (`/v1/math/perfect`)

Evaluates whether a given integer $n$ is a perfect number ($\sigma(n) = 2n$), or generates the even perfect number corresponding to prime exponent $p$.

Parameters:
- `n` (integer, optional): test if sum of proper divisors equals $n$.
- `p` (integer, optional): generate even perfect number for Mersenne prime exponent $p$.

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/perfect?n=28&p=7"
```

```json
{
  "n": 28,
  "is_perfect": true,
  "sigma": 56,
  "p": 7,
  "perfect_number": "8128"
}
```

#### Pollard's $p-1$ integer factorization (`/v1/math/pm1`)

Executes two-stage Pollard's $p-1$ algorithm to find non-trivial factors of composite integer $n$. Stage 1 uses prime powers up to bound $B_1$ with automatic prime backtracking to prevent factor collapse ($\gcd = n$). Stage 2 searches for factors where $p-1$ has a single larger prime factor $q \in (B_1, B_2]$ using a cached prime-gap baby-step table.

Parameters:
- `n` (integer, required): composite integer to factor ($n \ge 2$).
- `b1` (integer, optional, default: 1000): Stage 1 smoothness bound ($2 \le B_1 \le 1\,000\,000$).
- `b2` (integer, optional, default: $10 \times B_1$): Stage 2 smoothness bound ($B_1 \le B_2 \le 5\,000\,000$).
- `base` (integer, optional, default: 2): initial exponentiation base $a$ ($1 < a < n$).

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/pm1?n=1393429&b1=20&b2=100"
```

```json
{
  "n": 1393429,
  "factor": 1009,
  "cofactor": 1381,
  "success": true,
  "stage": 1,
  "b1": 20,
  "b2": 100,
  "base": 2,
  "p_minus_1": 1008,
  "p_minus_1_factors": [
    { "prime": 2, "exponent": 4 },
    { "prime": 3, "exponent": 2 },
    { "prime": 7, "exponent": 1 }
  ],
  "p_minus_1_expression": "2^4 * 3^2 * 7",
  "steps": 8,
  "message": "Found non-trivial factor p = 1009 in Stage 1",
  "elapsed_us": 42
}
```

#### Williams's $p+1$ integer factorization (`/v1/math/pp1`)

Executes Williams's $p+1$ algorithm using an $O(\log k)$ binary Lucas sequence ladder ($V_k(P, 1) \bmod n$) to find non-trivial factors of composite integer $n$ when some prime factor $p$ has $p+1$ smooth up to $B_1$. Checks the discriminant $\gcd(P^2 - 4, n)$ before each seed and tries consecutive starting parameters $P, P+1, \dots$ up to `seeds`.

Parameters:
- `n` (integer, required): composite integer to factor ($n \ge 2$).
- `b1` (integer, optional, default: 1000): Stage 1 smoothness bound ($2 \le B_1 \le 1\,000\,000$).
- `p` (integer, optional, default: 3): starting Lucas parameter $P$ ($P \ge 3$).
- `seeds` (integer, optional, default: 10): maximum Lucas parameters to try ($1 \le \text{seeds} \le 100$).

Errors: `400 Bad Request` if `n` is missing or `< 2`, or if `p < 3`.

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/pp1?n=100860553&b1=32&p=3&seeds=10"
```

```json
{
  "n": 100860553,
  "factor": 10007,
  "cofactor": 10079,
  "success": true,
  "stage": 1,
  "b1": 32,
  "p_seed": 9,
  "seeds_tested": 7,
  "p_plus_1": 10008,
  "p_plus_1_factors": [
    { "prime": 2, "power": 3 },
    { "prime": 3, "power": 2 },
    { "prime": 139, "power": 1 }
  ],
  "p_plus_1_expression": "2^3 * 3^2 * 139",
  "steps": 70,
  "message": "Factor found in Stage 1 with P = 9",
  "elapsed_us": 51
}
```

#### Lenstra's elliptic curve factorization (ECM) (`/v1/math/ecm`)

Executes Lenstra's Elliptic Curve Method (ECM) to factor composite integer $n$. Generates pseudo-random Weierstrass curves $y^2 \equiv x^3 + ax + b \pmod n$ using deterministic SplitMix64 pseudo-random generation with seed $s$. Tests curves in two stages: Stage 1 multiplies point $P$ by prime powers up to bound $B_1$, trapping non-trivial factors when affine coordinate slopes have $\gcd(\text{denominator}, n) > 1$. Stage 2 tests prime difference steps in $(B_1, B_2]$.

Parameters:
- `n` (integer, required): composite integer to factor ($n \ge 2$).
- `b1` (integer, optional, default: 1000): Stage 1 smoothness bound ($2 \le B_1 \le 1\,000\,000$).
- `b2` (integer, optional, default: $10 \times B_1$): Stage 2 smoothness bound ($B_1 \le B_2 \le 5\,000\,000$).
- `curves` (integer, optional, default: 20): maximum number of curves to test ($1 \le \text{curves} \le 500$).
- `seed` (integer, optional, default: 42): PRNG seed for reproducible curve generation.

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/ecm?n=1393429&b1=50&curves=10&seed=42"
```

```json
{
  "n": 1393429,
  "factor": 1009,
  "cofactor": 1381,
  "success": true,
  "curve_index": 1,
  "curves_tested": 1,
  "stage": 1,
  "b1": 50,
  "b2": 500,
  "a": 237890,
  "b": 478392,
  "steps": 15,
  "message": "Found non-trivial factor p = 1009 on curve 1 in Stage 1",
  "elapsed_us": 142
}
```

#### Dixon's random squares integer factorization (`/v1/math/dixon`)

Executes Dixon's random squares integer factorization to factor composite integer $n$. Assembles a factor base $F = \{-1, 2\} \cup \{p \le B \mid \left(\frac{n}{p}\right) = 1\}$, then searches for $B$-smooth centered residues $r \equiv x^2 \pmod n$. Performs Gaussian elimination over $\mathbb{F}_2$ on residue prime exponent vectors to detect null-space linear dependencies yielding congruent squares $X^2 \equiv Y^2 \pmod n$. Non-trivial factors are retrieved via $\gcd(|X - Y|, n)$.

Parameters:
- `n` (integer, required): composite integer to factor ($n \ge 4$).
- `b` (integer, optional, default: 50): smoothness bound $B$ limiting primes in the factor base ($2 \le B \le 1000$).
- `max_steps` (integer, optional, default: 50000): maximum search candidates $x$ before termination (1 ≤ max_steps ≤ 500,000).

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/dixon?n=84923&b=30"
```

```json
{
  "n": 84923,
  "factor": 163,
  "cofactor": 521,
  "success": true,
  "b": 30,
  "factor_base_size": 4,
  "relations_needed": 14,
  "relations_found": 14,
  "x": 505,
  "y": 16,
  "congruence": "505² ≡ 16² (mod 84923)",
  "steps": 14,
  "message": "Found non-trivial factor p = 163 via Dixon's method",
  "elapsed_us": 68
}
```

#### Quadratic Sieve integer factorization (`/v1/math/qs`)

Executes Carl Pomerance's Quadratic Sieve (QS) algorithm to factor composite integer $n$. Forms factor base $F = \{-1, 2\} \cup \{p \le B \mid (n/p) = 1\}$, computes roots of $Q(x) = (x + \lfloor\sqrt{n}\rfloor)^2 - n \equiv 0 \pmod p$ via Tonelli-Shanks, sieves across interval $[-M, M]$ subtracting $\log_2 p$ from logarithmic approximations, and solves $\mathbb{F}_2$ linear relations via Gaussian elimination to extract congruent squares $X^2 \equiv Y^2 \pmod n$. Non-trivial factors are obtained via $\gcd(|X - Y|, n)$.

Parameters:
- `n` (integer, required): composite integer to factor ($n \ge 4$).
- `b` (integer, optional, default: 60): smoothness bound $B$ limiting primes in the factor base ($10 \le B \le 5000$).
- `m` (integer, optional, default: 3000): sieve radius $M$ defining interval $[-M, M]$ (100 ≤ m ≤ 100,000).

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/qs?n=84923&b=60&m=3000"
```

```json
{
  "n": 84923,
  "factor": 163,
  "cofactor": 521,
  "success": true,
  "b": 60,
  "m": 3000,
  "factor_base_size": 8,
  "relations_needed": 9,
  "relations_found": 18,
  "x": 84625,
  "y": 20021,
  "congruence": "84625² ≡ 20021² (mod 84923)",
  "candidates_checked": 168,
  "message": "Found factor p = 163 via quadratic sieve congruence 84625² ≡ 20021² (mod 84923)",
  "elapsed_us": 1631
}
```

#### Shanks's Square Forms Factorization (`/v1/math/squfof`)

Executes Daniel Shanks's Square Forms Factorization (SQUFOF) algorithm to factor composite integer $n$ in $O(n^{1/4})$ time. Operates in the infrastructure of binary quadratic forms of discriminant $D = k n$. In Cycle 1, reduces forms until encountering a square form $Q_i = r^2$ at an even step index. In Cycle 2, descends from the square root form to an ambiguous form $P_0 = P_1$, yielding a non-trivial factor as $\gcd(n, P_1)$.

Parameters:
- `n` (integer, required): composite integer to factor ($n \ge 4$).
- `max_steps` (integer, optional, default: 50000): maximum reduction steps per multiplier (1 ≤ max_steps ≤ 500,000).

```bash
curl -sS "https://abhrankan.duckdns.org/crypto-api/v1/math/squfof?n=84923"
```

```json
{
  "n": 84923,
  "factor": 163,
  "cofactor": 521,
  "success": true,
  "multiplier": 1,
  "cycle1_steps": 4,
  "cycle2_steps": 2,
  "square_q": 1156,
  "sqrt_q": 34,
  "message": "Found non-trivial factor p = 163 via SQUFOF (multiplier k = 1, cycle 1 = 4 steps, cycle 2 = 2 steps)",
  "elapsed_us": 25
}
```

### Input contract and status codes

- Algorithms: exactly `sha256` and `sha512`
- Operation requests require `Content-Type: application/json` (math endpoints also support `GET` query strings)
- Text fields are UTF-8; crypto uses UTF-8 bytes
- No binary or base64 input in this contract
- Body ≤ 64 KiB; each of `data`, `key`, `mac` ≤ 32 KiB
- `200` — success (including `valid: false` verification)
- `400` — bad algorithm, malformed MAC hex, invalid query params, or math domain error (e.g., non-prime modulus, non-odd modulus in jacobi, candidate < 2 in solovay, quadratic non-residue in sqrtmod, zero denominator, negative scalar)
- `401` — missing/invalid Basic Auth at Nginx for protected operations
- `413` — body or field too large
- `415` — non-JSON operation request
- `404` — unknown route
- `503` — a memory-heavy discrete-log request (`/v1/math/dlog`, `/v1/math/dh/crack`) waited 15 seconds for its turn; retry shortly

### Security boundary

- Bind: `127.0.0.1:8089` only
- HTTPS + Basic Auth for operations at Nginx
- No persistence of keys or request bodies
- systemd hardening (e.g. `ProtectSystem=strict`, `ProtectHome`, `PrivateTmp`, namespace limits) as deployed

This service is a **lab**, not a secrets backend.
