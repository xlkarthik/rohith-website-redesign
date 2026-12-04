# Rohith Varadarajan — Official Website

A Next.js website for pianist and composer **Rohith Varadarajan**, with content managed through Sanity Studio and delivered through Cloudflare using OpenNext.

This guide is intended for the next developer taking over the project. It explains the architecture, where to find important code, how content moves from Sanity to the website, how to run and validate both applications, and how to deploy safely.

> **Handover snapshot: 25 November 2026.** The main website and Sanity Studio both passed their lint, TypeScript and production-build checks during this handover. Four website files had local, uncommitted edits at the time this README was prepared; see [Current handover state](#current-handover-state) before making or deploying further changes.

---

## 1. System architecture

The project contains two applications in one Git repository:

- **Website:** Next.js App Router application at the repository root.
- **Content editor:** Sanity Studio in `studio-rohith-website/`.

Both use the same Sanity project and `production` dataset. Editors manage documents and images in Studio; the website reads those documents through the Sanity Content API and loads image assets from Sanity's CDN. Website requests are deployed to Cloudflare through OpenNext.

### Architecture diagram

The diagram is written directly in this README using Mermaid. GitHub renders it as a visual diagram, so there is no separate image file to keep in sync.

```mermaid
flowchart TB
    subgraph PEOPLE[People]
        EDITOR[Site editor]
        VISITOR[Website visitor]
    end

    subgraph CLOUDFLARE[Website delivery]
        CF[Cloudflare Worker]
        OPENNEXT[OpenNext adapter]
        NEXT[Next.js App Router application]
        CF --> OPENNEXT --> NEXT
    end

    subgraph SITE[Website code in repository root]
        ROUTES[Routes: Home / Biography / Gallery / Videos / Contact]
        UI[Shared components: Header / Footer / Carousel / Form / YouTube player]
        CLIENT[Sanity client and GROQ queries]
        IMG[Sanity image URL builder]
        ROUTES --> UI
        ROUTES --> CLIENT
        ROUTES --> IMG
    end

    subgraph SANITY[Sanity project configured for production]
        STUDIO["Sanity Studio<br/>studio-rohith-website/"]
        DATA[(Content documents and image references)]
        API[Sanity Content API]
        CDN[Sanity image CDN\ncdn.sanity.io]
        STUDIO --> DATA
        DATA --> API
        DATA --> CDN
    end

    EDITOR --> STUDIO
    VISITOR --> CF
    OPENNEXT --> SITE
    CLIENT <--> API
    IMG --> CDN
    NEXT --> PAGE[Rendered website response]
    PAGE --> VISITOR
```

### Request and content flow

1. An editor updates Homepage, Biography, Video or Gallery documents in Sanity Studio.
2. Sanity stores the documents and image references in the `production` dataset.
3. Next.js page routes query the Sanity Content API using the client in `sanity/lib/client.ts`.
4. The image builder in `sanity/lib/image.ts` creates optimized CDN URLs for Sanity-hosted images.
5. OpenNext packages the Next.js application for the Cloudflare Worker, which serves the website to visitors.

The Contact page is currently code-managed. Its form builds a `mailto:` URL; it does not write submissions to Sanity or a server-side database.

### Main runtime responsibilities

| Layer | Responsibility | Location/configuration |
|---|---|---|
| Browser | Displays pages, navigation, carousel and contact form | `app/`, `components/` |
| Next.js | Route rendering, page composition, Sanity queries and image rendering | `app/`, `next.config.ts` |
| Sanity client | Connects website pages to the configured project and dataset | `sanity/env.ts`, `sanity/lib/client.ts` |
| Sanity image builder | Creates CDN image URLs and transformation parameters | `sanity/lib/image.ts` |
| Sanity Studio | Lets editors manage homepage, biography, videos and gallery documents | `studio-rohith-website/` |
| Sanity dataset | Stores published content and image references | Values configured in `studio-rohith-website/sanity.config.ts` |
| Cloudflare/OpenNext | Packages and runs the Next.js app as a Cloudflare Worker | `open-next.config.ts`, `wrangler.jsonc` |

---

## 2. Technology stack

### Website

- Next.js `16.4.5` using the App Router
- React `19.3.0`
- TypeScript
- Tailwind CSS `4.3.4`
- `next-sanity` for Sanity client access
- `@sanity/image-url` for image URL generation
- `@opennextjs/cloudflare` and Wrangler for Cloudflare deployment

### Sanity Studio

- Sanity Studio `6.24.x` in the checked-in package configuration
- React `19.x`
- TypeScript `~6.0`
- `@sanity/vision` for GROQ query exploration

Node.js `24.22.2` was used for the Studio validation during this handover. Use the same version when possible to reproduce the validated environment.

---

## 3. Repository structure

```text
musician-website/
│
├── app/                              # Next.js App Router pages and global CSS
│   ├── page.tsx                      # Homepage; reads homepage + featured video content
│   ├── biography/page.tsx            # Biography page; reads biography document
│   ├── gallery/page.tsx              # Gallery page; reads galleryImage documents
│   ├── videos/page.tsx               # Videos page; reads video documents
│   ├── contact/page.tsx              # Contact page
│   ├── layout.tsx                    # Root layout, metadata, header and footer
│   ├── globals.css                   # Theme tokens and global styles
│   ├── icon.svg                      # Website icon
│   └── robots.ts                     # Robots metadata route
│
├── components/                       # Shared and client-side UI
│   ├── site-header.tsx               # Desktop navigation + fold-down mobile menu
│   ├── site-footer.tsx               # Shared footer with the contact address
│   ├── page-title.tsx                # Title band at the top of every inner page
│   ├── keyboard-band.tsx             # Lazy-loads the 3D keyboard on the client
│   ├── keyboard-canvas.tsx           # three.js 88-key keyboard in the home hero
│   ├── depth.tsx                     # Pointer tracker that drives the CSS tilt effects
│   ├── performance-reel.tsx          # Homepage featured-video list
│   ├── video-stage.tsx               # Video frame: tilting still, then the YouTube player
│   ├── video-showcase.tsx            # Videos page: stage, filters and full list
│   ├── gallery-grid.tsx              # Justified photo rows + lightbox
│   ├── formatted-description.tsx     # Video description text and credits
│   └── contact-form.tsx              # Required contact fields + mailto submission
│
├── lib/
│   └── youtube.ts                    # YouTube URL parsing and title clean-up
│
├── sanity/                           # Website-side Sanity integration
│   ├── env.ts                        # Required project/dataset/API version values
│   ├── lib/
│   │   ├── client.ts                 # Sanity client
│   │   ├── image.ts                  # Sanity image URL builder
│   │   └── live.ts                   # Sanity Live Content API helper
│   ├── schemaTypes/
│   │   ├── homePage.ts               # Website-side homepage schema definition
│   │   └── index.ts                  # Website-side schema export
│   └── structure.ts                  # Sanity structure helper
│
├── studio-rohith-website/            # Separate Sanity Studio application
│   ├── sanity.config.ts               # Studio project, dataset and plugins
│   ├── sanity.cli.ts                  # CLI/deployment configuration
│   ├── schemaTypes/
│   │   ├── index.ts                  # Registers Studio document schemas
│   │   ├── homePage.ts               # Homepage fields
│   │   ├── biography.ts              # Biography fields
│   │   ├── video.ts                  # Video fields
│   │   └── galleryImage.ts           # Gallery photograph fields
│   ├── package.json
│   └── README.md                     # Sanity-generated starter README
│
├── next.config.ts                    # Next.js config; allows cdn.sanity.io images
├── open-next.config.ts               # OpenNext Cloudflare adapter config
├── wrangler.jsonc                    # Cloudflare Worker configuration
├── package.json                      # Website scripts and dependencies
└── README.md                         # This handover guide
```

Build output, dependencies and local environment files are intentionally omitted from this tree. Do not edit generated output under `studio-rohith-website/dist/` by hand.

---

## 4. Website routes

| URL | Page | Data source |
|---|---|---|
| `/` | Homepage | `homePage` document and `video` documents selected for the homepage carousel |
| `/biography` | Biography | First `biography` document |
| `/gallery` | Gallery | All `galleryImage` documents with an image, ordered by `displayOrder` and creation date |
| `/videos` | Videos | Up to four `video` documents not marked for the homepage carousel |
| `/contact` | Contact | Static page content and client-side mailto form |

The shared header and footer are mounted in `app/layout.tsx`, so changes to them affect every route.

---

## 5. Sanity content model

### Project configuration

| Setting | Value |
|---|---|
| Sanity project ID | Configured in Studio; see `studio-rohith-website/sanity.config.ts` |
| Dataset | Configured in Studio; see `studio-rohith-website/sanity.config.ts` |
| Website API version fallback | `2026-11-04` |
| Image host allowed by Next.js | `cdn.sanity.io` |

The website reads the project ID and dataset from environment variables. The Studio currently has the same project ID and dataset configured in its local config files.

### Registered Studio document types

The active Studio schema registry is `studio-rohith-website/schemaTypes/index.ts`.

#### `homePage` — one document expected

Fields registered in the Studio:

- `heroImage` — required hero photograph, with hotspot support
- `heroImageAlt` — hero image alternative text
- `imageBelowHero` — secondary homepage image, required by the Studio schema
- `imageBelowHeroAlt` — secondary image alternative text
- `featuredPostTitle` — publication title
- `featuredPostImage` — publication image
- `featuredPostImageAlt` — publication image alternative text
- `featuredPostDescription` — publication description
- `featuredPostUrl` — publication URL

The homepage query also reads selected `video` documents where `featuredOnHomepage == true` and orders them by `displayOrder`.

#### `biography` — one document expected

- `introduction` — short introduction field (currently not selected by the page query)
- `fullBiography` — full biography text; paragraphs are split on newlines by the page
- `artistImage` — artist photograph, with hotspot support
- `artistImageAlt` — photograph alternative text

The Biography page currently reads `fullBiography`, `artistImage` and `artistImageAlt`.

#### `video` — multiple documents

- `title` — required
- `youtubeUrl` — required
- `description`
- `displayOrder`
- `featuredOnHomepage` — controls whether the video is shown in the homepage carousel or the Videos page

The Homepage selects documents with `featuredOnHomepage == true`. The Videos page selects documents where that field is not true, sorts by `displayOrder`, and takes the first four.

#### `galleryImage` — multiple documents

- `image` — required photograph, with hotspot support
- `caption`
- `displayOrder`

The Gallery page reads documents with a defined image, sorting by `displayOrder` ascending and then `_createdAt` descending.

### How to add or update content safely

1. Start the Studio locally (instructions below) and open the `production` dataset.
2. Edit the existing Homepage or Biography document rather than creating a second singleton document.
3. For a gallery photograph, create one `Gallery Images` document, upload/select the image, add a concise caption if needed, and set its display order.
4. For a video, add the YouTube URL and title, set its display order, and choose whether it belongs in the homepage carousel.
5. Preview the website after publishing. Check image crop/hotspot, alternative text, ordering and mobile display.
6. Do not delete old image documents/assets until the replacement is visible on the website and the team has confirmed the old asset is no longer needed.

**Image presentation note:** the Gallery uses a consistent 4:5 frame with `object-contain`. Frames are the same size, but full source photographs retain their original proportions; portrait and landscape images may therefore have different amounts of empty space inside the frame. The Biography currently uses `object-cover`, so inspect its crop after changing the source image.

### Important schema maintenance note

There are two schema locations in this repository:

- The Studio actually registers schemas from `studio-rohith-website/schemaTypes/`.
- The website-side `sanity/schemaTypes/` currently contains only a smaller `homePage` definition.

The root website-side homepage schema is not the Studio's schema registry and does not currently mirror every field used by the Studio and Homepage query. Treat `studio-rohith-website/schemaTypes/` as the active editor schema. Before changing or consolidating either location, check imports and the deployed Studio configuration. Do not remove fields or document types simply because they appear unused in one file; check the GROQ queries and existing published documents first.

---

## 6. Sanity integration and data flow

The website-side integration is split into three small modules:

- `sanity/env.ts` validates the required project ID and dataset and sets the API version fallback.
- `sanity/lib/client.ts` creates the `next-sanity` client with CDN reads enabled (`useCdn: true`).
- `sanity/lib/image.ts` creates image URLs using `@sanity/image-url`.

Page queries are currently defined in their respective route files rather than in a central query directory. When changing a field name in Studio, search all website queries before changing the schema.

`sanity/lib/live.ts` exports `sanityFetch` and `SanityLive`, but the root layout currently does not render `SanityLive`; the page files shown in this handover use `client.fetch`. Do not assume the Live Content API is wired into the rendered layout without checking its use.

---

## 7. Local development setup

### Prerequisites

- Node.js and npm. Node `24.22.2` was used for the validated handover checks.
- Git access to the project repository.
- Access to the Sanity project and its `production` dataset for content-dependent pages.
- Cloudflare access for deployment.

### Clone and install

```bash
git clone https://github.com/varada-kl/rohith-website.git
cd rohith-website
npm install
```

Create a root `.env.local` file with the two required public configuration values:

```dotenv
NEXT_PUBLIC_SANITY_PROJECT_ID=your-sanity-project-id
NEXT_PUBLIC_SANITY_DATASET=your-sanity-dataset
```

`NEXT_PUBLIC_SANITY_API_VERSION` is optional. If omitted, the website uses the fallback `2026-11-04` defined in `sanity/env.ts`. If you need to override it, add `NEXT_PUBLIC_SANITY_API_VERSION=YYYY-MM-DD` to `.env.local`.

These values identify the Sanity project, dataset and API version; they are not authentication credentials. The `NEXT_PUBLIC_` prefix means Next.js may expose them in the browser bundle, so **never put private API tokens, passwords or secrets in these variables**. Keep `.env.local` out of Git. The actual project ID and dataset are already configured in `studio-rohith-website/sanity.config.ts` and `studio-rohith-website/sanity.cli.ts`; use those as the source of truth when setting up a local environment.

### Secrets and access credentials

- The current website Sanity client uses CDN-backed reads (`useCdn: true`) and does not configure a Sanity API token in the inspected client code. Do not add a token unless a specific authenticated server-side use case requires one.
- Sanity write access is controlled through Sanity account sign-in and project roles in the Studio; do not put editor credentials in the repository.
- Cloudflare deployment authentication should be provided by the developer's Wrangler login or the configured CI/deployment integration. Never commit Cloudflare API tokens or account credentials.
- If a future server-only secret is genuinely required, store it as a non-`NEXT_PUBLIC_` environment variable in the appropriate local/deployment secret store, and access it only from server-side code.
- Commit `.env.example` only with variable names and harmless placeholders. Never commit `.env.local` or real credential values.

### Run the website

```bash
npm run dev
```

The Next.js development server normally runs at `http://localhost:3000`.

### Run Sanity Studio

In a second terminal:

```bash
cd studio-rohith-website
npm install
npm run dev
```

The Sanity CLI normally serves Studio at `http://localhost:3333`.

The Studio's `sanity.config.ts` and `sanity.cli.ts` contain the project's configured ID and dataset. Confirm the intended dataset before editing live content.

---

## 8. Validation commands

Run all three checks before committing website changes.

### Main website

From the repository root:

```bash
npm run lint && npx tsc --noEmit && npm run build
```

### Sanity Studio

From `studio-rohith-website/`:

```bash
nvm use 24.22.2
npx eslint . && npx tsc --noEmit && npm run build
```

The Studio `package.json` does not define a `lint` script, which is why ESLint is invoked directly.

A successful build verifies compilation and static generation, but it does not replace a browser review. Check the homepage, every route, responsive navigation, form interactions, YouTube embeds and Sanity images locally.

---

## 9. Deployment

### Website: Cloudflare via OpenNext

Relevant configuration:

- `open-next.config.ts` — OpenNext Cloudflare adapter
- `wrangler.jsonc` — Worker name, entry point, compatibility date/flags and assets binding
- `package.json` — preview and deploy scripts

Useful commands from the repository root:

```bash
# Build and preview the Cloudflare Worker locally
npm run preview

# Build and deploy through Wrangler
npm run deploy
```

`npm run deploy` runs `opennextjs-cloudflare build` followed by `opennextjs-cloudflare deploy`.

The GitHub repository is `varada-kl/rohith-website`, with the working branch `main`. During this project, Cloudflare sometimes needed a new empty Git commit to retrigger a Git-connected deployment after the code commit was pushed. Use that only when the normal Git-connected build has not triggered; it is not a substitute for checking the deployment result.

### Studio: Sanity hosting

From `studio-rohith-website/`:

```bash
npm run build
npm run deploy
```

`npm run deploy` invokes `sanity deploy`. This is separate from the Cloudflare website deployment. Do not deploy the Studio merely because the website has changed; deploy it when Studio code/schema/config changes are intended and validated.

### Safe release sequence

1. Review `git status` and `git diff`.
2. Run website lint, TypeScript and production build.
3. Run Studio lint, TypeScript and production build if Studio changes are involved or as required by the release checklist.
4. Test all affected routes and responsive states locally.
5. Commit only intended files.
6. Push to `main`.
7. Confirm the Cloudflare deployment is successful in the Cloudflare dashboard.
8. Open the live website and verify the changed pages.

Never report a deployment as successful based only on `git push`; verify the Cloudflare deployment status and live result.

---

## 10. Design and implementation notes

- The palette comes from the piano: ebony (`#0a0a0b`), ivory (`#ece6d8`) and felt red (`#b5231c`). Sections alternate between the `tone-ebony` and `tone-ivory` classes in `app/globals.css`; each class sets `--bg`, `--fg`, `--muted`, `--rule` and `--accent`, and everything inside reads those through the Tailwind colours `bg`, `fg`, `muted`, `rule` and `accent`. Use those instead of hard-coded hex values so a block works on either tone.
- Two typefaces are loaded in `app/layout.tsx` through `next/font/google`: League Gothic for names, titles and labels (`.display`, `.label`) and Newsreader for text.
- Shared width and gutter values are CSS variables in `app/globals.css` (`--page-max` and `--gutter`), applied by the `.wrap` class.
- The home hero ends on a three.js keyboard (`components/keyboard-canvas.tsx`). It is loaded only on the client, pauses when off screen or when the tab is hidden, plays the opening of Bach's Prelude in C by itself, and presses the key under the pointer. With `prefers-reduced-motion` it stays still until touched. If WebGL is unavailable the band collapses to a red rule.
- `components/depth.tsx` writes the pointer position into the CSS variables `--px` and `--py`. The classes `.tilt-body`, `.tilt-pop`, `.tilt-shadow`, `.paper` and `.hero-photo` turn those into the tilt and parallax effects. They are switched off for touch screens and for reduced motion.
- Buttons use `.key-btn` (a slab with a lip that shortens when pressed) and secondary links use `.arrow-link`.
- `SiteHeader` is a client component because the mobile menu uses React state. Desktop navigation starts at the `md` breakpoint; below it a Menu button opens a full-height panel.
- The homepage featured list advances by itself until the visitor picks a video or presses play. The timer is the CSS animation on the red line under the current title (`.reel-timer`).
- The contact form uses HTML `required` fields for Name, Email, Subject and Message. Email also uses `type="email"` browser validation.
- Contact form submission currently builds a `mailto:` URL for `rohith.thepianist@gmail.com`. It relies on the visitor having an email application configured; it is not a server-backed form submission.

---

## 11. Current handover state

Snapshot based on the repository output shared on **25 November 2026**:

### Most recent pushed commits

- `fd72014` — `refine homepage and remove visual dividers`
- `b84c8ce` — `Trigger Cloudflare deployment` (empty trigger commit)

The Cloudflare deployment triggered by `b84c8ce` still needs to be confirmed in the dashboard/live site; a successful push alone is not deployment confirmation.

### Release candidate changes

The final website handover release includes:

- `README.md` — complete developer documentation and Mermaid architecture diagram.
- `app/contact/page.tsx` — Contact page spacing, heading and social-link refinements.
- `app/globals.css` — decorative divider suppression with exceptions for useful form borders and focus states.
- `components/contact-form.tsx` — vertically stacked Name and Email fields; all four fields remain mandatory.
- `components/site-header.tsx` — responsive mobile hamburger navigation; desktop navigation retained.
- `components/treble-clef-icon.tsx` — enlarged gold treble clef (68 × 56 px by default; 76 × 64 px at the `md` breakpoint).
- `studio-rohith-website/README.md` — removal of the default Sanity starter documentation. No Studio source files or schemas were changed.

The baseline before this final release was `b84c8ce`. Check Git history and the Cloudflare dashboard to identify and verify the final release commit and deployment.

### Validation completed

Both applications passed the following checks during the handover:

| Application | ESLint | TypeScript | Production build |
|---|---|---|---|
| Website | Passed | Passed | Passed |
| Sanity Studio | Passed | Passed | Passed |

The Studio build displayed non-blocking notices that local `sanity` and `@sanity/vision` versions were `6.24.0` while the auto-update runtime was `6.25.0`, and that no `appId` was configured. The build completed. Do not blindly run dependency upgrades or add an `appId` without reviewing the Studio deployment setup.

### Remaining work / next developer checklist

- [ ] Review the latest local diff and commit the four pending website files if they are still the only intended changes.
- [ ] Test the mobile hamburger menu at phone widths, including opening, closing and following each route.
- [ ] Check the treble clef size in the real header at mobile and desktop widths.
- [ ] Check Contact page spacing, Name/Email vertical layout, required validation and `mailto:` behavior.
- [x] Restore useful Contact form borders while keeping decorative section dividers removed.
- [ ] Review Biography photo crop and verify it begins alongside the heading and extends to the last biography line.
- [ ] Verify the current Homepage and Biography replacement photos and the old photos' Gallery entries; avoid duplicate Gallery documents.
- [ ] Verify Gallery ordering, captions and consistent 4:5 presentation with full images visible.
- [ ] Check the previous Cloudflare deployment and deploy the final Contact/header changes after review.
- [ ] Sanity Studio cleanup is intentionally deferred; no Studio source/schema cleanup should be undertaken without checking existing published documents and page queries.

---

## 12. Rules for the next developer

1. **Inspect before editing.** Read the route, component, query and schema involved before changing anything.
2. **Keep changes targeted.** Do not reformat or redesign unrelated pages as part of a small fix.
3. **Preserve Sanity content.** Never delete a document, schema field or image asset until its usage in queries and published data is understood.
4. **Keep schemas and queries aligned.** Search for every use of a field before renaming or removing it.
5. **Do not hardcode managed content.** Homepage, biography, videos and gallery content should continue to come from Sanity.
6. **Do not commit secrets.** Keep `.env.local`, API tokens and credentials out of Git.
7. **Validate before deployment.** Run lint, TypeScript and production builds, then check the actual browser experience.
8. **Verify deployments.** A successful commit or push is not proof that Cloudflare has deployed the site.
9. **Avoid scope creep.** Do not add pages, content types, libraries or features unless they are explicitly needed and approved.

---

## Project links

- Website: https://rohithvaradarajan.com
- GitHub: https://github.com/varada-kl/rohith-website
- Sanity project configuration: see `studio-rohith-website/sanity.config.ts` and `sanity.cli.ts`
- Contact email configured on the website: `rohith.thepianist@gmail.com`
