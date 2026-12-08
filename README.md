# iTrade Supplies Limited Website

The public website for iTrade Supplies Limited, a Malawi-based international
trading company. It presents the company's export and import services,
business background, compliance information, product categories, and contact
options.

## Website features

- Responsive shared header and footer with navigation to every page.
- Home page with the company's trade proposition, product highlights, trade
  corridors, and quote links.
- About page describing the company history, mission, vision, values, and
  operating model.
- Products & Services page covering agricultural exports, building materials,
  and trade support services.
- Quality & Compliance page describing quality controls, sustainability,
  permits, and logistics terms.
- Contact page with company contact links and an enquiry form.
- Per-page titles and descriptions for search and social previews.
- Local image assets bundled with the site.

## Company and website information

| Item | Information |
| --- | --- |
| Company name | iTrade Supplies Limited |
| Country | Malawi |
| Company type | Private Limited by Shares |
| Company number | COY-RQU6EPN |
| Taxpayer identification number | 71109831 |
| Established | Started as a sole proprietor in 2024; upgraded to a limited company in 2025 |
| Website | [www.itrademw.com](https://www.itrademw.com) |
| General enquiries | [info@itrademw.com](mailto:info@itrademw.com) |
| Sales and exports | [md@itrademw.com](mailto:md@itrademw.com) |
| Telephone | +265 88 186 3128 |
| Telephone | +265 999 037 415 |
| Social media | Facebook and Instagram: iTrade Supplies Limited |

No postal or street address is currently displayed on the site.

### Products, services, and markets

- **Agricultural exports:** groundnuts (raw or shelled) and pigeon peas.
  Sourcing, cleaning, grading, packaging, quality control, documentation, and
  freight coordination are presented as part of the export service.
- **Building materials imports:** decorative and electrical supplies, solar
  backup solutions, steel rebars, roofing sheets, tiles, plumbing fixtures,
  and general hardware.
- **Trade services:** market sourcing, supplier vetting, quality assurance,
  customs clearance support, logistics coordination, and trade finance
  facilitation.
- **Trade corridors:** Malawi, Zimbabwe, South Africa, and China.
- **Additional export-market audience described on the Products page:** Africa,
  South Asia, the Middle East, and Europe.
- **Logistics terms shown:** FOB, CIF, CNF, and DAP.
- **Customer groups:** food processors, wholesalers, commodity traders,
  contractors, retailers, and project developers.

### Company purpose and operating model

- **Vision:** be a trusted global trading partner known for dependable supply
  chains, ethical sourcing, and client-focused service.
- **Mission:** reliably supply quality agricultural exports and building
  materials that meet international standards while creating value for
  producers, customers, and stakeholders.
- **Values:** integrity, reliability, quality, sustainability, and partnership.
- **Operating strengths:** producer and cooperative relationships, export
  standards experience, customs documentation, bulk and packaged shipments,
  and responsive logistics coordination.

### Quality, compliance, and permits

The Compliance page currently displays the following credentials. These
details and validity dates must be checked against current official documents
before publication or renewal:

| Credential | Reference / scope | Validity shown |
| --- | --- | --- |
| Certificate of Incorporation | Private Limited by Shares under Malawi Companies Act No. 15 of 2013; Company No. COY-RQU6EPN | Issued 3 Dec 2025 in Blantyre |
| MRA Tax Clearance Certificate | MRA/BSTO/TCC/067834; TIN 71109831 | To 31 Mar 2027 |
| Groundnuts export licence — China | 2,000 MT; Serial No. 0003127 | To 21 Jul 2027 |
| Pigeon peas export licence — China | 2,000 MT; Serial No. 0003131 | To 23 Jul 2027 |
| Groundnuts export licence — Zimbabwe | 2,000 MT; Serial No. 0003121 | To 21 Jul 2027 |
| Groundnuts export licence — South Africa | 2,000 MT; Serial No. 0003122 | To 21 Jul 2027 |

The site also describes in-house and third-party testing, certificates of
origin, phytosanitary and quality certificates, ethical sourcing, and farmer
partnerships.

## Contact enquiry behavior

The contact form asks for the visitor's name, email, enquiry topic, and
message. Submitting the form opens the visitor's default email application
with a pre-filled message; it does not submit to a server or store enquiries
on the website. General enquiries are addressed to `info@itrademw.com`.
Other topics are addressed to `md@itrademw.com`.

## Technology and project structure

- React and TypeScript
- TanStack Start and TanStack Router with file-based routes
- Vite build tooling
- Tailwind CSS v4
- Lucide icons

Important locations:

| Path | Purpose |
| --- | --- |
| `src/routes/` | Route pages and route-specific documentation |
| `src/routes/__root.tsx` | Application shell, shared header/footer placement, and global page metadata |
| `src/components/site.tsx` | Shared header, footer, brand, page hero, section title, and metadata helper |
| `src/assets/` | Logo and page images imported into the application |
| `public/` | Public static files such as the favicon |
| `src/styles.css` | Brand and design-system color, type, and layout tokens |

Images used by the pages should be imported from their actual files in
`src/assets/` so the build emits them as deployable assets. The asset metadata
sidecar JSON files are not needed for rendering these images.

## Local development

Use a Node.js version compatible with the installed Vite release and pnpm.

```sh
pnpm install
pnpm dev
```

## Static production build

Run `pnpm build` to generate the deployable static site in `dist`. The build
prerenders the home, about, products, compliance, and contact pages as HTML,
along with the JavaScript, CSS, images, and favicon. Deploy the contents of
`dist` to a static host. The temporary server bundle used during prerendering
is written to `.tanstack/server-build` and is not part of the deployment.

Run `pnpm preview` to serve the production build locally before deploying.

Available project scripts:

```sh
pnpm dev       # Start the local development server
pnpm build     # Create a production build
pnpm preview   # Preview the production build
pnpm lint      # Run ESLint
pnpm test      # Run the test suite
```

No environment variables are required for the current site features. The
contact form relies on the visitor's email application, and the page content
is maintained in the route components.

## Updating website content

Most business copy and compliance details are defined directly in the route
components. When updating product offerings, contact information, permit
references, or expiry dates, update the corresponding page and this README.
Confirm company identifiers and legal claims against current source documents
before publishing them.
