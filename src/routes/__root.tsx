import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";

import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "DisputePack — Bank-ready chargeback evidence packets" },
    ],
    // Ad review refuses a site with no favicon, so every site starts with one.
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  notFoundComponent: () => <div>Page not found</div>,
  component: RootComponent,
});

function LaunchBanner() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("LAUNCH50");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="bg-[#16181d] px-4 py-3.5 text-center text-sm text-[#ebe8e2] sm:text-base print:hidden">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
        <span className="rounded-md bg-[#b4522a] px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-white uppercase">
          Launch offer
        </span>
        <span>
          Get 50% off your clean PDF (<strong>$4.50</strong> instead of $9) with code{" "}
          <button
            type="button"
            onClick={() => void handleCopy()}
            title="Copy promo code LAUNCH50"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/30 bg-white/15 px-2.5 py-1 font-mono text-sm font-semibold text-white transition hover:bg-white/25"
          >
            LAUNCH50
            <span className="font-sans text-xs font-normal text-[#d9d5cd]">
              {copied ? "Copied ✓" : "Copy"}
            </span>
          </button>{" "}
          at checkout.
        </span>
      </div>
    </div>
  );
}

function RootComponent() {
  return (
    <RootDocument>
      <LaunchBanner />
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
        <script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "6424815e93e34ad2b856da6caff30af7"}'
        />
      </body>
    </html>
  );
}
