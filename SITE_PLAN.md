# MX Sentinel site plan

## Repository audit

The repository is empty at the time of implementation. There is no existing application, product UI, screenshot library, logo asset, package manifest, copy source, or architecture documentation to reuse.

## Capability boundary

### Production today

No production product capabilities can be verified from this repository.

### Demonstrable today

The website can safely demonstrate the product model and operator workflow through clearly labeled interface illustrations: message traces, incident correlation, evidence-backed explanations, authentication context, DNS change history, reputation health, and multi-tenant scoping.

### Planned

Any live data ingestion, SMTP/relay integrations, DMARC report processing, DNS polling, reputation providers, incident automation, API access, authentication, customer isolation, and AI provider integration remain planned until an application/backend is added and verified.

## Information architecture

- `/` — positioning, operational UI preview, problem, trace, correlation, AI explanation, architecture, use cases, CTA
- Product navigation anchors — Message Trace, Incidents, DMARC, DNS, Reputation
- Solutions anchors — Hosting Providers, SaaS, Email Operations
- Developers anchors — Documentation, API, Architecture
- Company anchor — About

## Homepage wireframe

1. Dark navigation with wordmark and status/access CTA.
2. Hero: “Know why email fails.” beside a dense incident console.
3. Trust line: evidence-first, infrastructure-grade, operator-controlled.
4. Problem: fragmented signals converging into one operational trace.
5. Message trace: inspect a message from accepted to delivered.
6. Correlation: show how SMTP, DNS, authentication, reputation, and destination behavior combine into a diagnosis.
7. AI explanation: evidence drawer and recommended next steps.
8. Capability grid: DMARC, DNS, reputation, incidents, scoped infrastructure views.
9. Architecture pipeline: Collect → Normalize → Correlate → Analyze → Explain → Remediate.
10. Use cases and technical philosophy.
11. Final access CTA and restrained footer.

## Visual system

Near-black canvas, graphite panels, thin steel borders, off-white type, muted slate body copy, and a restrained cyan signal color. Red and amber are reserved for operational state. No decorative stock imagery: the hero and feature sections are built from product-like telemetry UI.

## Design tokens

- Background: `#07090d`
- Surface: `#0d1118`
- Elevated surface: `#121923`
- Border: `#202a36`
- Text: `#eef3f6`
- Muted: `#8794a3`
- Signal cyan: `#64d9d0`
- Signal blue: `#73a7ff`
- Warning amber: `#e8b86a`
- Failure red: `#ff777d`
- Display type: Space Grotesk
- UI/mono type: IBM Plex Mono

## Component structure

`site-header`, `section-intro`, `signal-strip`, `console-card`, `trace-row`, `evidence-list`, `architecture-pipeline`, `use-case-card`, `site-footer`.

## Product screenshot strategy

There are no real screenshots in the repository. The site therefore uses a responsive, CSS-built interface illustration with explicit “concept UI” labeling. It demonstrates the intended operator experience without presenting invented production data as a live dashboard.

## Copy hierarchy

Lead with the category and operational question, not AI. Repeated proof points are: every message leaves evidence; authentication is one signal in the delivery story; correlations should be inspectable; recommendations stay under operator control.
