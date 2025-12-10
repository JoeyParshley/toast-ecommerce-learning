/**
 * Sample catalog data: products (plans + add-ons) and promotions.
 * in a real system this would come from a back end service.
 */

import type {
    Product,
    PlanProduct,
    AddonProduct,
    Promo,
} from "./types";

const PLAN_STARTER: PlanProduct = {
    id: "plan-starter",
    name: "Starter Plan",
    description: "Core POS for small, single-location restaurants.",
    basePrice: 79,
    category: "plan",
};

const PLAN_GROWTH: PlanProduct = {
    id: "plan-growth",
    name: "Growth Plan",
    description: "Includes online ordering and basic marketing tools.",
    basePrice: 149,
    category: "plan",
};

const PLAN_PRO: PlanProduct = {
    id: "plan-pro",
    name: "Pro Plan",
    description: "Advanced analytics multi-location and premium support.",
    basePrice: 249,
    category: "plan",
};

const ADDON_ONLINE_ORDERING: AddonProduct = {
    id: "addon-online-ordering",
    name: "Online Ordering",
    description: "Accept online orders from web and mobile.",
    basePrice: 49,
    category: "addon",
    requiresPlan: true,
};

const ADDON_GIFT_CARDS: AddonProduct = {
    id: "addon-gift-cards",
    name: "Gift Cards",
    description: "Digital and physical gift cards.",
    basePrice: 19,
    category: "addon",
    requiresPlan: true,
};

const ADDON_PAYROLL: AddonProduct = {
    id: "addon-payroll",
    name: "Payroll",
    description: "PPayroll and compliance tooling for restaurant staff.",
    basePrice: 39,
    category: "addon",
    requiresPlan: true,
};

const ADDON_LOYALTY: AddonProduct = {
    id: "addon-loyalty",
    name: "Loyalty",
    description: "Customer loyalty and rewards program.",
    basePrice: 29,
    category: "addon",
    requiresPlan: true,
};

/**
 * All products available in this demo catalog.
 * This is the equivalent of a "product catalog" in an eCommerce system
 */
export const PRODUCTS: Product[] = [
    PLAN_STARTER,
    PLAN_GROWTH,
    PLAN_PRO,
    ADDON_ONLINE_ORDERING,
    ADDON_GIFT_CARDS,
    ADDON_PAYROLL,
    ADDON_LOYALTY,
];

/**
 * Convenience exports for UIs that want to list plans vs add-ons separately.
 */
export const PLAN_PRODUCTS: PlanProduct[] = [
    PLAN_STARTER,
    PLAN_GROWTH,
    PLAN_PRO,
];

export const ADDON_PRODUCTS: AddonProduct[] = [
    ADDON_ONLINE_ORDERING,
    ADDON_GIFT_CARDS,
    ADDON_PAYROLL,
    ADDON_LOYALTY,
];

// --- Promotions / discounts ---

export const PROMOS: Promo[] = [
    {
        code: "WELCOME10",
        description: "10% off your first subscription.",
        type: "percentage",
        value: 10,
    },
    {
        code: "BUNDLE20",
        description: "Save $20 when you bundle 2 or more add-ons.",
        type: "fixed_amount",
        value: 20,
    },
    {
        code: "ANNUAL5",
        description: "Extra  $5 off when billed annually.",
        type: "fixed_amount",
        value: 5,
    },
];