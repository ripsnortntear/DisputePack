// Server functions for Lemon Squeezy $9 checkout and order/license verification.
// Zero user dispute data is ever sent to these endpoints — only checkout/order verification.

import { createServerFn } from "@tanstack/react-start";
import crypto from "node:crypto";

export type CheckoutConfig = {
  configured: boolean;
  mode: "api" | "link" | "unconfigured";
  priceLabel: string;
};

export const getCheckoutConfig = createServerFn({ method: "GET" }).handler(
  async (): Promise<CheckoutConfig> => {
    const hasApi = Boolean(
      process.env.LEMONSQUEEZY_API_KEY &&
        process.env.LEMONSQUEEZY_STORE_ID &&
        process.env.LEMONSQUEEZY_VARIANT_ID,
    );
    const hasLink = Boolean(process.env.LEMONSQUEEZY_CHECKOUT_URL);

    return {
      configured: hasApi || hasLink,
      mode: hasApi ? "api" : hasLink ? "link" : "unconfigured",
      priceLabel: "$9",
    };
  },
);

export const createLemonCheckout = createServerFn({ method: "POST" })
  .inputValidator((data: { origin: string }) => ({
    origin: typeof data?.origin === "string" ? data.origin : "https://disputepack.org",
  }))
  .handler(async ({ data }): Promise<{ ok: true; url: string } | { ok: false; error: string }> => {
    const apiKey = process.env.LEMONSQUEEZY_API_KEY;
    const storeId = process.env.LEMONSQUEEZY_STORE_ID;
    const variantId = process.env.LEMONSQUEEZY_VARIANT_ID;
    const staticUrl = process.env.LEMONSQUEEZY_CHECKOUT_URL;

    // Validate origin to avoid open redirect abuse
    const safeOrigin = /^https?:\/\/[a-zA-Z0-9.-]+(:\d+)?$/.test(data.origin)
      ? data.origin
      : process.env.PUBLIC_SITE_URL || "https://disputepack.org";

    if (apiKey && storeId && variantId) {
      const packToken = crypto.randomBytes(16).toString("hex");
      const redirectUrl = `${safeOrigin}/build?unlock=${packToken}`;

      try {
        const res = await fetch("https://api.lemonsqueezy.com/v1/checkouts", {
          method: "POST",
          headers: {
            Accept: "application/vnd.api+json",
            "Content-Type": "application/vnd.api+json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            data: {
              type: "checkouts",
              attributes: {
                product_options: {
                  redirect_url: redirectUrl,
                  receipt_button_text: "Return to download clean PDF",
                  receipt_link_url: redirectUrl,
                },
                checkout_options: {
                  embed: false,
                  media: false,
                  logo: true,
                  button_color: "#b4522a",
                },
                checkout_data: {
                  custom: {
                    pack_token: packToken,
                  },
                },
              },
              relationships: {
                store: {
                  data: { type: "stores", id: String(storeId) },
                },
                variant: {
                  data: { type: "variants", id: String(variantId) },
                },
              },
            },
          }),
        });

        if (!res.ok) {
          return {
            ok: false,
            error: "Checkout provider returned an error. Please try again in a moment.",
          };
        }

        const json = (await res.json()) as {
          data?: { attributes?: { url?: string } };
        };
        const checkoutUrl = json?.data?.attributes?.url;
        if (!checkoutUrl) {
          return { ok: false, error: "Could not create checkout URL." };
        }
        return { ok: true, url: checkoutUrl };
      } catch {
        return { ok: false, error: "Network error connecting to checkout." };
      }
    }

    if (staticUrl) {
      return { ok: true, url: staticUrl };
    }

    return {
      ok: false,
      error:
        "Checkout is being finalized while our payment account is verified. You can download the free preview PDF in the meantime.",
    };
  });

export const verifyUnlockToken = createServerFn({ method: "POST" })
  .inputValidator((data: { token: string }) => ({
    token: typeof data?.token === "string" ? data.token.trim() : "",
  }))
  .handler(async ({ data }): Promise<{ unlocked: boolean; message?: string }> => {
    if (!data.token || data.token.length < 8) {
      return { unlocked: false, message: "Invalid unlock token." };
    }

    const apiKey = process.env.LEMONSQUEEZY_API_KEY;
    const storeId = process.env.LEMONSQUEEZY_STORE_ID;
    if (!apiKey || !storeId) {
      return { unlocked: false, message: "Checkout verification is not configured yet." };
    }

    try {
      // Check recent paid orders for this store matching custom pack_token
      const url = `https://api.lemonsqueezy.com/v1/orders?filter[store_id]=${encodeURIComponent(
        storeId,
      )}&page[size]=25`;
      const res = await fetch(url, {
        headers: {
          Accept: "application/vnd.api+json",
          Authorization: `Bearer ${apiKey}`,
        },
      });
      if (!res.ok) {
        return { unlocked: false, message: "Could not verify payment right now." };
      }

      const json = (await res.json()) as {
        data?: Array<{
          attributes?: {
            status?: string;
            first_order_item?: { variant_id?: number };
          };
        }>;
        meta?: {
          custom_data?: { pack_token?: string };
        };
      };

      // Also check individual order custom_data if present in Lemon Squeezy order payload
      const orders = json?.data ?? [];
      for (const order of orders) {
        const attrs = order.attributes as
          | {
              status?: string;
              custom_data?: { pack_token?: string };
            }
          | undefined;
        if (attrs?.status === "paid" && attrs?.custom_data?.pack_token === data.token) {
          return { unlocked: true };
        }
      }

      return {
        unlocked: false,
        message:
          "Payment is still confirming. Wait a few seconds and click Retry, or enter your receipt license key below.",
      };
    } catch {
      return { unlocked: false, message: "Network error verifying payment." };
    }
  });

export const verifyLicenseKey = createServerFn({ method: "POST" })
  .inputValidator((data: { licenseKey: string }) => ({
    licenseKey: typeof data?.licenseKey === "string" ? data.licenseKey.trim() : "",
  }))
  .handler(async ({ data }): Promise<{ unlocked: boolean; message?: string }> => {
    if (!data.licenseKey || data.licenseKey.length < 6) {
      return { unlocked: false, message: "Please enter a valid license key from your receipt." };
    }

    try {
      const res = await fetch("https://api.lemonsqueezy.com/v1/licenses/validate", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          license_key: data.licenseKey,
        }),
      });

      const json = (await res.json()) as {
        valid?: boolean;
        error?: string | null;
        meta?: { store_id?: number };
      };

      const expectedStoreId = process.env.LEMONSQUEEZY_STORE_ID;
      if (json.valid) {
        if (expectedStoreId && json.meta?.store_id && String(json.meta.store_id) !== expectedStoreId) {
          return { unlocked: false, message: "That license key is not for DisputePack." };
        }
        return { unlocked: true };
      }

      return {
        unlocked: false,
        message: json.error || "License key could not be validated. Check your receipt email.",
      };
    } catch {
      return { unlocked: false, message: "Network error validating license key." };
    }
  });
