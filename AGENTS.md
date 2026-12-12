# AGENTS.md — Secret Home

## 1. Project Overview

Secret Home is a custom Persian e-commerce website focused on kitchenware and household products.

The project follows a static-first development approach. The frontend will initially be implemented using HTML, Tailwind CSS, TypeScript, and centralized mock data.

Once the UI is reviewed and approved, it will be converted into a custom classic WordPress theme integrated with WooCommerce.

The primary goals are:

- Clean and readable code
- Maintainable and scalable architecture
- Reusable components
- Minimal dependencies
- High performance
- Design accuracy
- Full control over the frontend
- Easy future WordPress and WooCommerce integration

## 2. Technology Stack

- HTML5
- Tailwind CSS v4
- Vanilla TypeScript
- Vite
- npm
- Git

Future integration:

- PHP
- WordPress
- WooCommerce
- Custom WordPress plugins when necessary

Do not introduce React, Next.js, Vue, Bootstrap, jQuery, or other frontend frameworks unless explicitly requested.

Do not introduce unnecessary third-party dependencies.

## 3. Core Engineering Principles

Always follow:

- DRY — Don't Repeat Yourself
- KISS — Keep It Simple
- YAGNI — You Aren't Gonna Need It
- Separation of Concerns
- Single Responsibility Principle
- Component-based architecture
- Consistent naming conventions
- Performance-first development

Avoid:

- Overengineering
- Premature abstractions
- Duplicate markup
- Duplicate styling
- Duplicate business logic
- Unnecessary wrapper elements
- Magic numbers
- Hardcoded business data inside components
- Unnecessary dependencies
- Large files with unrelated responsibilities

Prefer simple, readable, and explicit solutions over clever or unnecessarily complex implementations.

## 4. Project Architecture

Maintain a modular project structure organized by responsibility.

Preferred directories:

- `public/assets/svg/`
- `public/assets/fonts/`
- `public/assets/images/`
- `src/components/layout/`
- `src/components/common/`
- `src/components/product/`
- `src/components/article/`
- `src/components/category/`
- `src/data/`
- `src/types/`
- `src/styles/`

Keep the existing architecture consistent as the project grows.

Create new directories and files only when they serve an actual purpose.

Do not create empty modules or speculative abstractions for future requirements.

Do not restructure existing working code without a clear technical reason.

## 5. Reusable Components

All shared UI elements must have a single source of truth.

Before implementing a new component, check whether an existing component can be reused or extended.

Expected shared components include:

- Header
- Footer
- Container
- Button
- IconButton
- ProductCard
- ArticleCard
- CategoryCard
- SectionHeading
- Badge
- Breadcrumb
- Pagination

These components should only be implemented when required by an approved design or task.

### ProductCard

ProductCard must have a single reusable implementation across:

- Homepage
- Product listing pages
- Product category pages
- Related products
- Search results
- Promotional product sections

Do not create separate product card implementations for individual pages.

Page-specific differences should be handled through component data or meaningful variants.

### ArticleCard

ArticleCard must have a single reusable implementation across:

- Homepage
- Blog listing pages
- Related articles
- Search results

### Category Components

Category components must consume centralized category data and use the supplied SVG assets.

Do not duplicate category names, icon mappings, or category markup across different sections.

### Component Guidelines

- Keep components independent of page-specific data.
- Separate presentation from data sources.
- Keep component interfaces simple and predictable.
- Prefer composition over duplication.
- Do not create variants without an actual requirement.
- Avoid unnecessary client-side rendering.
- Prefer semantic HTML and build-time reuse for static markup where practical.
- Keep component markup compatible with future PHP template parts.

## 6. Tailwind CSS Guidelines

Use Tailwind CSS as the primary styling solution.

- Use the official Tailwind CSS Vite integration.
- Generate production CSS during the build process.
- Never use the Tailwind CDN.
- Use semantic theme tokens for shared design values.
- Prefer existing Tailwind utilities over unnecessary custom CSS.
- Use arbitrary values only when required by the design.
- Extract recurring design values into shared tokens.
- Avoid excessive use of `@apply`.
- Avoid excessive inline styles.
- Avoid unnecessary `!important` declarations.
- Keep custom CSS modular and minimal.
- Use a consistent container and spacing strategy.

Do not create a custom CSS framework on top of Tailwind.

Do not construct Tailwind class names dynamically in ways that prevent Tailwind from detecting them during the build process.

## 7. Design System

Maintain a centralized design system based on the actual approved designs.

Design tokens may include:

- Colors
- Typography
- Font weights
- Font sizes
- Line heights
- Spacing
- Border radius
- Container widths
- Breakpoints
- Shadows
- Transitions
- Z-index values

The confirmed header background color is:

`#FDF7F1`

Define reusable semantic tokens instead of repeating raw values throughout the project.

Do not invent a design system before receiving the corresponding designs.

Extend the design system incrementally as new designs are provided.

## 8. Design Implementation Rules

The designer-provided reference images are the primary source of truth for visual implementation.

- Match the reference design as closely as possible.
- Preserve typography, proportions, alignment, spacing, and hierarchy.
- Do not redesign existing UI elements.
- Do not introduce decorative elements that are not present in the reference.
- Do not invent colors, shadows, gradients, borders, or animations.
- Do not add hover effects unless required or supported by the design.
- Use existing design tokens and components whenever possible.
- Do not use fixed or absolute positioning to compensate for incorrect layout architecture.
- Do not reproduce artboard borders or screenshot margins as website UI unless explicitly required.

Implement only the requested design and viewport requirements.

The current development phase prioritizes desktop designs. Mobile and tablet designs will be implemented when requested.

Keep layouts flexible enough to support future responsive implementation without major refactoring.

## 9. Assets and SVG Icons

Always inspect existing assets before implementing a design.

The project contains original SVG icons, logos, and local fonts provided by the designer.

- Use supplied assets whenever available.
- Preserve original SVG filenames.
- Follow kebab-case naming conventions.
- Preserve original asset proportions.
- Do not redraw or recreate supplied icons.
- Do not recreate the brand logo using HTML or CSS.
- Do not install icon libraries when the required assets already exist.
- Do not introduce external asset dependencies unnecessarily.
- Do not delete unused design assets without explicit approval.
- Keep asset paths organized and consistent.
- Avoid hardcoded deployment-specific URLs.

Category titles and other textual content must be rendered using HTML rather than embedded inside SVG files.

The 15 supplied product category icons must be mapped through centralized category data.

Report missing or ambiguous assets instead of silently substituting unrelated assets.

## 10. Fonts and Typography

Use the locally supplied font files.

- Inspect actual font files before defining font families and weights.
- Configure fonts using `@font-face`.
- Prefer WOFF2 when available.
- Use `font-display: swap`.
- Define typography tokens centrally.
- Apply the correct Persian font globally.
- Declare only supported font weights and styles.
- Avoid external font services.
- Avoid loading unnecessary font variants.
- Do not download alternative fonts without approval.

Match the typography of the supplied reference designs.

## 11. Persian Language and RTL

The website is Persian and right-to-left.

- Set the document language to `fa`.
- Set the document direction to `rtl`.
- Use UTF-8 encoding.
- Prefer CSS logical properties.
- Use direction-aware Tailwind utilities.
- Maintain correct RTL ordering for navigation, grids, lists, and components.
- Avoid unnecessary RTL-specific overrides.
- Keep Persian text as selectable HTML content.
- Maintain consistent Persian number and currency formatting.

## 12. Mock Data and Data Architecture

During the static development phase, use centralized mock data.

Keep mock data separate from component implementations.

Examples include:

- Navigation items
- Product categories
- Products
- Product variations
- Articles
- Cart items
- Promotional content

Use TypeScript types for shared data models where appropriate.

Components must consume data through predictable interfaces rather than importing page-specific mock data directly.

Do not hardcode:

- Product names
- Product prices
- Product stock
- Product variations
- Category information
- Article information

inside reusable components.

Page-specific static content may remain in semantic HTML when introducing a data abstraction provides no meaningful benefit.

The mock data structure must support future replacement with WordPress and WooCommerce data without requiring a complete UI rewrite.

Mock business behavior only when necessary to demonstrate the UI.

Do not implement a parallel e-commerce engine.

## 13. TypeScript Guidelines

- Enable strict mode.
- Avoid `any` unless absolutely necessary and justified.
- Use descriptive names.
- Keep functions focused on a single responsibility.
- Prefer type inference when types are obvious.
- Define reusable types when they represent shared data contracts.
- Avoid unnecessary classes and design patterns.
- Avoid global mutable state.
- Avoid unnecessary event listeners.
- Use JavaScript and TypeScript only when interactivity or data-driven rendering requires them.

Static content must not unnecessarily depend on JavaScript to render.

## 14. HTML and Accessibility

- Use semantic HTML5 elements.
- Maintain a logical heading hierarchy.
- Use buttons for actions and anchors for navigation.
- Use accessible names for icon-only buttons.
- Provide meaningful alternative text for informative images.
- Use empty alternative text for purely decorative images.
- Preserve keyboard navigation.
- Preserve visible keyboard focus indicators.
- Associate form controls with appropriate labels.
- Avoid unnecessary DOM nesting.
- Avoid clickable `div` elements when native semantic elements are available.

Accessibility must be considered during implementation rather than added as an afterthought.

## 15. Performance Guidelines

Performance is a core project requirement.

- Keep JavaScript bundles small.
- Keep generated CSS optimized.
- Avoid unnecessary dependencies.
- Avoid unnecessary client-side rendering.
- Minimize DOM complexity.
- Use SVG assets efficiently.
- Use optimized image formats when appropriate.
- Use lazy loading for appropriate below-the-fold images.
- Do not lazy-load critical above-the-fold images unnecessarily.
- Prevent unnecessary layout shifts.
- Avoid loading page-specific scripts globally.
- Avoid premature optimization that reduces maintainability.

Do not sacrifice accessibility, correctness, or maintainability for minor performance improvements.

## 16. Future WordPress Compatibility

The static frontend will eventually be converted into a custom classic WordPress theme.

Keep this requirement in mind throughout development.

- Keep HTML compatible with PHP template rendering.
- Keep reusable components suitable for WordPress template parts.
- Separate data retrieval from presentation.
- Avoid frontend architectures that require a full SPA runtime.
- Avoid browser-only rendering for essential static content.
- Keep asset handling suitable for future WordPress enqueue APIs.
- Keep navigation, products, categories, and articles replaceable with dynamic data.

Do not introduce PHP or WordPress integration during the static phase unless explicitly requested.

### WordPress Integration Rules

When the WordPress integration phase begins:

- Never modify WordPress core files.
- Never modify WooCommerce core files.
- Use native WordPress and WooCommerce APIs.
- Use reusable PHP template parts.
- Prefer hooks and filters over unnecessary template overrides.
- Override templates only when required by the design.
- Preserve required WooCommerce hooks and form behavior.
- Escape output and sanitize inputs.
- Validate user input on the server.
- Use WordPress asset enqueue APIs.
- Preserve compatibility with required plugins.

## 17. WooCommerce Integration Rules

WooCommerce will remain the single source of truth for e-commerce business logic.

Use native WooCommerce functionality for:

- Products
- Product categories
- Product attributes
- Product variations
- Variation prices
- Stock management
- Cart
- Checkout
- Coupons
- Shipping
- Orders
- Customer accounts

Do not reimplement these features unnecessarily.

The custom theme is responsible for presentation and user experience.

Preserve native server-side validation, pricing, inventory checks, and checkout behavior.

Never trust client-side prices, quantities, inventory values, or payment statuses.

## 18. Plugin Strategy

Avoid unnecessary WordPress plugins.

Do not use:

- Elementor
- Page builders
- Unnecessary UI plugins
- Plugins that duplicate existing WordPress or WooCommerce functionality

Use custom plugins for functionality that must remain independent of the active theme, such as:

- SMS provider integrations
- OTP authentication
- Order SMS notifications
- Additional business logic when required

Presentation belongs in the theme.

Independent business functionality belongs in an appropriate plugin.

Security-sensitive features must include proper server-side validation and security controls.

## 19. Development Workflow

Before implementing any task:

1. Read this file.
2. Inspect the existing project structure and relevant files.
3. Review the supplied design references.
4. Identify existing reusable components and design tokens.
5. Identify required assets.
6. Implement the smallest appropriate solution.
7. Validate the implementation only when explicitly requested.
8. Report relevant changes and unresolved issues.

When modifying existing code:

- Preserve working functionality.
- Follow existing conventions.
- Reuse existing components and utilities.
- Keep changes limited to the requested scope.
- Do not refactor unrelated code.
- Do not overwrite user changes.
- Do not remove existing functionality without approval.
- Do not introduce unnecessary dependencies.

## 20. Scope Management

Implement only what is explicitly requested.

Do not:

- Implement future pages without their designs.
- Create speculative components.
- Introduce unrequested features.
- Redesign approved sections.
- Begin backend integration prematurely.
- Make major architectural changes without approval.
- Perform unrelated cleanup.
- Commit or push changes unless requested.

The current task determines the implementation scope.

If requirements are ambiguous, inspect the existing project and supplied references first.

Use reasonable, reversible decisions for minor implementation details and report important assumptions.

Ask for clarification when an unresolved decision would significantly affect architecture, functionality, security, or design.

## 21. Testing, Validation, and Token Efficiency

The developer is responsible for manual testing and visual verification during the development phase.

By default, do not perform any automated testing or validation after implementing a task.

Unless explicitly requested, do not:

- Run `npm run build`.
- Run `npm run typecheck`.
- Run linting commands.
- Run automated tests.
- Start or restart the development server.
- Launch browsers or use browser automation tools.
- Capture screenshots.
- Perform visual regression testing.
- Test multiple viewport sizes.
- Perform performance or accessibility audits.
- Run repetitive verification commands.

### Development Workflow

- Inspect only the files relevant to the current task.
- Implement the requested changes directly.
- Maintain existing architecture and coding standards.
- Review modified code for obvious issues without running additional validation tools.
- Stop immediately after completing the requested implementation.
- Provide a short summary of the changes.

### Testing Policy

Testing, type checking, and production builds must only be performed when explicitly requested by the developer.

Do not automatically validate every incremental UI change. The developer will manually review the implementation and provide feedback.

When testing is explicitly requested, perform only the requested checks and report the actual results.

Never claim that unexecuted tests have passed.

### Token Efficiency

Minimize unnecessary token consumption and tool usage.

- Avoid reading unrelated files.
- Avoid repeated analysis of unchanged code.
- Avoid unnecessary tool calls.
- Avoid lengthy implementation plans for straightforward tasks.
- Avoid verbose completion reports.
- Do not explain obvious implementation details.
- Do not perform speculative improvements or unrelated refactoring.
- Do not repeat information already available in `AGENTS.md`.

Prioritize implementation over explanation.

These rules override any default validation or testing workflow unless the developer explicitly requests otherwise.

## 22. Task Completion Reports

After completing a task, provide a concise summary containing:

- Implemented changes
- Files created or modified
- Reused or newly created components
- Important architecture decisions
- Dependencies added or removed, if any
- Validation results
- Assumptions
- Missing assets or unresolved issues

Avoid unnecessary explanations and lengthy reports.

## 23. Final Rule

Always prioritize:

Clean code over clever code.

Reuse over duplication.

Simplicity over unnecessary abstraction.

Native functionality over unnecessary dependencies.

Design accuracy over personal design preferences.

Maintainability over short-term shortcuts.

Never compromise the long-term quality of the project to complete a short-term task.
