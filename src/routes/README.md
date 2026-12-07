# Website routes

The site uses TanStack Start file-based routing. Each route file exports a
`Route` created with `createFileRoute`; the root route provides the shared
application shell. Route files contain the page content and the page-specific
title and description.

## Public pages

| File | URL | Purpose |
| --- | --- | --- |
| `index.tsx` | `/` | Company introduction, export/import highlights, trade corridors, and quote links |
| `about.tsx` | `/about` | Company history, vision, mission, values, and operating model |
| `products.tsx` | `/products` | Agricultural exports, building materials, and trade services |
| `compliance.tsx` | `/compliance` | Quality, compliance, permits, sustainability, and logistics terms |
| `contact.tsx` | `/contact` | Contact methods and the email-based quote/enquiry form |
| `__root.tsx` | Root layout | Shared header, footer, route outlet, global styles, and not-found/error pages |

## Shared components and content

The shared navigation, brand lockup, header, footer, page hero, section title,
and metadata helper live in `src/components/site.tsx`. Keep shared site chrome
there so branding and navigation remain consistent across pages.

Page copy, product information, contact details, and compliance credentials
are currently maintained in the route components rather than fetched from a
content-management system or database. See the repository's root README for
the current business information and content-maintenance notes.

Images should be imported from the corresponding image files in
`src/assets/`. Avoid using platform-specific asset URLs; normal image imports
allow Vite to bundle the files for deployment.

## Adding or changing a route

1. Add or edit a `.tsx` route file in this directory.
2. Create the route with `createFileRoute` and supply page-specific metadata
   using the shared `meta` helper where appropriate.
3. Use the existing shared shell and components instead of duplicating site
   navigation or footer markup.
4. Let the router tooling regenerate `routeTree.gen.ts`; do not edit generated
   route-tree output by hand.
5. Run `pnpm build` to verify the route and its assets compile.
