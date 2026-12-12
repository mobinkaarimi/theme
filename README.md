# Secret Home

Persian RTL storefront for kitchenware and household products. The static design phase includes the desktop header, hero, expandable categories, popular products, and latest articles. It uses HTML, Vite, Tailwind CSS v4, strict TypeScript, local Morabba fonts, and vanilla Embla Carousel 8.6.0. No frontend framework, page builder, or backend is installed.

## Local development

Use Node.js `^20.19.0 || >=22.12.0` and npm.

```sh
npm ci
npm run dev
```

Development normally runs at `http://localhost:5173`. Imported data/templates are watched by Vite; changing a centralized record updates the generated preview automatically.

When validation is explicitly requested:

```sh
npm run typecheck
npm run build
npm run preview
```

Production output is in `dist/`; preview normally uses port 4173. Deploy the generated output rather than opening source HTML directly. Production pages do not require a running Vite server or Node.js process. Lint/test scripts are not configured. Follow the default manual-review/testing policy in `AGENTS.md`; this milestone's comprehensive validation was a task-specific exception.

## Architecture

```text
index.html                       Document shell and build-time placeholders
vite.config.ts                   Tailwind integration and HTML composition
src/pages/home.ts                Homepage section order and composition
src/components/layout/           Shared header
src/components/home/             Hero rendering and native RTL slider controls
src/components/category/         Category card, section, details enhancement
src/components/product/          Independent ProductCard and ProductCarousel
src/components/article/          Independent ArticleCard and ArticleCarousel
src/components/common/           SectionHeading, carousel foundation/controller/controls,
                                 IconButton, HTML escaping
src/data/                        Canonical mock records and homepage collections
src/types/                       Shared data contracts
src/styles/                      Tokens, fonts, shared cards/carousels, scoped behavior
src/main.ts                      DOM interaction initialization only
public/assets/                   Supplied SVGs, images, fonts, edge-tab mask
```

The flow is **mock records → homepage collections → page composition → reusable HTML components**. Vite renders essential content into HTML. Browser JavaScript enhances interactions; it does not fetch or render product/article records.

## Editing content

- Products: edit `src/data/products.ts`. Prices are numeric toman values; ProductCard applies Persian digit/thousands formatting. Product category labels reference `src/data/categories.ts`.
- Articles: edit `src/data/articles.ts`. Each record owns its title, excerpt, destination, and image reference. Replace a temporary image with a local asset's `src`, `alt`, `width`, and `height`; no component/style change is needed.
- Homepage selections/order: edit ID lists in `src/data/homepage.ts`. Collections reference canonical records instead of copying them. Unknown record/category IDs fail explicitly.
- Hero/navigation: edit `src/data/hero-slides.ts` and `src/data/navigation.ts`.

For another collection, add an exported selection in `src/data/homepage.ts` using `selectRecords`, then compose it in a page. Reuse an existing record ID wherever that record is needed.

## Reusing cards and carousels

`renderProductCard(product)` and `renderArticleCard(article)` accept typed records without carousel-specific widths, wrappers, mock imports, or browser rendering. Use them directly in a parent grid or other server-rendered collection. Current card titles use `h3` beneath section `h2` headings.

```ts
renderProductCarousel({ id: 'popular-products', products, heading: 'محصولات پرطرفدار' });
renderArticleCarousel({ id: 'latest-articles', articles, heading: 'آخرین نوشته' });
```

Use a unique ID for every carousel. Both compositions share HTML wrappers, responsive sizing, control markup, and one Embla initializer. Controls are disabled when all slides fit. Direction is RTL, alignment is start, navigation advances one slide, and looping/autoplay are disabled. Repeated initialization is guarded per instance. Reduced-motion preferences disable CSS transitions and make programmatic navigation immediate.

The outer maximum is 1400px and inner maximum is 1200px. Cards use four columns at available carousel widths of at least 1216px, three at 928px, two at 656px, and one below that. Calculations reserve the unchanged 48px controls, 16px slide gutters, and product hover space. Narrow product footers can wrap to avoid collisions. Native horizontal scrolling remains available without JavaScript.

## Design and assets

Colors, card radius, and image ratio are centralized in `src/styles/main.css`. Product borders use a delicate dark brown and become warm brown on hover/focus; article borders remain warm brown. Both cards share cream surfaces, readable muted text, and button/focus transitions. Product images start at 90% width in consistent 3:2 frames and enlarge without moving card content. Article images cover a 3:2 frame and do not enlarge.

The approved header and hero retain their desktop layout. Local header scrolling contains overflow on very narrow screens; this is a fallback, not a new mobile header. Categories retain their five-column desktop composition, ten initially visible items, and native expand/collapse. Their background spans the full page; nested 1400px/1200px containers constrain only content. The original bottom curve remains connected to the section edge.

All original assets are preserved. Regular 400, Medium 500, and SemiBold 600 Morabba faces use `font-display: swap`. Only Medium is preloaded for the visible header. Other supplied weights remain available without unnecessary loading.

Remaining content limits:

- One hero image; hero arrows remain visible and disabled until another slide exists.
- Four distinct products; desktop navigation correctly has no extra scroll range. Navigation works with these records at smaller widths.
- Four distinct mock articles, but no supplied editorial photos. As approved, all four temporarily reference the existing kitchenware banner. No images were downloaded or duplicated.
- Fourteen category icons; a separate Pyrex icon is still absent. No substitute was invented.
- Product/article/category/secondary navigation URLs remain `#` placeholders. Cart/account/search business behavior is outside the static phase.

## WordPress direction

Keep Vite, Tailwind, and TypeScript as development tools. Replace build-time records/rendering with classic PHP templates and native WordPress/WooCommerce data during that phase. Preserve markup, classes, tokens, and interaction data attributes so compiled frontend code can enhance PHP-rendered HTML.

Use native menus/posts/taxonomies and WooCommerce prices, stock, variations, cart, checkout, and validation. Administrators will then update content without editing TypeScript or rebuilding frontend assets. Configure Vite manifest/enqueue integration and PHP source detection for Tailwind during that phase; no backend integration or custom commerce engine is implemented now.

See [the architecture audit](docs/architecture-audit.md) for findings, migration mapping, validation, build sizes, and screenshots.
