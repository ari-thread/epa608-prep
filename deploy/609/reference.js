(function (root) {
  "use strict";
  const data = [
    { title: "Approved MVAC equipment standards", head: ["Equipment", "Standard"], rows: [
      ["CFC-12 recover/recycle", "Appendix A (SAE J1990)"],
      ["CFC-12 recover-only", "Appendix B (SAE J2209)"],
      ["Dual CFC-12/HFC-134a recover/recycle, common circuitry", "Appendix E (SAE J1770)"],
      ["HFC-134a recover/recycle or recover/recycle/recharge", "SAE J2788 (since Jan 1, 2008; replaced J2210)"],
      ["HFC-134a recover-only", "SAE J2810 (since Oct 31, 2008; replaced J1732)"],
      ["HFO-1234yf recover/recycle/recharge", "SAE J2843"],
      ["Recover-only for contaminated HFC-134a and/or HFO-1234yf", "SAE J2851"],
      ["HFC-134a and HFO-1234yf recover/recycle/recharge", "SAE J3030"],
      ["Equipment certifiers approved by EPA", "Intertek (formerly ETL) and UL"]
    ]},
    { title: "MVAC refrigerants (EPA figures)", head: ["Refrigerant", "GWP", "Ozone-depleting?", "Notes"], rows: [
      ["CFC-12", "10,900", "Yes", "Banned in new vehicles since 1994; label background white"],
      ["HFC-134a", "1,430", "No", "Label background sky blue; quick-connect service ports"],
      ["HFC-152a", "124", "No", "Flammable; acceptable for new MVACs only"],
      ["HFO-1234yf", "4", "No", "ASHRAE A2L, mildly flammable; acceptable for new MVACs only"],
      ["R-744 (CO2)", "1", "No", "Exempt from the 608 venting prohibition, not from Section 609 requirements"],
      ["Hydrocarbons (e.g., propane)", "—", "No", "Unacceptable in new and retrofit MVACs"]
    ]},
    { title: "Container fittings (EPA unique fittings table)", head: ["Refrigerant", "30-lb cylinders", "Small cans"], rows: [
      ["CFC-12", "7/16 in, 20 threads/in, right-hand", "7/16 in, 20 threads/in, right-hand"],
      ["HFC-134a", "1/2 in, 16 Acme, right-hand", "1/2 in, 16 Acme, right-hand"],
      ["HFO-1234yf", "1/2 in, 16, left-hand", "1/2 in, 16, left-hand"]
    ]},
    { title: "Key numbers", head: ["Item", "Value"], rows: [
      ["Recycled CFC-12 purity (Appendix A)", "Moisture 15 ppm, oil 4,000 ppm, noncondensable gases 330 ppm, by weight"],
      ["Recycled CFC-12 / HFC-134a purity standards", "SAE J1991 / SAE J2099"],
      ["Reclaimed refrigerant for MVAC recharge", "At or above ARI (AHRI) 700"],
      ["J2788 / J2810 recovery capability", "95% of refrigerant; J2788: 95% within 30 minutes at 70–75 °F"],
      ["Recovery container overfill protection", "Liquid fill not above 80% of rated volume at 21 °C"],
      ["Dual R-12/R-134a cross-contamination limit", "0.5% by weight"],
      ["CFC-12 small-container sales limit", "Containers under 20 lb only to Section 609 certified technicians"],
      ["DIY small cans of MVAC substitute refrigerant", "Designed for 2 lb or less, unique fitting, self-sealing valve"],
      ["Self-sealing valve leakage limit", "3.00 grams per year"],
      ["Record retention", "3 years, on-site for shops servicing MVACs for consideration"]
    ]},
    { title: "Core rules", head: ["Rule", "Summary"], rows: [
      ["Certification", "Anyone servicing an MVAC for consideration must be trained and certified by an EPA-approved Section 609 program"],
      ["Approved equipment", "Required for any service where refrigerant discharge can reasonably be expected, including top-offs"],
      ["Reuse", "Recovered refrigerant must be recycled or reclaimed before reuse, even in the same vehicle"],
      ["Venting", "Intentional venting of refrigerant, including from MVACs, is prohibited under Section 608"],
      ["Shop certification", "One-time statement to the EPA Regional Office that approved equipment is owned and properly used"],
      ["Unique fittings", "Each SNAP-approved MVAC refrigerant has unique fittings; adapters should not convert a fitting"],
      ["Retrofits", "Remove CFC-12 with approved equipment, change fittings, and replace or cover the label; no drop-ins"]
    ]}
  ];
  if (typeof module !== "undefined" && module.exports) module.exports = data;
  else root.EPA609_REFERENCE = data;
})(typeof window !== "undefined" ? window : globalThis);
