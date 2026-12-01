# NTNL website design

## Visual direction

Graphite, warm off-white, and acid-lime highlights; large editorial typography and a procedural silver/green torus. Eight featured product nodes float around the illustration without presenting a mandatory order; Docs, Tickets, Meeting, and AutoLabs stay on the page as ordinary cards. The □ Linkit / △ Cybion / ○ Norm / ✕ eXe identities remain, Docs uses a D glyph, Tickets uses a ticket glyph, Meeting uses a camera glyph, AutoLabs uses a flask glyph, and Firma uses a round hemispherical dome mark. Original CSS/SVG artwork stays independent of an image service.

## Firma logo

Firma's homepage mark is a **round hemispherical dome**, not a letter monogram. A circular semicircle forms the canopy; a shallow elliptical horizon gives the hemisphere depth, and one central meridian stays entirely inside the shell. The recognizable dome silhouette follows the intended Firmament identity without tiny star clusters, a knob, an external handle, or letter shapes. It uses one compound SVG path, a 32 × 32 viewBox, and the existing 1.8-unit rounded `currentColor` stroke, so it retains the ecosystem's monoline weight at 20–48px. The logo's precise dome geometry is covered by a regression assertion as well as the cross-surface consistency checks.

`src/components/Marks.tsx` remains the shared inline mark for the hero, product strip, card, detail dialog, open network, and fund scenario. `public/marks/firma.svg` is a self-contained, transparent SVG for reuse; browser tests verify its geometry and stroke match the inline mark. The Firma card's dome-and-data illustration, product accent, layout, copy, other product marks, and the separate Firma application are unchanged. No image-service output or raster dependency is added to the site. This is a static geometry replacement: no new runtime branches or compatibility paths.

## Product model: overlapping views

The twelve products are Linkit, Cybion, Norm, eXe, Firma (Firmament), Midas, 1Exchange, HIT, Docs, Tickets, Meeting, and AutoLabs (a hosted research map for automated experiments, integrated with Cybion). Product cards introduce independent capabilities. Filters show **example participation**, not exclusive product categories:

- **Intelligent collaboration / 智能协作:** Linkit, Cybion, Norm, eXe, Midas, Docs, Tickets, Meeting, AutoLabs.
- **Fund investing / 基金投资:** Midas, Firma, Cybion, HIT, 1Exchange, Linkit.
- **Shared capabilities / 跨场景能力:** Linkit and Midas.

Counts are derived from the product data. Linkit, Cybion, and Midas intentionally appear in more than one scenario. No new product is invented for a research activity.

## Scenario presentation

The default **Open combinations** view shows the eight featured products in an unordered, nondirectional network. Docs, Tickets, Meeting, and AutoLabs keep board cards, detail dialogs, and footer links, but do not appear in the hero ring, the product strip, or the network: they are the ordinary, least prominent entries. The two named scenarios are illustrative compositions, not the only possible arrangements or a claim of complete technical integration.

### Intelligent collaboration

Find people with Linkit, then collaborate through their Cybion agents. Cybion executes on real devices through eXe and obtains model access from Norm. Norm bills each call per request in nanodollars (Gas at cost, token fees passed to the upstream provider) and settles on-chain through its own immutable Base USDC vault, so the diagram shows Norm alone in the intelligence-supply slot. The display branches at Cybion: eXe is not shown as a sequential caller of Norm. Midas appears only as a shared capability, never as Norm's settlement path.

### Fund investing

The user-specified example has six roles, in this order:

1. Midas — receive capital using payments/transfers and authorized settlement.
2. Firma — obtain research data from shared datasets.
3. Cybion — conduct research and form production strategies for human approval.
4. HIT — execute external strategy signals under user control.
5. 1Exchange — create/manage funds, reconcile accounts and investment records.
6. Linkit — investor communication and community management.

Numbered cards keep the sequence readable on desktop and mobile. This is not a ready-made automated investment service. HIT does not produce signals or promise returns. 1Exchange's oversight copy refers to reviewing account, position, trade, and fund records, not third-party assurance.

### Cross-scenario roles

Linkit and Midas remain visible in a separate shared-capabilities area in every view. Appearing as a stage in one example does not limit their other roles. A closing statement invites further combinations as needs evolve. All views distinguish illustrative capabilities from live telemetry and completed integrations.

## Firma positioning and scope

The public display name is Firma; details identify the full name, Firmament. Positioning follows `No-Trade-No-Life/Firmament` README at `a9493904ab281b23836e3d1e2e2b5aa8e0cb9752`: Single Truth Publisher, shared by default within ecosystem authentication, local subscriptions as subsets, and collection handled by external publishers.

The product dialog distinguishes available data reading/export/sync and administrator-triggered Parquet/S3 archiving with on-demand cold-file retrieval from the still-planned external publishing interface. The cold-storage release was rechecked before publication and its successful release confirmed. No production data feeds, automatic background sync, or completed cross-product integration are invented. The website itself does not call application APIs or initiate login, sync, payment, fundraising, or trades.

## Readability and interaction

- No rendered text below **14px**, including artwork, menus, notes, footer, and dialogs.
- Desktop body **20px**, mobile/tablet **18px**, card statements **28px**, product names **30–32px**, navigation/actions **18px**.
- Spacious two-column product cards; Firma and HIT share one row; one column below 900px.
- Product dialogs restore focus to their opener and scroll safely on mobile.
- Scenario buttons expose their selected state. Every product node opens the same accessible product dialog.
- The torus respects reduced motion and pause controls and stops offscreen or in a hidden tab.

Regression tests cover both languages, all scenario views, overlapping filters, the exact user-specified relationships, all twelve product dialogs/links, 320–1920px typography/overflow, hero-node collisions, and card/artwork separation.

## Complexity review

New runtime choices are limited to overlapping product filters, three explicitly selected scenario views, and data-driven optional product notes. Each represents a visible requirement and is covered by tests. The old exclusive two-layer taxonomy and animated pipeline implementation were removed. No runtime API integration, speculative fallback, or new compatibility path was introduced. The existing static documentation archive remains governed by `DEPLOYMENT.md`.

## Production

Canonical hostname: `www.ntnl.io`. Deployment remains the checked GitHub Pages workflow in `No-Trade-No-Life/home-page`; archive URLs, DNS, and product subdomains remain unchanged.
