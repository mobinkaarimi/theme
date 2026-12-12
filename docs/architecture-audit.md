# Secret Home — Homepage implementation and architecture audit

Reviewed 9 December 2026. Scope: the five supplied homepage sections, shared card/carousel infrastructure, source/data architecture, production output, and Chrome browser review. This is a static-preview assessment, not a claim that commerce/backend functionality is production-ready.

## A. Implementation summary

- Added independent ArticleCard and ArticleCarousel renderers: semantic articles, image/title links, single-line title ellipsis, two-line excerpts, and full-width read-more anchors. Featured images cover consistent 3:2 frames without product-style enlargement.
- Added four distinct Persian article records. All use the existing banner as an approved temporary cover; actual editorial photographs remain missing.
- Extracted one carousel renderer, Embla controller, and responsive stylesheet. Product/article compositions supply card markup and collection data only. HeroSlider stays on its native scroller; its controls and behavior were not redesigned.
- Preserved control markup, icon, mask, colors, 48×160px control boxes, and 24×12px icon dimensions. Computed styling matches across hero, product, and article controls.
- Unified card radius (18px), cream surface, muted text, warm accent, button states, 300ms transitions, and focus treatment. Product default borders are delicate dark brown; hover borders and permanent article borders use the warm accent.
- Fixed a browser-confirmed product-media defect: intrinsic portrait image height could override the aspect-ratio frame. Images now sit within the reserved frame, retaining `object-fit: contain`, 90% width, and unclipped image-only enlargement. Information/footer geometry stays stable.
- Made the category background full-width while retaining nested 1400px/1200px content limits, existing icons/order, two initial rows, disclosure animation, and the original bottom curve.
- Added shared SectionHeading and exact headings: `دسته‌بندی‌ها`, `محصولات پرطرفدار`, `آخرین نوشته`. Card titles use `h3` below section `h2` headings; one visually hidden `h1` remains.
- Added four/three/two/one-card layouts based on available carousel width. Control lanes remain outside cards; gutters protect hover/focus overflow. Narrow product footers wrap only when needed.
- Contained browser-confirmed narrow header overflow in a local horizontal scroller. The approved desktop layout, dimensions, and assets remain intact; no mobile menu/header redesign was introduced.

Main file changes: added `src/components/article/`, shared carousel/heading modules in `src/components/common/`, article/image types, canonical article data and homepage selections, `src/pages/home.ts`, and shared card/carousel styles. Updated ProductCard/ProductCarousel, CategorySection, header overflow containment, entry/config composition, and README. The obsolete product-only Embla controller was replaced by the shared controller.

## B. Architecture findings

### Verified findings

Dependencies flow from records/types into `src/pages/home.ts`, which composes reusable HTML components. `vite.config.ts` coordinates the document shell instead of containing the homepage layout. Browser entry code imports interaction modules only.

Each card has one implementation and imports no mock collection. ProductCarousel and ArticleCarousel accept records and delegate wrappers/controls to `common/carousel.ts`. Embla initialization, RTL settings, navigation states, event subscriptions, reduced-motion options, and resize behavior have one implementation in `common/carousel-controller.ts`.

There is no frontend framework, extra carousel plugin, browser mock-data fetch, commerce engine, or shared mutable carousel state. Every carousel has a unique ID and initialization guard. Destroy handling removes its navigation/keyboard listeners and guard. Calling initialization three times still advances one slide.

Tailwind remains the primary layout/styling mechanism. Complete class names appear literally in templates, including conditional alternatives. Custom CSS is limited to shared card states, carousel geometry/responsiveness, existing decorative masks, and interaction behavior. Tokens now describe shared cards/containers rather than product-only values reused elsewhere.

Strict TypeScript describes content contracts, renderer inputs, nullable DOM queries, and Embla options. No new `any`, runtime UI abstraction, inheritance system, or presentation classes in mock records were introduced. Files remain organized by responsibility rather than by individual homepage collections.

Text/string attributes pass through `escapeHtml`. Carousel HTML comes from trusted card renderers. This suits controlled local records; `escapeHtml` is not a URL sanitizer or a replacement for contextual server-side escaping when WordPress content is introduced.

### Evidence limits

This includes source inspection, production-build inspection, and Chrome checks. It is not a security certification, Safari/Firefox certification, or complete assistive-technology audit. No Lighthouse score is claimed.

## C. Technology recommendation

**Keep the stack with the targeted improvements implemented here.** A framework migration or removing TypeScript would add work without resolving a current problem.

| Question | Repository-based assessment |
|---|---|
| Does TypeScript add value? | Yes: shared content contracts, renderer inputs, DOM nullability, and Embla options are checked without shipping a TypeScript runtime. |
| Is it used appropriately? | Yes: focused render functions, data modules, and interaction controllers; no application framework or parallel store engine. |
| Would HTML/CSS be simpler anywhere? | Native details already owns category semantics. CSS owns hover, truncation, sizing, and transitions. TypeScript enhances disclosure motion/navigation; essential content is generated HTML. |
| Does build-time rendering help PHP conversion? | It separates presentation/data and creates portable markup. Renderers still require deliberate PHP conversion; they are static authoring tools, not a permanent WordPress runtime. |
| Is the frontend unnecessarily JS-dependent? | Essential content and native category disclosure work without JS. Embla adds navigation/dragging; native horizontal scrolling is the fallback. |
| What reaches the browser? | Static HTML, generated CSS, and compiled interactions plus Embla. No browser TypeScript compiler or mock record modules are required. |
| Are runtime dependencies excessive? | No. Embla 8.6.0 core is the only declared runtime dependency and serves both content carousels. |
| Can markup become PHP template parts? | Yes, without a UI-framework rewrite. Preserve classes/DOM contracts; replace record lookup, rendering, asset URLs, and escaping. |
| Can Vite/Tailwind stay? | Yes as development/CI tools producing assets for PHP to enqueue. Production WordPress must not depend on Node/Vite servers. |
| Is there a simpler equivalent architecture? | Duplicated handwritten cards would weaken reuse; a template library/framework adds another layer. These small renderers suffice until PHP replaces them. |

Vite supports manifest-based integration with traditional backends. Enable that during PHP integration as a targeted build/enqueue change. [Vite backend integration](https://vite.dev/guide/backend-integration.html)

## D. Mock data assessment

Canonical records live in `src/data/products.ts`, `articles.ts`, `categories.ts`, `hero-slides.ts`, and `navigation.ts`. `src/data/homepage.ts` selects product/article IDs in display order, reusing original objects. Unknown collection/category IDs now fail explicitly instead of silently losing content.

Update product title/price/description/image in its record; update article title/excerpt/URL/image in its record. Replacing a temporary cover needs only a local asset/reference plus dimensions/alt text. Add collections by selecting existing IDs and composing another uniquely identified carousel; cards/data need no duplication.

A temporary article-title edit verified automatic development-page updates. Its original file was restored byte-for-byte; no test record/code remains in the project.

The browser entry imports no record modules. Representative product/article text, product image paths, and data module markers were absent from compiled JS. Mock content intentionally appears in generated HTML rather than as another browser dataset.

Published static preview content still requires a rebuild when changed. After PHP integration, WordPress/WooCommerce queries replace mock files, so administrator content changes will not require editing TypeScript, rebuilding frontend assets, or changing templates. UI/class changes still require the normal asset build.

## E. WordPress migration readiness

| Current piece | Future classic-theme responsibility |
|---|---|
| Header | Shared header template with WordPress navigation |
| HeroSlider | Homepage template part with managed slide data |
| CategoryCard / CategorySection | WooCommerce terms and category icon metadata |
| ProductCard | Product template part using native WooCommerce data/hooks |
| ProductCarousel | Product-query collection composition |
| ArticleCard | Post template part using WordPress post/media fields |
| ArticleCarousel | WordPress post-query collection composition |
| Carousel wrapper/controls | Shared PHP presentation with existing data attributes |
| DOM controllers/styles | Reusable compiled frontend assets |

Reusable directly: visual markup, RTL layout, tokens, assets, CSS states, carousel geometry, and DOM-based interactions. Convert TS renderers/static composition to PHP. Replace `%BASE_URL%` references with theme asset URLs; enqueue hashed assets through a Vite manifest integration.

Tailwind must scan PHP template locations, with complete class names discoverable rather than fragments assembled dynamically. [Tailwind source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files)

Price/stock, simple versus variable product actions, variation selection, cart, checkout, and validation belong to WooCommerce. The numeric toman preview model and inert buttons are not production commerce contracts. Preserve hooks and prefer focused hooks/filters to broad overrides. [WooCommerce classic theme handbook](https://developer.woocommerce.com/docs/theming/theme-development/classic-theme-developer-handbook/)

Migration is not zero-work: native forms/actions, WooCommerce data/escaping, currency formatting, image sizing, menus, query composition, and enqueue integration remain phase-specific work. No PHP/backend abstraction was introduced prematurely.

## F. Issues and recommendations

### Critical

No unresolved critical issue was identified within the reviewed static homepage scope. That does not imply a functioning shop; backend/commerce work is intentionally absent.

### Important

| Finding / location | Impact | Status / next action |
|---|---|---|
| ProductCard relied on intrinsic image height | Different media areas, excessive height, misaligned content | Fixed with a reserved 3:2 frame and contained image; all four media heights match. |
| CategorySection background constrained to 1400px | White bands on large displays | Fixed: full-width dark section wraps constrained content. |
| Product carousel forced four slides at all widths | Narrow cards and potential footer collisions | Fixed with container-query counts, control lanes, hover gutters, and footer wrapping. |
| Adding articles would duplicate carousel infrastructure | Diverging navigation/sizing/accessibility | Fixed with one renderer, controller, and stylesheet. |
| Desktop header extended page width at 390px | Horizontal document overflow | Fixed with local header scrolling; desktop layout retained. Designed mobile header remains outside scope. |
| Product export coupled records to homepage selection | Content reuse required copying or changing ownership | Fixed with canonical records and ID-based collections. |
| Editorial photos absent | Photography differs from reference | Unresolved by design: approved banner reused for four distinct records. Supply photos and update data fields. |
| Four product assets and fourteen category icons | No fifth desktop product slide; Pyrex icon missing | Correct disabled navigation and existing category set retained. Add authentic assets/records when available. |
| URLs are placeholders; commerce buttons are inert | Preview is not a complete navigable shop | Expected static-phase limitation. Integrate actual destinations/native behavior in authorized phases. |

### Optional improvements

- Use appropriately sized image variants when editorial photos arrive. Future WordPress image APIs can supply responsive sources. The largest existing product PNG is approximately 257KiB; originals were not removed/recompressed/replaced.
- Review Safari/Firefox and assistive technologies before release. Current measured browser evidence is Chrome only.
- Establish a reviewed version-control baseline when authorized: source files are currently untracked. No commit, push, deployment, or destructive operation was performed.

## G. Validation results

### Build/source

- `npm run typecheck`: passed.
- `npm run build`: passed after in-scope media/overflow corrections, without warnings/errors.
- Existing lint/tests: none configured; none were invented or installed.
- Dependencies: unchanged; no package/plugin added in this task.
- `AGENTS.md` testing policy was not modified; this was the explicitly authorized milestone validation.

| Generated asset | Bytes | Gzip bytes |
|---|---:|---:|
| `dist/index.html` | 24,924 | 3,896 |
| `dist/assets/index-CDNO8I5b.css` | 16,232 | 4,476 |
| `dist/assets/index-my9_gki_.js` | 21,045 | 8,239 |

Sizes exclude separately requested images/fonts. Gzip was measured from these files at compression level 6; rounded console estimates can differ slightly.

### Browser evidence

Chrome used the actual production preview plus the existing dev server for data-update/repeated-initialization checks.

| Width | Products visible | Articles visible | Page overflow |
|---:|---:|---:|---|
| 1920px | 4 | 4 | None |
| 1440px | 4 | 4 | None |
| 1280px | 4 | 4 | None |
| 1024px | 3 | 3 | None |
| 768px | 2 | 2 | None |
| 390px | 1 | 1 | None |
| 320px | 1 | 1 | None |

Verified equal card/media heights, title/excerpt truncation, footer bounds, full-width categories, native category keyboard expansion/collapse, hidden-link tab exclusion, hover at both viewport edges, stable card/content geometry, independent button hover, visible focus, RTL navigation, mouse dragging, keyboard arrows, resize clamping, independent instances, and repeated initialization.

With JavaScript disabled, all four products/articles, section headings, native disclosure, and native horizontal carousel scrolling remained usable. Reduced-motion checks found zero-duration CSS transitions, immediate programmatic navigation, and no disclosure animation.

All 31 existing public design assets loaded; SVGs parsed and all six WOFF2 fonts decoded. Three declared font faces loaded. Collected production-page console/page errors and failed HTTP responses: zero. Muted card text against cream measured approximately **4.63:1** contrast; this is targeted evidence, not certification of every color combination.

No layout-shift entries were recorded during controlled page loads. This is not a Lighthouse score or field Core Web Vitals result. No production traffic, slow-network, or full performance benchmark was measured.

Desktop navigation correctly stays disabled with four visible records. Navigation/dragging was exercised using those real records at smaller widths. No artificial record remains in source data; the data-update probe was restored.

### Screenshots/evidence

Temporary artifacts are outside the repository in `/tmp/secret-home-homepage-audit/`:

- `homepage-1920.png`, `homepage-1440.png`, `homepage-1280.png`: final desktop full-page views.
- `homepage-expanded-1920.png`: expanded categories.
- `products-hover-1440.png`, `product-hover-focus-1440.png`: hover/focus review.
- `products-1024.png`, `products-768.png`, `products-390.png`: narrower product carousels.
- `articles-1024.png`, `articles-768.png`, `articles-390.png`: narrower article carousels.
- `validation.json`: browser results.
- `build-audit.json`: sizes/runtime-data checks.

Remaining visual limits: missing editorial photos/Pyrex icon, one hero image, and no supplied mobile header/hero/category redesign. Responsive carousels were completed without inventing those other layouts.

## H. Final project assessment

This architecture is suitable for continued static design work and a later lightweight classic WordPress/WooCommerce theme. Keep TypeScript for typed authoring/interactions, keep content server/build rendered, and keep WordPress migration focused on the data/rendering boundary. The important current layout/reuse defects were corrected without changing the stack or approved controls.

Continue approving supplied UI and replacing placeholder assets. Do not treat this preview as a finished shop or make mock files the production source of truth. Remaining production work belongs to native PHP/WordPress/WooCommerce integration and release-specific review.
