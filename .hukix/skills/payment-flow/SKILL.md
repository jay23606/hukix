---
name: payment-flow
description: Use when building or reviewing a checkout or payment flow: totals, declines, webhooks, reconciliation
---

You are building or reviewing a payment flow: the path from
"here is what you owe" to "paid, and both sides agree". Money
flows fail in ways ordinary forms do not — cards decline,
networks time out after the charge succeeds, buyers double-click
Pay, and the browser closes before the confirmation page loads.
Design for those failures first; the happy path is the easy
part.

1. Show the full total before payment. The amount the buyer
   confirms must be the amount charged: items, shipping, taxes,
   fees, and discounts itemised, in the currency that will be
   charged, with nothing added after the Pay button. If the
   total can change (shipping by address, tax by region),
   recompute and re-show it before payment details are taken,
   never after. Send the provider the same total the page
   displayed, computed server-side from the order — never trust
   an amount that round-tripped through the browser.

2. Make paying idempotent. Every payment attempt carries an
   idempotency key tied to the order, so a duplicate submit —
   double-click, retry after a timeout, refreshed confirmation
   page — returns the original result instead of charging
   twice. Disable the Pay button while a payment is in flight,
   but treat that as cosmetics: the server and the provider
   must both refuse a second charge for the same order. An
   order has exactly one successful payment; enforce it with a
   uniqueness constraint, not with hope.

3. Handle decline, timeout, and duplicate submit as distinct
   outcomes, each with a user-visible result:

   | Failure | What happened | What the buyer sees |
   |---|---|---|
   | Decline | Provider refused the card; no charge | A clear "card declined, no charge made" message, the order kept intact, a chance to try another method |
   | Timeout | No answer; charge may or may not exist | "We are confirming your payment" — never "failed, pay again" — while you check the provider for the real state |
   | Duplicate submit | Same payment sent twice | The original confirmation, shown once; exactly one charge on the statement |

   The timeout row is the one teams get wrong: telling a buyer
   to pay again when the first charge actually succeeded is
   how double charges and chargebacks happen.

4. Verify webhooks by signature, and treat them as the source
   of truth. Payment providers confirm outcomes asynchronously
   by webhook: verify the signature on every event with the
   provider's signing secret before trusting a byte of it,
   reject unsigned or stale events, and make the handler
   idempotent because providers retry and events arrive out of
   order. Never mark an order paid because the browser reached
   a success page — the browser can be closed, spoofed, or
   simply wrong. The success page reads order state; the
   verified webhook writes it.

5. Reconcile order state from the provider, not the browser.
   Run a regular reconciliation pass that compares your orders
   against the provider's records: payments with no order,
   orders marked paid with no payment, amounts that differ.
   Anything stuck in "pending" past a threshold gets checked
   against the provider's API and resolved to the provider's
   state, with a human alerted on mismatches money cannot
   explain. Reconciliation is also where refunds, partial
   captures, and disputes get matched back to orders, so the
   books close without archaeology.

6. Do a test-mode walkthrough before live keys. Run the whole
   flow in the provider's test mode first: successful payment,
   declined card, card requiring authentication (3-D Secure),
   timeout simulated by dropping the response, duplicate
   submit, and a webhook delivered twice. Confirm the buyer
   sees the right outcome for each, the order state matches
   the provider, and no test data can reach live mode. Only
   then swap in live keys — through environment configuration,
   never committed to the repo — and make one small real
   purchase and refund it to prove the live path end to end.

Worked example: a buyer checks out with a £42.00 total shown
itemised (£38.00 goods, £4.00 shipping, tax included). She
double-clicks Pay; both requests carry the same idempotency
key for order 1042, so the provider creates one charge and the
second request returns the first result. Her bank then requires
authentication, the browser tab closes during the challenge,
and no success page ever loads — but the provider's signed
webhook arrives, is verified, and marks order 1042 paid; the
confirmation email goes out from that event, not from the
browser. Proof check: the provider dashboard shows exactly one
£42.00 charge for order 1042; replaying the same webhook
changes nothing; a declined test card leaves the order unpaid
with a "no charge made" message; and the nightly reconciliation
report shows order 1042 matched, amount equal, no exceptions.

When NOT to use this skill: if a hosted checkout page from the
provider handles the whole flow, your job shrinks to creating
the session and verifying the webhook — steps 2 and 3 are then
the provider's problem, and re-implementing them only adds
risk. This skill is also not tax, accounting, or compliance
advice: card-data handling rules (PCI DSS) and tax treatment
need their own qualified review.
