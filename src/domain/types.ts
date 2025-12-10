// Core domain models for a simple eCommerce / Subscription system flow.
// These are framework-agnostic and contain no business logic.
export type BillingPeriod = "monthly" | "annual";

export type ProductCategory = "plan" | "addon";

export interface Product {
    id: string;
    name: string;
    description: string;
    /**
     * Base price per month in USD
     * Annual billing can be handled ny mulitplying this value
     * by 12 (ane optionally applying an annual discount) in the pricing engine.
     */
    basePrice: number;
    category: ProductCategory;
}

export interface PlanProduct extends Product {
    category: "plan";
    // Example extension point:
    // minLocations?: number;
    // includedSeats?: number;
}

export interface AddonProduct extends Product {
    category: "addon";
    /**
     * If true, this add-on requires that a plan is selected.
     * (Common pattedn in Saas bundles)
     */
    requiresPlan?: boolean;
}

export interface CartItem {
    productId: string;
    quantity: number;
}

export interface Cart {
    billingPeriod: BillingPeriod;
    /**
     * At most one plan in this simplified model
     */
    plan?: CartItem;
    /**
     * One or more add-ons; quantity can represent locations, terminals, etc
     */
    addons: CartItem[];
    /**
     * Optional user-entered promo code
     */
    promoCode?: string;
}

// --- Promotions & discounts ---

export type PromoType = "percentage" | "fixed_amount";

export interface Promo {
    code: string;
    description: string;
    type: PromoType;
    /**
     * Percentage (0-100) for percentage promos.
     * or fixed amount for fixed_amount promos
     */
    value: number;
    // for real system you'd have
    // validFrom?: string;
    // validTo?: string;
    // eligibleProductIds?: string[];
    // minSubtotal?: number;
}

/**
 * The pricinf engine receives this context so it can price a Cart
 * independently of any particular framework or storage implementation
 */

export interface PricingContext {
    products: Product[];
    promos: Promo[];
}

// --- Price breakdown we can show in the UI ---

export interface PriceLine {
    /**
     * Human readable label for this line item (e.g. "Starter Plan (annual)")
     */
    label: string;
    /**
     * Line item ammount in USD. Negative for discounts
     */
    amount: number;
}

/**
 * Represents the full breakdown of how a Cart was priced
 * this is ideal for both UI display and debuggin / loggin
 */
export interface PriceBreakDown {
    billingPeriod: BillingPeriod;
    lines: PriceLine[];
    subtotal: number;
    discountTotal: number;
    total: number;
}

