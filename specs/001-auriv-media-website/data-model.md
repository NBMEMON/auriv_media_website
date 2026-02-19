# Data Model: Auriv Media Website

**Branch**: `001-auriv-media-website` | **Date**: 2026-02-17

## Entities

### Service

Represents an Auriv Media service offering displayed on service pages.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | yes | Unique identifier (slug) |
| name | string | yes | Display name (e.g., "Ecommerce Store Setup") |
| slug | string | yes | URL slug (e.g., "ecommerce") |
| shortDescription | string | yes | One-line summary for overview cards |
| headline | string | yes | Service page hero headline |
| heroSubtext | string | yes | Supporting paragraph for hero |
| icon | string | yes | Lucide icon name for service card |
| problem | object | yes | Problem section content |
| problem.title | string | yes | Problem section heading |
| problem.description | string | yes | Problem description paragraph |
| problem.painPoints | string[] | yes | List of pain points (3-5 items) |
| solution | object | yes | Solution section content |
| solution.title | string | yes | Solution section heading |
| solution.description | string | yes | Solution description paragraph |
| solution.highlights | string[] | yes | Key solution highlights (3-5 items) |
| deliverables | object[] | yes | List of deliverable items |
| deliverables[].title | string | yes | Deliverable name |
| deliverables[].description | string | yes | Deliverable description |
| process | object[] | yes | Ordered process steps |
| process[].step | number | yes | Step number (1-based) |
| process[].title | string | yes | Step title |
| process[].description | string | yes | Step description |
| results | object | yes | Results/outcomes section |
| results.title | string | yes | Results heading |
| results.outcomes | string[] | yes | List of outcome statements |
| faqs | object[] | yes | Frequently asked questions |
| faqs[].question | string | yes | Question text |
| faqs[].answer | string | yes | Answer text |
| metadata | object | yes | SEO metadata |
| metadata.title | string | yes | Page title |
| metadata.description | string | yes | Meta description |
| metadata.ogImage | string | no | Open Graph image path |

### CaseStudy

Represents a client success story.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | yes | Unique identifier (slug) |
| slug | string | yes | URL slug |
| clientName | string | yes | Client/brand name |
| clientOverview | string | yes | Brief client description |
| industry | string | yes | Client industry |
| coverImage | string | yes | Card cover image path (placeholder allowed) |
| problem | string | yes | Problem statement |
| strategy | string | yes | Strategy description |
| execution | string[] | yes | Execution steps |
| results | object[] | yes | Results with metrics |
| results[].metric | string | yes | Metric label (e.g., "Revenue Growth") |
| results[].value | string | yes | Metric value (e.g., "+340%") |
| results[].description | string | no | Additional context |
| visualProof | string | no | Visual proof image path (placeholder) |
| featured | boolean | yes | Whether to show on homepage preview |
| metadata | object | yes | SEO metadata |
| metadata.title | string | yes | Page title |
| metadata.description | string | yes | Meta description |

### Testimonial

Represents a client review displayed on the homepage.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | yes | Unique identifier |
| clientName | string | yes | Client name |
| role | string | yes | Client role/title |
| company | string | yes | Company name |
| quote | string | yes | Testimonial text |
| avatar | string | no | Avatar image path (placeholder) |

### ContactSubmission

Represents a contact form inquiry (client-side validation shape).

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| name | string | yes | Min 2 chars, max 100 chars |
| email | string | yes | Valid email format |
| phone | string | yes | Min 7 chars, valid phone pattern |
| message | string | yes | Min 10 chars, max 2000 chars |

### NavigationItem

Represents a navigation link in the navbar/footer.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| label | string | yes | Display text |
| href | string | yes | Link path |
| children | NavigationItem[] | no | Dropdown items (services) |

### SiteConfig

Global site configuration.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | yes | "Auriv Media" |
| tagline | string | yes | Site tagline |
| description | string | yes | Default meta description |
| url | string | yes | Production URL |
| email | string | yes | Contact email |
| whatsappNumber | string | yes | WhatsApp number (with country code) |
| whatsappMessage | string | yes | Pre-filled WhatsApp message |
| calendlyUrl | string | yes | Calendly booking URL |
| socialLinks | object | no | Social media URLs |

## Relationships

```text
Service (4 instances)
  └── referenced by ServicesSnapshot (homepage)
  └── referenced by ServicesOverview page
  └── owns dedicated /services/[slug] page

CaseStudy (2-3 instances)
  └── featured=true referenced by CaseStudyPreview (homepage)
  └── all listed on /case-studies page
  └── owns dedicated /case-studies/[slug] page

Testimonial (3-6 instances)
  └── displayed on homepage Testimonials section

NavigationItem
  └── used by Navbar and Footer

SiteConfig (singleton)
  └── used by root layout metadata
  └── used by Contact page (email, WhatsApp)
  └── used by BookCall page (calendlyUrl)
```
