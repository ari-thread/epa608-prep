/* 609 Field Prep settings. Never put secret API keys here. */
window.EPA609_CONFIG = {
  siteName: "609 Field Prep",
  price: 9,
  provider: "stripe",
  stripe: {
    checkoutUrl: "https://buy.stripe.com/4gMbJ2aJ0erv87O4HZcIE01",
    productId: "prod_VtvAaUCpAzSNlQ",
    priceId: "price_1Us7KKIOhZqXcXBdyQ5cvPlH",
    paymentLinkId: "plink_1Us7KNIOhZqXcXBdC1tnC87E"
  },
  sections: {
    cert: { name: "Certification & scope", desc: "Who must be certified, MVAC definitions, and 608 overlap" },
    equipment: { name: "Approved equipment", desc: "SAE J2788, J2810, J2843, J2851, J3030, and equipment rules" },
    refrigerants: { name: "Refrigerants & SNAP", desc: "R-12, R-134a, R-1234yf, fittings, labels, and retrofits" },
    service: { name: "Recovery & handling", desc: "Venting, recycling, reclamation, purity, and disposal" },
    sales: { name: "Sales & records", desc: "Shop certification, recordkeeping, and small-can sales" },
    safety: { name: "Safety", desc: "Flammable refrigerants, hydrocarbons, and contamination" }
  },
  examQuestions: 25,
  examMinutes: 30
};
