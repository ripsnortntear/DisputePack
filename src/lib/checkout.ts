// Server functions for $9 Stripe Checkout (primary) and order verification.
// Zero user dispute data is ever sent to these endpoints — only checkout/payment verification.

import { createServerFn } from "@tanstack/react-start";

const STRIPE_API = "https://api.stripe.com/v1";

export type CheckoutConfig = {
  configured: boolean;
  provider: "stripe" | "unconfigured";
  mode: "live" | "test" | "none";
  priceLabel: string;
};

export const getCheckoutConfig = createServerFn({ method: "GET" }).handler(
  async (): Promise<CheckoutConfig> => {
    const key = process.env.STRIPE_SECRET_KEY?.trim() || "";
    if (key.startsWith("sk_live_") || key.startsWith("sk_test_") || key.startsWith("rk_")) {
      return {
        configured: true,
        provider: "stripe",
        mode: key.startsWith("sk_live_") || key.startsWith("rk_live_") ? "live" : "test",
        priceLabel: "$9",
      };
    }
    return {
      configured: false,
      provider: "unconfigured",
      mode: "none",
      priceLabel: "$9",
    };
  },
);

export const createCheckoutSession = createServerFn({ method: "POST" })
  .validator((data: { origin: string }) => ({
    origin: typeof data?.origin === "string" ? data.origin : "https://www.disputepack.org",
  }))
  .handler(async ({ data }): Promise<{ ok: true; url: string } | { ok: false; error: string }> => {
    const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
    if (!secretKey) {
      return {
        ok: false,
        error:
          "Live checkout is being activated right now. Please check back shortly or email support@disputepack.org.",
      };
    }

    const fallbackOrigin = (process.env.PUBLIC_SITE_URL?.trim() || "https://www.disputepack.org").replace(
      /\/+$/,
      "",
    );
    const allowedOrigins = new Set([
      "https://www.disputepack.org",
      "https://www.disputepack.org",
      fallbackOrigin,
    ]);
    const isLocalOrigin = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(data.origin);
    const safeOrigin =
      allowedOrigins.has(data.origin) || isLocalOrigin ? data.origin : fallbackOrigin;

    const priceId = process.env.STRIPE_PRICE_ID?.trim();
    const productId = process.env.STRIPE_PRODUCT_ID?.trim();
    const useManagedPayments = process.env.STRIPE_MANAGED_PAYMENTS === "true";

    const params = new URLSearchParams();
    params.set("mode", "payment");
    if (useManagedPayments) {
      params.set("managed_payments[enabled]", "true");
    }
    params.set("success_url", `${safeOrigin}/build?session_id={CHECKOUT_SESSION_ID}`);
    params.set("cancel_url", `${safeOrigin}/build?step=4`);
    params.set("billing_address_collection", "auto");
    params.set("allow_promotion_codes", "true");
    params.set("line_items[0][quantity]", "1");

    if (priceId) {
      params.set("line_items[0][price]", priceId);
    } else if (productId) {
      params.set("line_items[0][price_data][currency]", "usd");
      params.set("line_items[0][price_data][unit_amount]", "900");
      params.set("line_items[0][price_data][product]", productId);
    } else {
      params.set("line_items[0][price_data][currency]", "usd");
      params.set("line_items[0][price_data][unit_amount]", "900");
      params.set(
        "line_items[0][price_data][product_data][name]",
        "DisputePack — Clean PDF Export",
      );
      params.set(
        "line_items[0][price_data][product_data][description]",
        "One-time unlock for your watermark-free, bank-ready chargeback evidence PDF.",
      );
      params.set(
        "line_items[0][price_data][product_data][tax_code]",
        process.env.STRIPE_TAX_CODE?.trim() || "txcd_10000000",
      );
    }

    const headers: Record<string, string> = {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    };
    if (useManagedPayments) {
      headers["Stripe-Version"] = "2026-02-25.preview";
    }

    try {
      const res = await fetch(`${STRIPE_API}/checkout/sessions`, {
        method: "POST",
        headers,
        body: params,
      });

      const json = (await res.json()) as {
        url?: string;
        error?: { message?: string };
      };

      if (!res.ok || !json.url) {
        return {
          ok: false,
          error: json.error?.message || "Could not start Stripe checkout. Please try again.",
        };
      }

      return { ok: true, url: json.url };
    } catch {
      return { ok: false, error: "Network error connecting to Stripe checkout." };
    }
  });

export const verifyStripeSession = createServerFn({ method: "POST" })
  .validator((data: { sessionId: string }) => ({
    sessionId: typeof data?.sessionId === "string" ? data.sessionId.trim() : "",
  }))
  .handler(async ({ data }): Promise<{ unlocked: boolean; message?: string }> => {
    const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
    if (!secretKey) {
      return { unlocked: false, message: "Checkout verification is not configured." };
    }
    if (!/^cs_(test|live)_[A-Za-z0-9_]+$/.test(data.sessionId)) {
      return { unlocked: false, message: "Invalid checkout session ID." };
    }

    try {
      const res = await fetch(
        `${STRIPE_API}/checkout/sessions/${encodeURIComponent(data.sessionId)}`,
        {
          headers: {
            Authorization: `Bearer ${secretKey}`,
          },
        },
      );

      if (!res.ok) {
        return { unlocked: false, message: "Could not verify payment session right now." };
      }

      const json = (await res.json()) as {
        payment_status?: string;
        status?: string;
      };

      if (json.payment_status === "paid") {
        return { unlocked: true };
      }

      return {
        unlocked: false,
        message:
          "Payment has not completed yet. If you just paid, wait a few seconds and refresh this page.",
      };
    } catch {
      return { unlocked: false, message: "Network error verifying payment." };
    }
  });
