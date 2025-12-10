// --- Core domain types ---
export type BillingPeriod = "monthly" | "annual";

export interface Product {
    id: string;
    name: string;
    description: string;
    basePrice: number;  // price per month in USD
    category: "plan" | "addon";
}

export interface PlanProduct extends Product {
    category: "plan";
    // min number of location, seats, etc if you want this layer later
}

export interface AddonProduct extends Product {
    category: "addon";
    requiresPlan?: boolean;
}

export interface CartItem {
    productId: string;
    quantity: number;
}

export interface Cart {
    billingPeriod: BillingPeriod;
    plan?: CartItem;  // at most one plan
    addons: CartItem[];
    promoCode?: string;
}

// --- Promotions & discounts ---

export type PromoType = "percentage" | "fixed_amount";

export interface Promo {
    code: string;
    description: string;
    type: PromoType;
    value: number;  // percentage (0-100) or fixed amount in USD
    // for real system you'd have validity dates, eligible plans etc.
}

export interface PricingContext {
    products: Product[];
    promos: Promo[];
}

// --- Price breakdown we can show in the UI ---

export interface PriceLine {
    label: string;
    amount: number;
}

export interface PriceBreakDown {
    billingPeriod: BillingPeriod;
    lines: PriceLine[];
    subtotal: number;
    discountTotal: number;
    total: number;
}

