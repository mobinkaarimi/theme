# Secret Home

Persian RTL storefront for kitchenware and household products. The static design phase includes the homepage, a functional product listing, product detail pages, cart/checkout/order-result previews, a phone-authentication UI preview, and public mock account, order, address, and profile pages. It uses HTML, Vite, Tailwind CSS v4, strict TypeScript, local Morabba fonts, and vanilla Embla Carousel 8.6.0. No frontend framework, page builder, or backend is installed.

## Local development

Use Node.js `^20.19.0 || >=22.12.0` and npm.

```sh
npm ci
npm run dev
```

Development normally runs at `http://localhost:5173`. Imported data/templates are watched by Vite; changing a centralized record updates the generated preview automatically.

Pages: `/` is the homepage; `/products/` is the product listing; `/products/{product-slug}/` is a product detail page; `/cart/` and `/checkout/` are the cart and checkout previews. All support direct navigation in development and production. Serve `dist/` using a static host with directory-index support. The default asset base is `/`; a deployment below a subdirectory needs the corresponding Vite `base` setting.

`/login/` is the phone login/registration preview. The global Header account icon links to this route with its existing appearance.

Public account previews: `/my-account/`, `/my-account/orders/`, and `/my-account/orders/{order-id}/`. Detail pages currently exist for IDs **1001–1007**, for example `/my-account/orders/1001/`. Direct access does not require the authentication preview or create a session.

Address/profile previews: `/my-account/addresses/`, `/my-account/addresses/new/`, `/my-account/addresses/{address-id}/edit/`, and `/my-account/profile/`. Edit routes currently exist for address IDs **1** and **2**. All changes remain on the current page; they do not update the seeded account, checkout, or other pages.

Order-result previews also support direct navigation: `/order-result/success/`, `/order-result/failed/`, `/order-result/cancelled/`, `/order-result/pending/`, and `/order-result/order-cancelled/`. These are static examples, not trusted payment confirmations.

When validation is explicitly requested:

```sh
npm run typecheck
npm run build
npm run preview
```

Production output is in `dist/`; preview normally uses port 4173. Deploy the generated output rather than opening source HTML directly. Production pages do not require a running Vite server or Node.js process. Lint/test scripts are not configured. Follow the default manual-review/testing policy in `AGENTS.md`; the homepage audit documents a previous, explicitly authorized validation run. The product listing, detail, cart, checkout, order-result, authentication, and account implementations have not undergone automated validation.

## Architecture

```text
index.html, products/**/index.html, cart/index.html, checkout/index.html, login/index.html,
order-result/*/index.html, my-account/**/index.html
                                 HTML entry placeholders, expanded before Vite processes HTML
vite.config.ts                   Tailwind integration, HTML transform, multi-page build inputs
src/pages/index.ts               Static page registration, metadata, entries, active navigation
src/pages/home.ts                Homepage section order and composition
src/pages/products.ts            Product listing composition
src/pages/product-detail.ts      One product detail renderer and category-based related selection
src/pages/cart.ts                Cart composition and initial mock total
src/pages/checkout.ts            Checkout form, seeded order summary, initial preview totals
src/pages/order-result.ts        One composition for every result status
src/pages/login.ts               Shared authentication panel composition
src/pages/account.ts             Dashboard, orders, addresses/editor, and profile compositions
src/components/layout/           One shared document shell, Header, ShopLayout, AccountLayout
src/components/home/             Hero rendering and native RTL slider controls
src/components/category/         Category card, section, navigation, details enhancement
src/components/product/          ProductCard, ProductCarousel, ProductGrid, filters, range, sorting
                                 ProductGallery, ProductSummary, ProductOptions, ProductPrice,
                                 ProductDescription
src/components/article/          ArticleCard, ArticleCarousel, ArticleGrid
src/components/cart/             CartItem, CartSummary, CouponForm, EmptyCart
src/components/checkout/         Shipping/payment choices and OrderSummary
src/components/order/            Shared result, item list, totals, status labels/badges, order list/detail
src/components/account/          Dashboard, AddressCard/List/Editor, and ProfileForm
src/components/auth/             Build-rendered authentication panel and step forms
src/components/common/           SectionHeading, carousel foundation/controller/controls,
                                 IconButton, Breadcrumb, FormField, AddressForm, SummaryTotal,
                                 Native Persian validation/errors, HTML escaping, Persian formatting
src/data/                        Canonical records, attributes, page collections, mock cart references
src/features/product-listing/    Pure filtering/order, query-state conversion, DOM enhancement
src/features/product-detail/     Shared gallery selection, pure variation resolution/prices,
                                 page-local variation preview controller
src/features/cart/               Page-local preview interactions and shared mock total calculation
src/features/checkout/           Native validation enhancement, shipping updates, preview arithmetic
src/features/auth/               Isolated demo-code timing/checks and page-local preview controller
src/features/account/            Address-list controls and nonpersisting form previews
src/features/order/              Shared preview-only payment-retry eligibility
src/types/                       Shared data contracts
src/styles/                      Tokens, fonts, shared cards/carousels, scoped behavior
src/main.ts                      DOM interaction initialization only
src/products.ts                  Listing interactions only; no homepage/Embla initialization
src/product-detail.ts            Gallery, variation preview, and shared carousel initialization
src/cart.ts                      Cart preview initialization only
src/checkout.ts                  Checkout preview initialization only
src/login.ts                     Phone authentication preview initialization only
src/account.ts                   Address/profile preview initialization only
src/styles/forms.css             Reusable form controls; loaded by checkout and address/profile pages
src/styles/auth.css              Shared form styles plus single-input OTP segmentation
public/assets/                   Supplied SVGs, images, fonts, edge-tab mask
```

The flow is **mock records → page collections → page composition → reusable HTML components**. All HTML entries use the same document renderer and global Header. Vite renders essential content into actual HTML documents, with page composition outside its configuration. Browser JavaScript enhances existing elements; it does not fetch or render product/article records. `%BASE_URL%` asset/navigation references also work on nested page URLs.

Page script entries are optional. Order-result pages use native links and build-rendered content without loading an interaction entry or the mock catalog in browser JavaScript.

## Editing content

- Products: edit `src/data/products.ts`. Each record owns a unique numeric ID, unique slug, explicit `simple`/`variable` type, title, primary image/alt text, optional additional `gallery` images, short `description`, paragraph array `fullDescription`, categories, brand/material IDs, color IDs, and mock sales count. Simple records declare a toman price; variable records declare attribute options and explicit variations with stable IDs, option IDs, prices, preview availability, and an optional image. Their numeric catalog `price` derives from the minimum variation price. `url` is derived from the slug and shared by ProductCard and page registration. All pages consume these same canonical records. Category labels/destinations reference `src/data/categories.ts`; its stable IDs also serve as category slugs.
- Product attributes: edit `src/data/product-attributes.ts` for stable IDs and Persian labels. Color definitions also supply swatches; detail-page size definitions supply small/medium/large options. Variable records resolve their option IDs through these shared definitions at build time. `src/data/shop.ts` continues deriving color/brand/material filters from the canonical catalog; size remains a detail-page choice. Brand/material are single values; colors can contain multiple values. No inventory or WooCommerce rules are reproduced.
- Articles: edit `src/data/articles.ts`. Each record owns its title, excerpt, destination, and image reference. Replace a temporary image with a local asset's `src`, `alt`, `width`, and `height`; no component/style change is needed.
- Homepage selections/order: edit ID lists in `src/data/homepage.ts`. Collections reference canonical records instead of copying them. Unknown record/category IDs fail explicitly.
- Hero/navigation: edit `src/data/hero-slides.ts` and `src/data/navigation.ts`.
- Cart preview: edit `mockCart` in `src/data/cart.ts`. Each entry contains only its cart item ID, an existing product ID, and quantity. Build-time resolution supplies the original product object; unknown product IDs fail explicitly. Product content and pricing remain in `src/data/products.ts`.
- Checkout preview: edit `src/data/checkout.ts` for shipping/payment options, default IDs, sample fees, and an optional fixed mock discount amount (zero by default). It references no separate product dataset and contains no customer values.
- Orders: `src/data/orders.ts` owns the seven canonical mock orders, their dates, recipient snapshots, and detail destinations. The five result scenarios reference the same objects as the account list. Their seeded checkout snapshots regenerate at build time; the two older completed/refunded fixtures have explicitly recorded historical item titles, unit prices, shipping fees, and discounts. Status-specific result headings/messages/actions remain separate in `src/data/order-result-statuses.ts`.
- Authentication preview: edit `src/data/auth.ts` for the public six-digit demo code, expiry, resend delay, mock loading delay, and whether to show first-time profile completion. These settings are demonstration content, not security controls or user/account records.
- Account preview: `src/data/account.ts` owns the clearly fictional customer, two typed addresses, sidebar/shortcut destinations, and a date-sorted collection of that customer's canonical orders. Synthetic mobile values (`09000000000`/`09000000001`), an `.invalid` email, fictional streets, and sample postal codes identify demonstration data. Existing order-recipient snapshots remain independent, with masked phones and `DEMO-TRACK-*` tracking numbers. None comes from login/checkout/account form inputs. Address edit URLs derive from stable address IDs; adding another record also requires its `my-account/addresses/{id}/edit/index.html` document-marker entry.

Shop collections and available price bounds live in `src/data/shop.ts`. The initial catalog is sorted cheapest-first. The shop keeps its four articles independently of filtering. The homepage selects eight products and six articles by ID in `src/data/homepage.ts`.

## Product listing preview

`src/pages/products.ts` composes ShopLayout, CategoryNavigation, ProductFilters/PriceRangeFilter, ProductSortBar, ProductGrid, and ArticleGrid. Both grids render the existing global cards. The sidebar is on the right at desktop widths; narrower layouts stack it above the content. Container queries reduce grid columns according to available content width, independently of carousel breakpoints. The global 1200px header is preserved.

The build emits all eight distinct products, initially cheapest-first. ProductGrid exposes only IDs, category IDs, numeric price, attribute IDs, and sales count on existing list elements. The page-specific controller reads that metadata, hides nonmatching elements, and reorders the same nodes; full records, descriptions, images, articles, and card templates are not imported by the browser entry.

- Different filter groups combine with AND; multiple values within a group combine with OR. Category, price, color, brand, and material all combine.
- `price` sorts ascending price; `popularity` sorts descending mock sales count. Numeric ID breaks ties deterministically. Canonical arrays/records are never mutated.
- Variable products retain the same numeric listing projection: price filtering/sorting uses their minimum defined variation price, and color filtering uses the parent's listed colors. Filters do not resolve a specific purchasable combination or check its availability. Cards show the full defined price range, including unavailable variations.
- Native RTL range inputs share a track, retain keyboard operation, and clamp against each other. Bounds and step derive from catalog prices, keeping every product price selectable. Labels and accessible values use the same Persian formatting as ProductCard.
- URLs use `category`, repeated `color`, `brand`, `material`, `min_price`, `max_price`, and `orderby=popularity`. Defaults are omitted. Comma-separated attribute values are also accepted. Unknown IDs are ignored; prices are clamped/snapped to catalog increments and reversed bounds are normalized. Unrelated query parameters are preserved.
- Changes update browser history; a range drag creates one entry, with subsequent movements replacing it. Refresh, shared links, and Back/Forward restore selections. This is temporary static-preview state, not the final WooCommerce query contract.
- Empty results display a Persian message and reset action; reset restores all products and cheapest-first ordering. A live status announces the actual result count. Articles remain outside the filtered collection.

Without JavaScript, the initial catalog, article cards, and navigation remain HTML. Filter/sort controls stay disabled and a Persian notice explains that interactive filtering requires JavaScript. Category query links are enhanced in the browser; this static host does not execute category queries on the server.

## Product detail preview

Every existing product has a detail page, including `/products/shengya-three-size-strainers/` (the reference product) and `/products/ribbed-glass-salt-shakers/`. ProductCard image/title links point to these destinations on the homepage, listing, and related carousels.

`src/pages/index.ts` derives detail-page registration, metadata, and build inputs from the canonical products. `products/{slug}/index.html` files contain only the shared `<!-- page-document -->` marker; they are Vite entry points, not separate templates. For a new product or a changed slug, add/rename that marker file to match. The single renderer in `src/pages/product-detail.ts` composes the overview, description, and related carousel using the existing document shell. No client-side router or browser catalog rendering is involved.

ProductGallery accepts an ID, accessible label, and image collection. The primary image is followed by the record's optional `gallery` entries, then any additional variation image references. To add real alternate photography, change only the product/variation image records (`src`, `alt`, `width`, `height`). The image area stays reserved, photos use `object-fit: contain`, desktop thumbnails sit on the right, and narrow layouts place them underneath. Native thumbnail buttons and variation selection share `selectGalleryImage`, updating the existing image and thumbnail selected state; border transitions respect reduced motion. A single-image gallery shows one disabled, selected thumbnail. With JavaScript disabled the primary image remains visible and thumbnail controls stay disabled.

Only one photograph per original product is available. Product 1 therefore temporarily uses three additional references to its primary photo to demonstrate the reference's four thumbnail positions. These are explicitly labeled as temporary in their image descriptions; they are not alternate views, and selecting them currently changes selection state while showing the same photograph. Product 7 has one additional variation-labeled reference to the shared colander photo, exercising optional-image selection without claiming to show its actual color/size. Other products use a single-image gallery. No image files were duplicated or downloaded; accurate variation photography is still missing.

ProductSummary uses the shared ProductPrice/Persian formatters, existing button classes, canonical category links, and a reusable Breadcrumb. The breadcrumb includes the shop, the first assigned category, and the current product; other assigned categories are not presented as a fictional hierarchy. ProductDescription renders escaped paragraphs inside a full-width cream section with the existing 1200px container. Simple products keep their existing appearance and inert add button. Variable products add ProductOptions within the same summary and detail renderer.

Related selection is a simple build-time category match against the canonical catalog, excluding the current product. It supplies the existing ProductCarousel, ProductCard, SectionHeading, carousel styles, controls, breakpoints, and Embla controller. It displays only actual matches; the reference product currently has one related record. Fewer than four matches leave unused desktop positions, with controls disabled when all cards fit. No filler records or recommendation system were added.

## Variable product previews

| Existing route | Mock choices |
|---|---|
| `/products/shengya-fine-mesh-tea-strainer/` | Size only; small/medium available at different prices, large unavailable; IDs 501–503. |
| `/products/pasabahce-glass-pepper-shaker/` | Color only; clear/gray with different prices; IDs 601–602. |
| `/products/unique-compact-kitchen-colander/` | Color and size; available options, unavailable black/large and gray/medium, and no gray/large record; IDs 701–705. Option 701 has a clearly labeled shared-photo placeholder. |

Products 1–4 and 8 are simple. The homepage includes both simple and variable products, while the seeded cart contains products 1 and 4. The global ProductCard is still shared by the homepage, listing, and related carousels. Variable cards use ProductPrice to show a price/range and a native **انتخاب گزینه‌ها** detail link. Simple card markup, button appearance, and hover behavior remain intact. Ranges include all defined mock variation prices, regardless of availability; equal prices display once.

ProductOptions renders native required radio groups for colors/sizes between the description and purchase action. Each color has a visible Persian label and radio indicator in addition to its swatch; checked borders/backgrounds and native keyboard/focus behavior communicate selection. Nothing is selected automatically. Missing choices, invalid option IDs, nonexistent combinations, and explicitly unavailable variations have distinct Persian messages. Only a complete, available, exact match enables the preview add button; clicking it announces that no cart/order changed. Reset clears choices, restores the price range and primary image, and returns focus to the first option.

`src/features/product-detail/variations.ts` owns pure exact-match resolution and price-range helpers. `variation-preview.ts` enhances existing HTML using only this product's escaped, build-rendered configuration; it imports no catalog or mock records and creates no essential content. Price/status updates use live regions. An optional variation image selects its existing gallery thumbnail; choices without an image restore the primary image. Without JavaScript, the price range/content/links remain visible and variation controls/purchase remain disabled with an explanatory notice.

All option/price/availability behavior is temporary and page-local. It does not persist selections, synchronize the cart/checkout, validate real stock, determine server prices, or purchase anything. The seeded cart continues containing only simple products; selecting a variation does not add a cart record. WooCommerce will replace this controller and own production variation matching, pricing, availability, and server-side add-to-cart validation. No new routes, templates, dependencies, backend integration, or automated validation were added for this task.

## Cart preview

`/cart/` uses the same page registry, document shell, and Header. The existing header cart icon is now a native link to this page on every implemented page; its appearance and static badge are preserved. No header quantity synchronization is implemented.

`src/pages/cart.ts` composes CartItem rows, CartSummary, CouponForm, and EmptyCart. The two initial records reference products 1 and 4 with quantity one, using their canonical images, titles, prices, and detail URLs. The list sits on the right and the summary on the left at desktop widths; narrower layouts stack them. `src/styles/cart.css` contains only cart row geometry and visibility rules; existing tokens, containers, button transitions, and Persian formatting supply the shared appearance.

`src/features/cart/preview-total.ts` calculates the sum of unit price × quantity for both initial rendering and browser updates. The browser entry imports no product/mock-cart dataset. Its temporary controller reads only unit prices, quantities, and existing title text from the rendered rows, increments quantities, removes complete rows, and updates the total. A compact quantity label appears when a row quantity exceeds one, and an empty state links to `/products/` after the last removal. Changes are announced and focus moves to a remaining remove control or the empty heading.

All preview state belongs to the current page and resets from the mock collection on reload. There is no global store, storage, cookie, session, or connection to ProductCard/ProductSummary add buttons. Canonical records remain unchanged. Without JavaScript, the initial rows, links, and total remain readable; quantity/remove controls and the coupon field stay disabled. The payment action is a native link to `/checkout/` and also works without JavaScript.

The coupon disclosure starts open and uses native `details`/`summary`, the supplied arrow asset, and a reduced-motion-aware chevron transition. Submitting the coupon form only explains that codes are not applied in this preview. The cart total and checkout final amount use the same SummaryTotal presentation primitive. No real coupon validation, discounts, shipping calculations, taxes, stock checks, or payment behavior is implemented.

## Checkout preview

`/checkout/` uses the existing shared document/Header, multi-page registration, and build-time rendering. `src/pages/checkout.ts` composes the reusable AddressForm, shipping/payment choices, optional order notes, and OrderSummary. The layout uses the shared container with forms on the right and a cream summary on the left; it stacks on smaller screens. There is no dedicated checkout design reference, so existing typography, borders, cream panels, buttons, and spacing guide this initial implementation.

The order always uses the seeded records in `src/data/cart.ts` and their canonical products. Page-local quantity/removal changes on `/cart/` are intentionally not synchronized; a visible notice explains this on checkout. An empty seeded collection reuses EmptyCart. There is no second product dataset or global cart persistence.

`src/data/checkout.ts` supplies two sample shipping options and default online bank payment. Shipping fees are fixed mock values, independent of the address. The existing cart subtotal helper and `src/features/checkout/preview-total.ts` keep initial and updated totals consistent. Changing the shipping radio updates its cost and the final amount using rendered numeric metadata. A fixed mock discount is shown only when positive and is capped at the product subtotal; no coupon rules are evaluated. The browser does not import the product catalog, cart records, or checkout configuration.

AddressForm is a fragment without its own form/submit behavior, shared by checkout and account address editors with separate ID prefixes. Optional typed `values` and `heading` support seeded edit forms without changing checkout defaults. FormField escapes initial input/textarea values, and `src/styles/forms.css` provides shared labels, required/optional states, controls, hints, and error presentation. Province and city are free-text fields with address autocomplete, not a separate geographic dataset. Email/order notes are optional; mobile and postal patterns accept Western, Persian, and Arabic digits. Native constraint validation and `reportValidity()` are enhanced with Persian messages and inline accessible errors.

All checkout controls start inside a disabled fieldset, and the final action is a disabled `type="button"`, not a native submit button. The controller installs submission prevention before enabling controls; without JavaScript the form remains disabled with an explanatory notice. After native validation succeeds, the action navigates to the fixed `/order-result/success/` preview URL. Customer values and shipping selections are not serialized, sent in requests, put in URLs, logged, or stored by the application. No order, payment request, bank-card field, or authentication is created. The terms link stays `#` and is labeled as a preview placeholder until its page exists.

The result uses the default seeded shipping method and amount, even when a different mock shipping method was selected in the form. Checkout and result notices state this limitation explicitly. Navigation demonstrates the static flow; it does not transfer a cart session, customer data, or verified payment state.

## Order-result previews

| Route | Mock scenario and next action |
|---|---|
| `/order-result/success/` | Successful payment; summary and a native link to `/my-account/orders/1001/`. Fulfillment remains incomplete. |
| `/order-result/failed/` | Failed payment attempt; retry link returns to `/checkout/`. |
| `/order-result/cancelled/` | Cancelled payment attempt; the order stays active and retry returns to `/checkout/`. |
| `/order-result/pending/` | Payment result unknown; details link to `/my-account/orders/1004/` and shop return, with an explicit instruction not to pay again. No retry action. |
| `/order-result/order-cancelled/` | The order itself is cancelled and unpaid; return to the seeded cart rather than retrying the cancelled order. |

`src/pages/order-result.ts` passes a typed record and presentation configuration to one `renderOrderResult` implementation. The five HTML files contain only the existing document marker; page registration derives their metadata and render calls from the status configuration. All pages reuse the Header, containers, Morabba typography, cream surfaces, button styles, Persian amount formatting, and SummaryTotal. OrderItems is also shared with checkout. Status icons are small inline SVGs because suitable supplied icons were unavailable; semantic success/failure/pending tokens add restrained colors without changing existing brand tokens.

Each result example references its corresponding canonical mock order and shares the seeded item snapshot. Item snapshots retain canonical product IDs plus the displayed title, image reference, product URL, quantity, unit price, and line total. The five result fixtures still regenerate their financial snapshot from checkout defaults at build time. Their recipient data is explicitly fictional and never copied from form values. Payment status, order cancellation, and fulfillment are separate typed fields; all five payment-result examples remain unfulfilled, including successful payment. Other result states also include a direct order-details link, while eligible failed/cancelled payment attempts retain their checkout retry action.

The route, heading, number, and displayed status are demonstration data, not proof of an order or bank transaction. No result page verifies a transaction, polls a gateway, reads customer data from query parameters, creates orders, or persists status. All result pages work without JavaScript. Production payment/order status must instead come from verified server-side WooCommerce data.

## Phone authentication preview

`/login/` renders one centered cream AuthPanel with phone entry, code verification, first-time name completion, and a final preview-completion state. All steps are built into HTML; the page-local controller switches existing sections and disables inactive controls. It reuses FormField, the checkout form styles, shared Persian validation/error helpers, Morabba typography, and existing buttons. Without JavaScript, the first step remains visible with disabled controls and an explanatory notice; no form can submit entered data.

The public demo OTP is **`123456`**, also displayed in the panel. Any validly formatted phone number can enter the demo. By default, a correct code opens the first/last-name step; `requireProfileCompletion: false` in `src/data/auth.ts` demonstrates the returning-user path without profile entry. No phone-based account lookup occurs. Both successful paths clear the inputs and navigate to the fixed `/my-account/` public preview without adding values to its URL. The completion panel retains a native account link as a fallback. No authenticated session or actual account is created, and the dashboard always shows its fictional seeded customer.

The code input is one native text field with `inputmode="numeric"`, `autocomplete="one-time-code"`, a six-character limit, and segmented CSS styling. Paste, text selection, and arrow keys remain native. Western, Persian, and Arabic digits are accepted; digit conversion retains the caret/selection. Invalid phones, incorrect six-digit codes, and expired codes show Persian inline errors. First and last names are required only in the new-user preview.

`src/features/auth/demo-otp.ts` isolates the temporary public-code comparison and timing arithmetic. Digit normalization is shared with account forms through `src/components/common/format.ts`. The default code lifetime is **120 seconds**, resend cooldown **30 seconds**, and visual loading delay **450ms**. Resending starts fresh demonstration deadlines with the same public code. Countdown values use absolute deadlines so delayed background-tab ticks do not extend the configured lifetime; per-second changes are not announced by the live region. Forms show loading text, `aria-busy`, and disabled controls during the mock delay. Resend availability, expiry, errors, and step changes have accessible announcements and focus handling.

Phone/name/code values exist only in the active page's form controls; the code step shows a masked phone label. Phone/code values are cleared after successful code verification, and all fields are cleared after completion or before navigation, including the page-hide cleanup used for BFCache. Timers are also cancelled on navigation. No SMS, external service, account creation, customer-data request, authentication cookie, local/session storage, persisted phone number, or real secure session is implemented. Application code never serializes input values into URLs or a request. Native browser autocomplete may supply values, but the application does not save them.

This module is disposable UI preview behavior, not an authentication engine. Its account navigation is a demonstration link, not an authorization boundary.

## Account and order management preview

`src/pages/account.ts` composes all account pages with one AccountLayout. The shared document still owns the single global Header. AccountLayout uses the existing 1200px container, right-hand navigation, flexible content, cream panels, thin borders, rounded corners, and warm active states. Parent navigation uses `aria-current="location"` on order details and address editors, and `page` on each section's own route. Narrow layouts stack the sidebar above the content. Dashboard/order pages require no browser interaction entry; only address/profile pages load `src/account.ts`.

The dashboard displays a welcome message, fictional phone/email, latest order status, section shortcuts, and the latest three orders. The reusable OrderList renders all orders in an accessible table with local horizontal scrolling on narrow screens and an empty-orders presentation when supplied an empty collection. Dates use the Persian calendar with deterministic UTC date-only formatting. Address/profile destinations are connected in both sidebar navigation and dashboard shortcuts. Logout remains a noninteractive preview placeholder because there is no session to end.

All seven detail pages use one OrderDetail renderer, canonical order records, and shared OrderItems/OrderTotals/OrderStatus presentation also used by result pages. They show order/date, separate order/payment/fulfillment states, products/quantities, financial amounts, fictional recipient/address, payment method, and tracking snapshots when available. Tracking codes are selectable sample text, not carrier links or API lookups.

The mock order states cover pending payment, processing, completed, cancelled, failed, and refunded. Orders **1006** and **1007** are historical examples whose recorded amounts stay fixed when current product prices change; only their product media/navigation resolve against canonical products. These snapshots intentionally retain historical titles/prices rather than duplicating the full product catalog. They represent delivered orders, including the refunded example; a refund does not rewrite delivery history. The first five records remain the existing seeded payment-result scenarios.

`src/features/order/preview-actions.ts` permits a retry link only for unfulfilled orders in pending-payment/failed state whose payment is unpaid/failed/cancelled. Current eligible examples are **1002** and **1003**. Pending verification (**1004**), paid/completed, cancelled, and refunded orders have no retry action. Retry only opens the existing seeded `/checkout/` preview; it does not resume a real transaction, carry an order's amount/ID, or change any order. No cancellation/refund buttons, shipment tracking APIs, payment requests, cookies, or persistent order state were added.

Every account page visibly identifies itself as a public fictional preview. The customer ID used to select the mock collection is a build-time data relationship, not access control. The header account icon continues to open `/login/`; result pages and successful demo authentication provide direct account navigation. For another account order/ID, add the corresponding `my-account/orders/{id}/index.html` document-marker entry; the registry derives its content and metadata from the canonical order URL.

## Account address and profile previews

AddressList renders reusable AddressCards from centralized `accountAddresses`. Cards show recipient, fictional phone, province/city, full address, building, postal code, default indicator, and edit/remove actions. A native radio group selects the default for this page only. Removal uses one native confirmation dialog with cancel/Escape support and focus restoration. Removing the default selects the first remaining address locally; removing every card shows the empty-address state. The add-address link remains available. Reloading renders the seeded records again; no list change reaches another page or modifies the mock data.

The new and edit routes use one AddressEditor and the existing AddressForm, FormField, form styles, and Persian validation helpers. New forms start blank; edit forms receive the matching fictional record at build time. An optional checkbox previews the default choice. Saving validates required fields, mobile format, postal code, and optional email, then announces that nothing was stored. New/edited addresses do not appear in the separate list or checkout; no global account store was introduced.

ProfileForm uses the same fields/styles for first name, last name, mobile, and optional email. A changed phone is compared with the seeded value after digit normalization and visibly marked as requiring future OTP verification. Saving never verifies a number or updates the customer shown on the dashboard. The synthetic initial number is also explicitly unverified.

The page-local controllers enhance existing build-rendered markup. Form controls/save actions remain disabled without JavaScript; submit prevention is installed before enabling them. Validation feedback uses inline Persian errors and live status messages. Form values reset to fictional defaults on page hide. The application does not transmit, log, serialize into URLs, or persist input values; native browser autocomplete is separate. List changes affect only existing DOM nodes and may remain in that document when restored from browser history. No customer API, real authentication, address verification, SMS/OTP flow, storage, or WordPress integration is implemented.

## Reusing cards and carousels

`renderProductCard(product)` and `renderArticleCard(article)` accept typed records without carousel-specific widths, wrappers, mock imports, or browser rendering. Use them directly in a parent grid or other server-rendered collection. Current card titles use `h3` beneath section `h2` headings.

```ts
renderProductCarousel({ id: 'popular-products', products, heading: 'محصولات پرطرفدار' });
renderArticleCarousel({ id: 'latest-articles', articles, heading: 'آخرین نوشته' });
```

Use a unique ID for every carousel. Both compositions share HTML wrappers, responsive sizing, control markup, and one Embla initializer. Controls are disabled when all slides fit. Direction is RTL, alignment is start, navigation advances one slide, and looping/autoplay are disabled. Repeated initialization is guarded per instance. Reduced-motion preferences disable CSS transitions and make programmatic navigation immediate.

Homepage controls sit at the viewport edges, with an inner content maximum of 1200px. Cards use four columns at available carousel widths of at least 1216px, three at 928px, two at 656px, and one below that. Each slide includes its gutters in the measured width. At the start of an overflowing RTL carousel, the left arrow advances and the right arrow is disabled. Native horizontal scrolling remains available without JavaScript.

## Design and assets

Shared colors, card radius, and the default 3:2 image ratio live in `src/styles/main.css`. Single-card carousels use a 5:3 product frame and a 2:1 article frame. Below 64rem, the leading product image enlarges on initialization and after Embla settles. Moving again cancels the pending enlargement. Desktop products retain hover and focus enlargement. Article images stay at a fixed scale.

Below 64rem, the centered header logo pairs with a fixed bottom navigation bar. The bar has a continuous background. Its SVG cutout, accent circle and icon share a fractional position on the five-column RTL grid. For a same-origin View Transition, the outgoing page saves the history entry key, column and icon index in a one-use `sessionStorage` record. The incoming page reads it before first paint and resumes motion without overlapping page snapshots. Reduced motion, blocked storage and unsupported browsers use the rendered selection. All links work without JavaScript. The homepage also synchronizes the category fragment.

The hero crops the sides of the original panorama on phones. Categories show six items in two columns below 48rem and ten in five columns from 48rem up. One native disclosure reveals the remaining links.

All original assets are preserved. Regular 400, Medium 500, and SemiBold 600 Morabba faces use `font-display: swap`. Only Medium is preloaded for the visible header. Other supplied weights remain available without unnecessary loading.

Remaining content limits:

- One hero image; hero arrows remain visible and disabled until another slide exists.
- Products 1–4 use the supplied corresponding photography. Products 5–8 temporarily reuse existing images as representative placeholders: tea strainer (5) → `product-1.png`, pepper shaker (6) → `product-2.png`, compact colander (7) → `product-3.png`, tea tray (8) → `product-4.png`. Their alt text identifies the temporary images; no files were duplicated. These images do not establish the final product/brand photography. Lifestyle product photography is unavailable.
- All six mock articles temporarily reference the existing kitchenware banner until editorial photography is supplied.
- Fourteen category icons; a separate Pyrex icon is still absent. No substitute was invented.
- Article, terms, and secondary navigation URLs remain `#` placeholders. Home, shop, category, all eight product details, cart, checkout, all five order-result previews, login, and account dashboard/order/address/profile pages have actual destinations. Account logout remains a clearly marked noninteractive placeholder. Production commerce/authentication and search behavior remain unimplemented.

## WordPress direction

Keep Vite, Tailwind, and TypeScript as development tools. Replace build-time records/rendering with classic PHP templates and native WordPress/WooCommerce data during that phase. Preserve markup, classes, tokens, and interaction data attributes so compiled frontend code can enhance PHP-rendered HTML.

Use native menus/posts/taxonomies and WooCommerce prices, stock, variations, cart, checkout, and validation. Administrators will then update content without editing TypeScript or rebuilding frontend assets. Configure Vite manifest/enqueue integration and PHP source detection for Tailwind during that phase; no backend integration or custom commerce engine is implemented now.

For the shop, replace `src/data/shop.ts` and the temporary listing controller/query state with native WooCommerce archive queries, taxonomy/attribute filters, price filtering, and catalog ordering. Keep the shared card/grid/sidebar markup as PHP template parts. The production catalog must be queried on the server rather than downloaded into browser memory. Stable product IDs/slugs and the existing destination contract allow listing/detail templates to share one real product source.

For product details, map the page renderer, gallery, summary, description, and breadcrumb to native WooCommerce single-product templates/data. Replace the temporary category matcher with WooCommerce related-product selection, replace the variation preview resolver/controller with native WooCommerce variation behavior, and use native purchase forms with server-side validation. WooCommerce must supply trusted prices and availability. Keep the existing carousel/gallery presentation; no production variation, inventory, or cart engine is implemented here.

For the cart, replace `src/data/cart.ts` and the entire page-local preview controller/total helper with the native WooCommerce cart session, item operations, totals, coupon handling, and checkout URL. Convert the current components to presentation template parts while preserving native forms, hooks, nonces, validation, pricing, and session behavior. Client-side preview totals are not production commerce logic.

For checkout, preserve the reusable address/field/summary presentation while replacing mock methods, totals, validation ownership, and the preview action with native WooCommerce checkout behavior in that authorized phase. Production order creation and customer-data handling belong to native server-side forms and validation, not the current browser preview.

For order results, replace static route-to-example selection and build-time mock snapshots with authorized WooCommerce order data and verified server-side payment status. Keep the shared result presentation and the distinction between payment, cancellation, and fulfillment; a client route or navigation event must never establish payment success.

Future SMS delivery, OTP generation/verification, account creation/lookup, abuse controls, and authenticated sessions belong in a custom WordPress plugin independent of the theme. Keep theme components responsible for presentation, replace the entire demo-code/countdown controller with the plugin's authorized server-side flow, and connect the implemented account route at that time. No plugin or backend authentication is installed here.

For accounts, replace the seeded customer/order relationship and page-local address/profile previews with authenticated, authorized WordPress/WooCommerce customer queries, native address/profile storage, and order snapshots. Actual order access, payment retries, cancellation/refunds, address changes, and profile changes must be validated server-side in that phase; neither these public preview URLs nor their customer IDs provide authorization. Phone changes require verified OTP through the future independent plugin. Keep AccountLayout, AddressForm, and shared account/order presentation as reusable template parts.

See [the architecture audit](docs/architecture-audit.md) for findings, migration mapping, validation, build sizes, and screenshots.
