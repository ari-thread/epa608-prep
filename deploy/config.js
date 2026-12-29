/* Owner settings. Edit this file before deploying. Never put secret API keys here. */
window.EPA_CONFIG = {
  siteName: "608 Field Prep",
  price: 19,

  // "stripe", "gumroad" or "lemonsqueezy"
  provider: "stripe",

  stripe: {
    checkoutUrl: "https://buy.stripe.com/4gM3cw7wO0AF73KgqHcIE00",
    productId: "prod_VtsrgnrRVjAo9d",
    priceId: "price_1Us56BIOhZqXcXBd1jQUN2Wo",
    paymentLinkId: "plink_1Us56EIOhZqXcXBdwxhkjXTi"
  },

  gumroad: {
    checkoutUrl: "",       // e.g. "https://yourname.gumroad.com/l/epa608"
    productId: "",         // Gumroad product ID shown with the license-key settings
    maxUses: 0             // 0 = no local usage limit
  },

  lemonsqueezy: {
    checkoutUrl: "",       // e.g. "https://yourstore.lemonsqueezy.com/buy/..."
    storeId: "",           // required numeric store ID
    productId: ""          // required numeric product ID
  },

  // Offline preview key for local testing. By default it only works on
  // localhost, 127.0.0.1, and pages opened directly from disk.
  demo: {
    enabled: true,
    key: "EPA608-DEMO-2027",
    localOnly: true
  },

  // Practice timers only. Confirm the actual time allowed with your test provider.
  examMinutes: {
    section: 30,
    universal: 120
  }
};
