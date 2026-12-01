# NEXORA — Future Objects

## Product and implementation plan

Create a responsive, multi-page futuristic luxury e-commerce storefront in React using Vite, TypeScript, Tailwind CSS, Three.js via @react-three/fiber, and GSAP with ScrollTrigger and Flip. Use both user-supplied GLB headphone models as selectable, floating, auto-rotating centerpiece models in the home hero and the product 3D preview. Add a persistent dark/light switch, a crisp branded entry loader, and expressive rapid route transitions, while honoring reduced motion. This is a polished local-first storefront: products, auth state, cart, wishlist, checkout, and order history are stored or simulated in the browser; no live payments, server, database, or real customer accounts are included. Customer-facing content must not call the experience a demo or describe it as a demo.

Use React Router for Home, Catalog, Product detail, Checkout, Order confirmation, and Account routes. Shared context/hooks manage product data and localStorage-persisted cart, wishlist, and session. Keep product records in a typed local catalog, derive filtering/sorting/search from URL/query or local state, and use accessible overlays/drawers for cart, wishlist, sign-in, and lightbox. Build checkout as validated local steps for shipping, delivery, simulated payment, and review; create a receipt and tracking code on completion. Preserve meaningful empty/error states, keyboard support, labels, focus handling, reduced-motion behavior, and mobile performance.

### Project structure
- `src/app/`: router, app shell, providers, global styles.
- `src/data/`: typed product catalogue, review and account fixtures.
- `src/components/`: header/nav, drawers, search, product cards, inputs, shared UI.
- `src/features/catalog/`: filtering, sorting, listing.
- `src/features/product/`: gallery, variants, specs, reviews and 3D preview.
- `src/features/checkout/`: steps, validation, confirmation receipt.
- `src/features/account/`: sign-in/reset forms and account dashboard.
- `src/features/home/`: hero, collection bento, promotional story and categories.
- `src/state/`: cart, wishlist, and auth/session persistence.
- `public/manus-routes.json`: complete route manifest served as JSON.

## Design

Three candidate directions: **Obsidian atelier** (0.04), **Chrome cyber-luxe** (0.06), **Soft mineral minimalism** (0.03). Selected: **Chrome cyber-luxe**, consistent with the provided direction.

- **Design movement:** Futuristic luxury retail, editorial industrial design, and restrained cyberpunk.
- **Core principles:** Product-first scale; sharp editorial hierarchy; tactile glass/chrome details; motion that communicates state rather than noise.
- **Color philosophy:** Near-black obsidian (#07080C) and slate establish a quiet gallery; cool silver separates surfaces; electric acid-lime is the ownable signal for actions and live states. Use a light mode only if it can be implemented without diluting contrast or schedule.
- **Layout paradigm:** Asymmetric editorial composition, oversized product canvases, offset bento panels, horizontal story strips, and generous negative space; responsive grids only where product comparison benefits.
- **Signature elements:** Hairline chrome borders with soft lime edge glow; numbered technical annotations; large translucent product-stage panels.
- **Interaction philosophy:** Direct manipulation for the object, clear feedback for cart/wishlist actions, immediate filtering, and predictable keyboard-operable panels.
- **Animation:** GSAP reveal and parallax at restrained distance, pinned promotional story on wide screens, hover tilt only on capable devices, spring-like drawer transitions, reduced-motion fallback, lazy 3D canvas and mobile static fallback.
- **Typography:** Syne for display, Inter for UI/body, with concise uppercase technical labels and strong size contrast.
- **Brand essence:** A considered selection of future-facing objects for people who value form as much as function; **precise, daring, composed**.
- **Brand voice:** Short, assertive, tactile. Examples: “Objects for what’s next.” “Engineered to hold your attention.”
- **Wordmark & logo:** Custom-spaced NEXORA logotype with a cut-corner N monogram, rendered as inline SVG/CSS rather than a default text logo.
- **Signature brand color:** Signal lime (#D7FF4F), reserved for action and state, never broad backgrounds.

## Product requirements and constraints

The complete acceptance clauses are tracked in `TODO.md`. Use original remote image URLs from Unsplash/Pexels for product photography with lazy loading and alternate hover imagery, and generate the hero/product-stage visuals only if a genuinely custom asset is needed. The 3D object can be a carefully composed procedural product form rather than a specific real-world branded product. Checkout/payment and authentication are non-production simulations; do not collect or transmit sensitive real payment credentials. No publishing requested.
