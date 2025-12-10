/**
 * Pure pricing engine for the eCommerce domain.
 * Given a Cart and a PricingContext, it computes a PriceBreakdown.
 * This logic is UI-agnostic and easy to unit test.
 */

import type {
    Cart,
    PricingContext,
    PriceBreakDown,
    PriceLine,
    Product,
    Promo,
    BillingPeriod,  
} from "./types";

// --- Helper functions ---

function findProduct(products: Product[], id: string): Product | undefined {
    return products.find((p) => p.id === id);
}

function findPromo(promos: Promo[], code?: string): Promo | undefined {
    if (!code) return undefined;
    const normalized = code.trim().toUpperCase();
    return promos.find((p) => p.code.toUpperCase() === normalized);
}

/**
 * Convert our BillingPeriod into a mulitplier on the base monhtly price.
 * For example:
 * - monthly -> 1x
 * - annual -> 12x (can optionally be combined with discounts)
 */
function getBillingMultiplier(billingPeriod: BillingPeriod): number {
    switch (billingPeriod) {
        case "annual":
            return 12;
        case "monthly":
        default:
            return 1;   
    }
}

// --- Core pricing logic ---
export function priceCart(cart: Cart, ctx: PricingContext): PriceBreakDown {
    const { products, promos } = ctx;
    const lines: PriceLine[] = [];
    let subtotal = 0;
    let discountTotal = 0;

    const billingMultiplier = getBillingMultiplier(cart.billingPeriod);

    // 1) Plan Price
    if (cart.plan) {
        const planProduct = findProduct(products, cart.plan.productId);
        if (planProduct) {
            const base = planProduct.basePrice * cart.plan.quantity * billingMultiplier;
            const label = cart.billingPeriod === "annual"
                ? `${planProduct.name} (annual)`
                : `${planProduct.name} (monthly)`;
            
            lines.push({ label, amount: base });
            subtotal += base;
        }
    }

    // 2) Add-on prices
    let addOnCount = 0;
    for (const addOnItem of cart.addons) {
        const addonProduct = findProduct(products, addOnItem.productId);
        if (!addonProduct) continue;

        addOnCount += addOnItem.quantity;

        const base = addonProduct.basePrice * addOnItem.quantity * billingMultiplier;
        const label = `${addonProduct.name} x${addOnItem.quantity}`;

        lines.push({ label, amount: base });
        subtotal += base;
    }

    // 3) Automatic bundle discount when 2+ add-ons are selected.
    //   We look up the BUNDLE20 promo in th eprovided context
    if (addOnCount >= 2) {
        const bundlePromo = findPromo(promos, "BUNDLE20");
        if (bundlePromo && bundlePromo.type === "fixed_amount"){
            const amount = Math.min(bundlePromo.value, subtotal);
            if (amount > 0) {
                lines.push({ label: bundlePromo.description, amount: -amount });
                discountTotal += amount;
            }
        }
    }

    // 4) Annual billing discount promo count (optional extra incnentive)
    //  Here we reuse the ANNUAL5 promo if it exists
    if (cart.billingPeriod === "annual") {
        const annualPromo = findPromo(promos, "ANNUAL5");
        if (annualPromo && annualPromo.type === "fixed_amount") {
            const amount = Math.min(annualPromo.value, subtotal - discountTotal);
            if (amount > 0) {
                lines.push({ label: annualPromo.description, amount: -amount });
                discountTotal += amount;
            }   
        }
    }

    // 5) User-entered promo code (e.g. WELCOME10)
    const userPromo = findPromo(promos, cart.promoCode);
    if (userPromo) {
        const baseForPromo = subtotal - discountTotal;
        let promoAmount = 0;

        if (userPromo.type === "percentage") {
            promoAmount = Math.round(baseForPromo);
        } else if (userPromo.type === "fixed_amount") {
            promoAmount = userPromo.value;
        }

        promoAmount = Math.min(promoAmount, baseForPromo);

        if (promoAmount > 0) {
            lines.push({ label: userPromo.description, amount: -promoAmount });
            discountTotal += promoAmount;
        }
    }

    const total = subtotal - discountTotal;

    return {
        billingPeriod: cart.billingPeriod,
        lines,
        subtotal: subtotal,
        discountTotal,
        total,
    };
}
