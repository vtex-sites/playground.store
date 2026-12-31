module.exports = {
  seo: {
    title: "FastStore Playground",
    description: "A fast and performant store framework",
    titleTemplate: "%s | Playground",
    author: "FastStore",
  },

  // Theming
  theme: "custom-theme",

  // Ecommerce Platform
  platform: "vtex",

  // Platform specific configs for API
  api: {
    storeId: "playground",
    workspace: "master",
    environment: "vtexcommercestable",
    hideUnavailableItems: true,
    incrementAddress: false,
  },

  // Default session
  session: {
    currency: {
      code: "BRL",
      symbol: "R$",
    },
    locale: "pt-BR",
    channel: '{"salesChannel":"1","regionId":""}',
    country: "BRA",
    deliveryMode: null,
    addressType: null,
    postalCode: null,
    geoCoordinates: null,
    person: null,
  },

  cart: {
    id: "",
    items: [],
    messages: [],
    shouldSplitItem: true,
  },

  // Production URLs
  // TEST ONLY (vtex/faststore#3671): security response headers. Do not merge.
  headers: [
    {
      source: "/:path*",
      headers: [
        { key: "Strict-Transport-Security", value: "max-age=300" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=()" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        {
          key: "Content-Security-Policy",
          value: "frame-ancestors 'self' https://*.myvtex.com",
        },
      ],
    },
  ],

  storeUrl: "https://playground.vtex.app",
  secureSubdomain: "https://secure.vtexfaststore.com/",
  checkoutUrl: "https://secure.vtexfaststore.com/checkout",
  loginUrl: "https://secure.vtexfaststore.com/api/io/login",
  accountUrl: "https://secure.vtexfaststore.com/api/io/account",

  previewRedirects: {
    home: "/",
    plp: "/electronics",
    search: "/s?q=orange",
    pdp: "/mouse/p",
  },

  // Lighthouse CI
  lighthouse: {
    server: process.env.BASE_SITE_URL || "http://localhost:3000",
    pages: {
      home: "/",
      pdp: "/mouse/p",
      collection: "/electronics",
    },
  },

  // E2E CI
  cypress: {
    pages: {
      home: "/",
      pdp: "/mouse/p",
      collection: "/electronics",
      collection_filtered:
        "/electronics/?category-1=electronics&marca=faststore&facets=category-1%2Cmarca%27",
      search: "/s?q=orange",
    },
    browser: "electron",
  },

  analytics: {
    // https://developers.google.com/tag-platform/tag-manager/web#standard_web_page_installation,
    gtmContainerId: "GTM-1234567",
  },

  // Redirects that need patterns (wildcards or regex) live in src/redirects.json.
  // Fixed one-to-one redirects are managed in the VTEX Admin (enableRedirects).
  async redirects() {
    return require("./src/redirects.json");
  },

  experimental: {
    nodeVersion: 24,
    cypressVersion: 12,
    enableRedirects: true,
  },

  vtexHeadlessCms: {
    webhookUrls: [
      "https://playground.myvtex.com/cms-releases/webhook-releases",
    ],
  },
};
