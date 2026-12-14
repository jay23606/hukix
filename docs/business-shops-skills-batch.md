# Business and shops skills batch (next 50)

Detailing the next 50 business and shops skills (fixes #405): the shops,
money, customers and operations know-how a small business asks Hukix for,
written as triggers a skill can fire on.

Each entry is a skill to detail as its own `.hukix/skills/<name>/SKILL.md`
(see [writing-skills.md](writing-skills.md)): the trigger is the one-line
`description` the model matches on, and the deliverable column is what the
skill body must produce and how its work is verified before it is called
done. Skills are detailed one per PR, in order, so this batch stays a
checklist rather than fifty half-written skills.

| # | Skill | Use when | Deliverable / verification |
|---|---|---|---|
| 1 | `shopfront-audit` | a shop homepage or landing page needs a conversion review | prioritised findings with page evidence; re-check each fix in a browser at phone and desktop widths |
| 2 | `product-page-copy` | writing or rewriting a product page | benefit-led copy from verified product facts only; no invented specs, prices or reviews |
| 3 | `pricing-page-review` | a pricing page confuses buyers or hides costs | plan comparison with totals, taxes/fees and renewal terms explicit; verify every figure against source data |
| 4 | `checkout-friction-audit` | checkout completion is low or untested | step-by-step friction list; walk the full flow in test mode and record where a buyer can get stuck |
| 5 | `cart-abandonment-plan` | planning recovery emails or messages for abandoned carts | timed message sequence with consent and opt-out; never send without the owner's approval |
| 6 | `inventory-reorder-forecast` | deciding when and how much stock to reorder | reorder points from sales rate and lead time, with the arithmetic shown and low-confidence items flagged |
| 7 | `supplier-comparison` | choosing between suppliers or quotes | like-for-like table (unit cost, shipping, lead time, returns, payment terms); flag quotes that are not comparable |
| 8 | `invoice-reconciliation` | invoices, orders and payments do not line up | matched/unmatched list with amounts and dates; every discrepancy traced to a document, none guessed |
| 9 | `expense-categorisation` | sorting business expenses for bookkeeping | category per expense with reason; ambiguous items listed for the owner instead of forced into a bucket |
| 10 | `cashflow-forecast` | planning cash in and out over coming weeks | week-by-week forecast from known bills and expected receipts; assumptions stated, worst case shown |
| 11 | `break-even-analysis` | working out how much must sell to cover costs | break-even units/revenue with fixed vs variable costs separated; sensitivity to price and cost changes |
| 12 | `margin-by-product` | finding which products actually make money | margin per product after fees, shipping and returns; rank by total contribution, not margin percent alone |
| 13 | `discount-policy` | setting sale, coupon or bulk-discount rules | rules with floors that protect margin, expiry and stacking behaviour; test each rule on a sample basket |
| 14 | `loyalty-program-design` | designing points, tiers or repeat-buyer rewards | earn/burn rules, liability estimate and abuse cases; check the maths on worked examples |
| 15 | `gift-card-terms` | selling or honouring gift cards/vouchers | terms covering expiry, partial spend, refunds and lost cards; flag anything needing local legal review |
| 16 | `returns-policy` | writing or tightening a returns/exchange policy | plain-language policy with time limits, condition, who pays shipping and refund timing; consistent with checkout copy |
| 17 | `shipping-rate-table` | setting delivery zones, rates and free-shipping thresholds | rate table with worked examples at boundary weights/values; verify thresholds against carrier costs |
| 18 | `local-seo-listing` | a local shop needs to be found in search/maps | listing checklist (name, address, hours, categories, photos) kept identical everywhere; no keyword stuffing |
| 19 | `review-response` | replying to customer reviews, good or bad | calm, specific replies that thank, address the issue and offer a next step; never argue or reveal private details |
| 20 | `customer-support-macros` | repetitive support questions need canned replies | macro set with placeholders clearly marked; each macro answers one question and links the relevant policy |
| 21 | `faq-from-tickets` | turning support tickets into a public FAQ | FAQ grouped by theme with ticket counts; answers verified against current policy before publishing |
| 22 | `appointment-booking-flow` | a service business takes bookings online | flow covering availability, deposits, reminders, cancellation and no-shows; test double-booking and timezone edges |
| 23 | `quote-estimate-builder` | producing a customer quote or estimate | itemised quote with scope, exclusions, validity date and payment terms; totals recomputed, not typed |
| 24 | `proposal-outline` | pitching work to a client or partner | proposal structure: problem, approach, deliverables, timeline, price, next step; claims tied to evidence |
| 25 | `contract-clause-checklist` | reviewing a supplier/client contract before signing | clause checklist (term, renewal, liability, IP, termination) with risky clauses quoted; not legal advice, flag for a lawyer |
| 26 | `privacy-notice-draft` | a shop/site collects customer data and needs a privacy notice | notice listing what is collected, why, retention and contact; match it to the actual forms and tools in use |
| 27 | `opening-hours-holiday-plan` | holiday hours, closures or seasonal changes approach | dated hours plan applied consistently to site, listings and checkout cut-offs; verify each surface after updating |
| 28 | `staff-rota-planner` | building a weekly staff schedule | rota respecting availability, max hours and cover for peak times; conflicts and uncovered shifts listed explicitly |
| 29 | `training-checklist` | onboarding a new hire or training on a process | checklist with observable done-criteria per step and who signs off; trial it on one real task |
| 30 | `stocktake-procedure` | counting inventory accurately | count procedure with freeze rules, recount thresholds and variance log; reconcile count to system and explain gaps |
| 31 | `shrinkage-investigation` | stock is missing or variances keep recurring | evidence-led investigation plan separating error, damage and theft; no accusation without records |
| 32 | `pos-reconciliation` | till/POS totals disagree with cash or card settlements | day-end reconciliation with every difference itemised; unresolved amounts carried forward visibly, never plugged |
| 33 | `sales-dashboard-spec` | defining a sales/operations dashboard | metric definitions, sources and refresh cadence; each metric reproducible from raw data by hand on a sample |
| 34 | `kpi-weekly-report` | producing a weekly business KPI report | report with period comparisons and drivers, not just numbers; stale or missing data called out |
| 35 | `competitor-price-watch` | tracking competitor prices or offers | dated price log with source links; compare like-for-like (size, shipping, warranty) and note promotions separately |
| 36 | `market-size-estimate` | sizing a market or niche before investing | top-down and bottom-up estimates with sources and ranges; state which assumption moves the answer most |
| 37 | `customer-segmentation` | grouping customers for offers or service levels | segments from behaviour/value with sizes and a concrete action per segment; avoid segments too small to act on |
| 38 | `email-campaign-plan` | planning a promotional or newsletter email | subject, audience, single call to action, send-time rationale and success metric; consent and unsubscribe checked |
| 39 | `social-content-calendar` | planning a month of social posts for a business | calendar mixing product, proof and help content with assets needed per post; no fabricated testimonials |
| 40 | `product-photo-brief` | shooting or commissioning product photos | shot list (angles, scale, lifestyle, detail) with lighting/background specs; check images against the brief on delivery |
| 41 | `packaging-label-check` | designing or checking product packaging/labels | checklist for name, weight, ingredients/materials, warnings, barcode and contact; flag regulated claims for expert review |
| 42 | `barcode-sku-naming` | creating SKUs/barcodes for a catalogue | naming scheme that stays unique and sortable, with a register; test for collisions across the whole catalogue |
| 43 | `wholesale-price-list` | selling to retailers or trade buyers | trade price list with MOQs, tiers, carriage and payment terms; verify retail margin at each tier |
| 44 | `b2b-outreach-sequence` | contacting prospective business customers | short sequence with a specific, honest hook per message and an easy opt-out; personalisation from real research only |
| 45 | `partnership-pitch` | proposing a partnership, stockist or collaboration | one-page pitch: audience fit, offer, what each side gives/gets, trial terms; numbers sourced or labelled estimates |
| 46 | `grant-application-outline` | applying for a grant, loan or support scheme | outline mapped to the funder's criteria with evidence per criterion and deadlines; budget totals cross-checked |
| 47 | `business-plan-review` | reviewing a business plan before sharing it | review of market, offer, numbers and risks with the weakest assumptions named; arithmetic spot-checked throughout |
| 48 | `risk-register` | listing what could hurt the business and mitigations | register with likelihood, impact, owner and mitigation per risk; review date set, top risks summarised first |
| 49 | `continuity-plan` | planning for outages, supplier failure or key-person absence | plan covering backups, alternate suppliers, customer communication and recovery order; test one restore/contact path |
| 50 | `exit-handover-checklist` | selling, closing or handing over a business | handover checklist: accounts, stock, contracts, data, passwords via a vault; nothing transferred by plain-text message |

## Rules for every skill in this batch

- Original writing only: describe the procedure in Hukix's own words,
  following the format in [writing-skills.md](writing-skills.md).
- Evidence over assertion: a skill that reports numbers, prices or
  findings must show where they came from and re-check them.
- No secrets in a skill file: reference environment variables or config,
  never paste keys, tokens or customer data.
- Advice boundaries stay explicit where they apply (legal, tax, medical):
  the skill prepares and organises, a qualified human decides.
