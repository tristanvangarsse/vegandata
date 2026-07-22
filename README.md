# VeganData

**Open, community-maintained data for vegan places worldwide.**

VeganData is an open-source project that aims to provide free, structured, and reliable information about vegan restaurants, cafés, shops, and other places.

The long-term goal is to create an open data layer for vegan places—similar in spirit to projects such as OpenStreetMap and Open Food Facts—so developers, businesses, nonprofit organizations, researchers, and communities can build applications using the same shared dataset.

> VeganData is currently in early development. The API and website use unverified demo data while the technical foundation and contribution process are being built.

---

## Why VeganData?

Information about vegan places is currently spread across search engines, review platforms, social media, local directories, and individual websites.

This creates several problems:

- data is often outdated or duplicated;
- developers cannot easily access it in a structured format;
- commercial databases may restrict reuse;
- businesses must update their information on multiple platforms;
- community corrections are difficult to track;
- projects repeatedly build and maintain their own private datasets.

VeganData aims to provide a shared, open alternative.

The project is being designed around several principles:

- **Open:** the code and published dataset should be freely accessible.
- **Structured:** places should follow a consistent and documented data model.
- **Traceable:** changes should have a reviewable history and identifiable sources.
- **Community-maintained:** people should be able to propose additions and corrections.
- **Business-friendly:** businesses should eventually be able to submit and maintain their information.
- **Developer-friendly:** data should be available through an API and downloadable formats.
- **Portable:** the public dataset should not depend permanently on one hosting provider.
- **Free to operate:** the initial platform is being built entirely with free and open-source tools and free service tiers.

---

## Current status

VeganData is in its **prototype phase**.

The current application includes:

- a React and TypeScript frontend;
- a Cloudflare Worker API;
- a shared TypeScript place model;
- temporary demo place data;
- an API health endpoint;
- a places list endpoint;
- an individual place endpoint;
- basic country, city, and place-type filtering;
- structured JSON errors;
- a local development and production build setup.

The current records are examples only:

```text
Demo data — not verified
```

Do not treat the current dataset as a reliable directory of real businesses.

---

## Current API

The API is available locally under:

```text
/api/v1
```

### Health check

```http
GET /api/v1/health
```

Example response:

```json
{
  "status": "ok",
  "service": "VeganData API"
}
```

### List places

```http
GET /api/v1/places
```

Example response:

```json
{
  "data": [
    {
      "id": "place-001",
      "name": "Demo Vegan Brussels",
      "type": "restaurant",
      "veganStatus": "fully_vegan",
      "city": "Brussels",
      "countryCode": "BE"
    }
  ],
  "meta": {
    "count": 1
  }
}
```

### Filter places

The current prototype supports the following query parameters:

```text
country
city
type
```

Examples:

```http
GET /api/v1/places?country=BE
GET /api/v1/places?city=Brussels
GET /api/v1/places?type=cafe
GET /api/v1/places?country=BE&city=Brussels
```

The current comparisons are case-insensitive.

### Get one place

```http
GET /api/v1/places/:id
```

Example:

```http
GET /api/v1/places/place-001
```

When the place does not exist, the API returns a structured error:

```json
{
  "error": {
    "code": "PLACE_NOT_FOUND",
    "message": "The requested place does not exist."
  }
}
```

### Unknown API route

Unknown API routes return:

```json
{
  "error": {
    "code": "ROUTE_NOT_FOUND",
    "message": "The requested API route does not exist."
  }
}
```

---

## Technology

The prototype currently uses:

- **TypeScript** for shared types and safer application code;
- **React** for the user interface;
- **Vite** for local development and production builds;
- **Cloudflare Workers** for the API;
- **Cloudflare Workers Static Assets** for serving the frontend;
- **Wrangler** for local Cloudflare development and future deployment;
- **Oxlint** for code linting;
- **Git and GitHub** for source control and collaboration.

A database has deliberately not been added yet. The first implementation uses a small in-memory demo dataset so the API contract, frontend integration, and data model can be developed before introducing database complexity.

Cloudflare D1 is currently planned as the operational database for a later development phase.

---

## Project structure

The current repository is organized approximately as follows:

```text
vegandata/
├── public/
├── src/
│   ├── assets/
│   ├── shared/
│   │   └── place.ts
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── worker/
│   ├── data/
│   │   └── places.ts
│   └── index.ts
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── wrangler.jsonc
```

### Important files

#### `src/shared/place.ts`

Contains the shared TypeScript definitions for VeganData places.

Both the frontend and backend can use these definitions, which helps prevent them from disagreeing about the shape of the data.

#### `worker/data/places.ts`

Contains temporary demo data.

This is not intended to remain the permanent storage mechanism.

#### `worker/index.ts`

Contains the Worker request handler and the current API routes.

#### `src/App.tsx`

Contains the current React interface and loads places from the API.

#### `wrangler.jsonc`

Contains the Cloudflare Worker and static-assets configuration.

API routes under `/api/*` are configured to run through the Worker before the single-page application fallback is applied.

---

## Getting started

### Requirements

Install the following before starting:

- Git
- Node.js
- npm

Use a currently supported Node.js release.

### Clone the repository

```bash
git clone https://github.com/YOUR-GITHUB-USERNAME/vegandata.git
cd vegandata
```

Replace `YOUR-GITHUB-USERNAME` with the current repository owner.

### Install dependencies

```bash
npm install
```

### Start local development

```bash
npm run dev
```

The local application will normally be available at:

```text
http://localhost:5173
```

Useful local routes:

```text
http://localhost:5173/
http://localhost:5173/api/v1/health
http://localhost:5173/api/v1/places
```

### Create a production build

```bash
npm run build
```

A successful build creates production output for both:

- the React client;
- the Cloudflare Worker.

### Lint the project

Check `package.json` for the generated lint script, then run:

```bash
npm run lint
```

---

## Development workflow

Create a new branch for each meaningful change:

```bash
git switch -c feature/example-change
```

Make and test the change:

```bash
npm run dev
npm run build
```

Review the files you changed:

```bash
git status
git diff
```

Commit the change:

```bash
git add .
git commit -m "feat: describe the change"
```

Push the branch:

```bash
git push -u origin feature/example-change
```

During the initial solo-development phase, small changes may still be committed directly to `main`. Pull requests and protected branches will become the normal workflow as the maintainer group grows.

---

## Data scope

The first real dataset will focus on places that are clearly and verifiably **fully vegan**.

Possible initial place types include:

```text
restaurant
cafe
shop
```

More types will be introduced as the data model develops.

Possible later additions include:

- bakeries;
- bars;
- food trucks;
- catering businesses;
- market stalls;
- supermarkets;
- accommodation;
- community spaces.

Broader classifications such as “vegan-friendly” or “has vegan options” require clearer moderation rules and are not part of the first verified dataset.

---

## Data quality principles

Before real places are accepted, VeganData will establish rules covering:

- stable place identifiers;
- source attribution;
- duplicate detection;
- geographic coordinates;
- opening and closure status;
- verification dates;
- correction history;
- business submissions;
- community submissions;
- stale information;
- prohibited data sources;
- personal information and privacy.

Published information should be based on verifiable facts.

Data must not be copied from proprietary commercial databases unless their terms explicitly permit redistribution under VeganData’s data license.

Examples of potential acceptable sources include:

- information submitted directly by a business;
- the official business website;
- an official business social-media account;
- in-person verification;
- compatible open datasets with correct attribution and license handling.

---

## Planned architecture

The intended architecture is:

```text
Community or business submission
              ↓
       Review and validation
              ↓
     Canonical public dataset
              ↓
       Searchable database
              ↓
         Versioned API
              ↓
 Website, apps, tools and downloads
```

The public dataset should eventually be available independently of the website and API.

Planned download formats include:

```text
JSON
JSONL
CSV
GeoJSON
```

Git history is expected to provide a transparent record of changes to published data.

---

## Roadmap

### Phase 1 — Technical foundation

- [x] Create the React and TypeScript application
- [x] Add a Cloudflare Worker backend
- [x] Configure Worker-first API routing
- [x] Add an API health endpoint
- [x] Add a places list endpoint
- [x] Add an individual place endpoint
- [x] Add structured API errors
- [x] Add basic API filters
- [x] Share place types between frontend and backend
- [x] Display API data in the React interface
- [ ] Improve the initial website design
- [ ] Add automated tests
- [ ] Add API response metadata
- [ ] Add input validation

### Phase 2 — Data foundation

- [ ] Design the complete place schema
- [ ] Replace demo identifiers with stable UUIDs
- [ ] Add addresses and geographic coordinates
- [ ] Add source records
- [ ] Add verification status
- [ ] Add business status
- [ ] Add timestamps
- [ ] Add JSON Schema validation
- [ ] Create the first verified records
- [ ] Add duplicate detection

### Phase 3 — Database and public API

- [ ] Add Cloudflare D1
- [ ] Add database migrations
- [ ] Import canonical data into D1
- [ ] Add pagination
- [ ] Add geographic filtering
- [ ] Add OpenAPI documentation
- [ ] Add caching and version metadata
- [ ] Publish downloadable data exports
- [ ] Deploy the first public alpha

### Phase 4 — Community contributions

- [ ] Add GitHub Issue Forms
- [ ] Write contribution guidelines
- [ ] Define source and moderation policies
- [ ] Add a public submission form
- [ ] Add spam protection
- [ ] Add a review workflow
- [ ] Add business claim requests
- [ ] Add correction and closure reports
- [ ] Add an audit history

### Phase 5 — Community governance

- [ ] Add a code of conduct
- [ ] Publish project governance
- [ ] Recruit additional maintainers
- [ ] Establish a transparent decision process
- [ ] Transfer the repository to the VeganData GitHub organization
- [ ] Publish the first stable data and API release

---

## What is not planned for the first version?

To keep the project focused and free to operate, the first release will not include:

- user ratings;
- public reviews;
- comments;
- reservations;
- payments;
- advertising;
- photo uploads;
- route planning;
- food delivery;
- menu management;
- social-network features;
- native mobile applications.

These features may be built by other projects using VeganData’s API, but they are not part of the core open-data layer.

---

## Contributing

VeganData is intended to become a community project, but its contribution processes are still being designed.

At this stage, contributions can include:

- reporting bugs;
- suggesting improvements;
- improving documentation;
- discussing the place data model;
- proposing API changes;
- contributing frontend or backend code;
- reviewing accessibility;
- researching compatible open-data sources.

Do not submit copied data from commercial directories.

Do not submit private personal information.

Do not add real businesses to the demo dataset until the source, verification, privacy, and licensing policies are in place.

More detailed contribution guidelines will be added in `CONTRIBUTING.md`.

---

## Principles for API development

The VeganData API should remain:

- versioned;
- predictable;
- documented;
- usable without proprietary SDKs;
- friendly to both small projects and bulk-data users;
- explicit about licensing and attribution;
- careful with breaking changes;
- independent from the frontend interface.

The current version prefix is:

```text
/api/v1
```

The API is not considered stable while the project remains in its prototype phase.

---

## Cost policy

The initial project is being built without paid infrastructure.

The current approach avoids:

- paid hosting;
- paid databases;
- paid mapping APIs;
- paid transactional email;
- paid analytics;
- paid file storage;
- required custom domains;
- required payment details.

Free service tiers may change over time. For that reason, the public data should remain exportable in common formats and reproducible outside the original hosting provider.

“Free to operate” does not mean “free from work.” Data verification, moderation, security, privacy, documentation, and community management still require significant human effort.

---

## Security and privacy

Do not report security vulnerabilities through a public issue when doing so would expose users, credentials, tokens, or private information.

A dedicated security policy and private reporting process will be added before submissions or user-related data are collected.

The public dataset should contain information about public places, not unnecessary information about private individuals.

Potential personal information—such as submission contact details—must not be committed to the public repository.

---

## Licensing

The project intends to distinguish between software and data licensing.

### Source code

The software source code is intended to be released under the:

```text
Apache License 2.0
```

See the repository’s `LICENSE` file once present.

### Dataset

The published VeganData database is intended to use the:

```text
Open Database License 1.0
```

A dedicated data license and attribution policy will be added before real-world place data is accepted.

Until those files and contribution terms are present, the repository should contain demo data only.

---

## Project name and organization

The project currently lives in a personal GitHub repository.

The plan is to transfer it to a dedicated GitHub organization when the `vegandata` organization name becomes available again.

The transfer should preserve the repository’s development history, issues, and contributions.

---

## Maintainer

VeganData is currently initiated and maintained by Tristan.

Additional maintainers and community roles will be added as the project matures.

---

## Acknowledgements

VeganData is inspired by open, collaborative data projects that demonstrate how shared infrastructure can support an ecosystem of independent applications and communities.

The project is still at the beginning. Its architecture, governance, data model, and contribution process will continue to evolve openly.