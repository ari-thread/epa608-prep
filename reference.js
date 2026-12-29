(function (root) {
  "use strict";

  const evacuation = [
    ["Very high-pressure", "Any", "0 psig", "0 psig"],
    ["High-pressure", "Less than 200 lb", "0 psig", "0 psig"],
    ["High-pressure", "200 lb or more", "4 in Hg vacuum", "10 in Hg vacuum"],
    ["Medium-pressure", "Less than 200 lb", "4 in Hg vacuum", "10 in Hg vacuum"],
    ["Medium-pressure", "200 lb or more", "4 in Hg vacuum", "15 in Hg vacuum"],
    ["Low-pressure", "Any", "25 mm Hg absolute", "25 mm Hg absolute"]
  ];

  const sheets = [
    {
      id: "evacuation",
      title: "1. Required recovery levels",
      intro: "Before opening or disposing of an appliance, recover refrigerant to these levels. The date refers to when the recovery equipment was manufactured or imported.",
      tables: [
        { caption: "40 CFR §82.156(a), Table 1", head: ["Appliance", "Full charge", "Before Nov 15, 1993", "On/after Nov 15, 1993"], rows: evacuation },
        { caption: "Small appliances — 40 CFR §82.156(b)", head: ["Recovery equipment", "Compressor works", "Compressor does not work"], rows: [
          ["Before Nov 15, 1993", "80%", "80%"],
          ["On/after Nov 15, 1993", "90%", "80%"],
          ["Alternative, either case", "Evacuate to 4 in Hg vacuum", "Evacuate to 4 in Hg vacuum"]
        ] },
        { caption: "Pressure classes — 40 CFR §82.152 (liquid saturation pressure at 104°F)", head: ["Class", "Pressure", "Examples", "Certification"], rows: [
          ["Low", "Below 45 psia", "R-11, R-123, R-113, R-245fa", "Type III"],
          ["Medium", "45–170 psia", "R-12, R-134a, R-114, R-124, R-500", "Type II"],
          ["High", "170–355 psia", "R-22, R-407A, R-407C, R-410A, R-502, R-454B", "Type II"],
          ["Very high", "Above 355 psia, or critical temperature below 104°F", "R-13, R-23, R-503, R-508A, R-508B", "Type II"]
        ] }
      ],
      notes: [
        "Non-major repairs, when the appliance will not be evacuated to the atmosphere afterward: medium-, high-, and very high-pressure appliances may be opened at 0 psig or lower. Low-pressure appliances may be brought to no higher than 0 psig. Oil changes: no higher than 5 psig. §82.156(a)(1).",
        "Leaks: isolate leaking components where possible. Evacuate non-leaking components to Table 1, and leaking components as low as possible without substantially contaminating the refrigerant, never above 0 psig. §82.156(a)(2).",
        "System-dependent recovery equipment is limited to appliances with 15 lb or less, unless permanently attached as a pump-out unit. §82.156(e).",
        "R-32 note: published data put R-32 near 359 psia at 104°F, just above 355 psia. Under the literal definition that is very high-pressure; either way, a field-installed R-32 system requires Type II. R-454B is about 333 psia, which is high-pressure.",
        "Recovery for opening an appliance is different from dehydration. A vacuum pump removes air and moisture after service; it is not a recovery machine."
      ]
    },
    {
      id: "leaks",
      title: "2. Leak repair thresholds",
      intro: "Repair is required when the leak rate exceeds the applicable threshold. The two programs use the same percentages but cover different appliances.",
      tables: [
        { caption: "Which rule applies", head: ["Rule", "Refrigerant and full charge", "Exclusions / start"], rows: [
          ["Section 608 — §82.157", "50 lb or more; Class I or II ODS, or a blend containing one", "Does not apply to appliances containing only substitutes such as HFCs"],
          ["AIM Act — §84.106", "15 lb or more; HFCs and substitutes with GWP above 53", "Since Jan 1, 2026. Excludes residential and light-commercial AC and heat pumps, and appliances containing only ODS"]
        ] },
        { caption: "Annual leak-rate thresholds — both rules", head: ["Appliance category", "Threshold"], rows: [
          ["Industrial process refrigeration", "30%"],
          ["Commercial refrigeration", "20%"],
          ["Comfort cooling and other covered appliances", "10%"]
        ] },
        { caption: "Deadlines — both rules unless noted", head: ["Action", "Deadline"], rows: [
          ["Identify and repair leaks; complete initial verification", "30 days after refrigerant addition showing an exceedance; 120 days if an industrial process shutdown is required"],
          ["Initial verification test", "Before adding refrigerant back"],
          ["Follow-up verification test", "Within 10 days of successful initial verification, or within 10 days of returning to normal operation if evacuated"],
          ["Create retrofit / retirement plan", "Within 30 days of the triggering event"],
          ["Complete retrofit / retirement", "Within 1 year of the plan's date"],
          ["Extension for unavailable parts", "Up to 30 days after parts arrive; no more than 180 days total (270 with industrial shutdown)"],
          ["Follow-up inspections: commercial / industrial, 500 lb or more", "Every 3 months until 4 consecutive quarters without an exceedance"],
          ["Follow-up inspections: other covered appliances", "Once a year until 1 year without an exceedance"],
          ["Chronic leak report", "125% or more of full charge in a calendar year: report by March 1 of the next year"],
          ["Records", "At least 3 years"]
        ] }
      ],
      notes: [
        "Rolling-average leak rate = pounds added over the previous 365 days ÷ full charge × 100. Annualizing leak rate = (pounds added ÷ full charge) ÷ (days since last addition ÷ 365) × 100, using at most 365 days.",
        "Mothballing suspends repair deadlines until refrigerant is added again.",
        "AIM automatic leak detection: commercial refrigeration and industrial process refrigeration with 1,500 lb or more. Systems installed from Jan 1, 2026: at installation or within 30 days. Systems installed Jan 1, 2017–Dec 31, 2025: by Jan 1, 2027. §84.108.",
        "A December 9, 2026 EPA rule excludes road and intermodal container transport refrigeration units from the AIM Act leak-repair requirements, effective January 8, 2027.",
        "Exam note: ESCO has stated that AIM Act regulatory requirements will not be on the revised Section 608 exam. Learn them for field work; the timed simulator excludes questions marked AIM supplemental."
      ]
    },
    {
      id: "a2l",
      title: "3. A2L refrigerants and the AIM Act",
      intro: "A2L refrigerants are mildly flammable. There is no separate A2L certification; the appliance type determines whether Type I, II, III, or Universal is required.",
      tables: [
        { caption: "ASHRAE Standard 34 safety classes", head: ["Class", "Meaning", "Examples"], rows: [
          ["A / B", "A = lower toxicity; B = higher toxicity", "Toxicity boundary: occupational exposure limit of 400 ppm"],
          ["1", "No flame propagation", "R-410A (A1), R-134a (A1), R-123 (B1)"],
          ["2L", "Lower flammability; burning velocity 10 cm/s or less", "R-32, R-454B, R-1234yf"],
          ["2", "Flammable", "R-152a (A2)"],
          ["3", "Higher flammability", "R-290 propane, R-600a isobutane (A3)"]
        ] },
        { caption: "Common refrigerants — EPA GWP reference values", head: ["Refrigerant", "Composition", "Safety", "100-year GWP"], rows: [
          ["R-410A", "R-32 / R-125", "A1", "2,088"],
          ["R-32", "Single-component HFC", "A2L", "675"],
          ["R-454B", "R-32 / R-1234yf, 68.9% / 31.1%", "A2L", "465"],
          ["R-134a", "Single-component HFC", "A1", "1,430"],
          ["R-1234yf", "Single-component HFO", "A2L", "1"],
          ["R-1233zd(E)", "Low-pressure HCFO", "A1", "4"]
        ] },
        { caption: "A2L service checklist", head: ["Item", "What to do"], rows: [
          ["Cylinder connection", "A2L supply cylinders commonly use CGA-166 left-hand threads; A1 uses CGA-165 right-hand threads. Equipment service ports are commonly still right-hand threaded."],
          ["Cylinder and equipment markings", "Red band or red top on A2L cylinders. EPA requires red markings on equipment, including near service ports. Read the label to confirm the refrigerant."],
          ["Charging", "Withdraw zeotropic blends such as R-454B from the cylinder as liquid to preserve composition. Meter into vapor before feeding the suction side."],
          ["Retrofits", "R-32 and R-454B are approved for new equipment designed for them, not as drop-in replacements for existing R-410A systems."],
          ["Recovery", "Use recovery equipment certified for flammable refrigerants (UL 1963 Supplement SB), plus A2L-compatible detectors and tools. Recover A2L HFCs; they are not exempt from the venting ban."],
          ["Opening and brazing", "Recover refrigerant, ventilate, control ignition sources, and purge with dry nitrogen. Never use oxygen or compressed air."],
          ["UL 60335-2-40 detection", "A refrigerant detection system must start mitigation at 25% of the lower flammability limit, typically by running the indoor fan to disperse refrigerant. Do not bypass it."],
          ["Room charge limits", "UL 60335-2-40 bases allowable charge on the occupied room volume and requires control of internal ignition sources."]
        ] },
        { caption: "AIM Act milestones — supplemental field knowledge", head: ["Date", "Requirement"], rows: [
          ["2024–2028", "HFC production and consumption capped at 60% of baseline"],
          ["Jan 1, 2025", "GWP must be below 700 for new residential and light-commercial AC and heat pumps and comfort-cooling chillers; below 150 for new household refrigerators and freezers"],
          ["Jan 1, 2026", "HFC leak-repair rule begins at 15 lb for covered appliances"],
          ["Jan 1, 2027", "Automatic leak detection deadline for previously installed covered systems of 1,500 lb or more; EPA's previous Section 608 exam retired"],
          ["Jan 1, 2028", "HFC disposable-cylinder heel removal requirements begin"],
          ["2029", "HFC cap drops to 30% of baseline"],
          ["2036", "HFC cap reaches 15% of baseline, an 85% reduction"]
        ] }
      ],
      notes: [
        "The 700 GWP limit is not a ban on servicing existing R-410A equipment. Existing systems may continue to be repaired with the refrigerant on their nameplate.",
        "Sources: 40 CFR §§84.7, 84.54, 84.106, 84.108, 84.116; ASHRAE 34; UL 60335-2-40; EPA SNAP Rule 23 (2021); AHRI Guideline N."
      ]
    },
    {
      id: "core",
      title: "4. Core rules, cylinders, and exam format",
      tables: [
        { caption: "Certification", head: ["Type", "Coverage"], rows: [
          ["Type I", "Small appliances: factory manufactured, charged, and hermetically sealed with 5 lb or less"],
          ["Type II", "Medium-, high-, and very high-pressure appliances, except small appliances and MVACs"],
          ["Type III", "Low-pressure appliances"],
          ["Universal", "Core + Types I, II, and III"],
          ["Section 609", "Motor vehicle air conditioning; separate from Section 608"]
        ] },
        { caption: "Key rules", head: ["Topic", "Remember"], rows: [
          ["Venting — §82.154(a)", "Knowingly venting ODS and non-exempt substitutes, including HFCs and A2Ls, is prohibited during service and disposal. Only limited de minimis releases during good-faith recovery are allowed."],
          ["Exempt substitutes", "CO₂, nitrogen, and water in any application; others only in listed end uses, such as R-600a in household refrigerators."],
          ["Recover", "Remove refrigerant and store it externally without necessarily testing or processing it."],
          ["Recycle", "Clean refrigerant for reuse by the same owner, typically by oil separation and filtering."],
          ["Reclaim", "Reprocess to AHRI 700 specifications and verify by analysis. Generally required before used refrigerant is sold to a new owner."],
          ["Sales and records", "Restricted refrigerant may be sold to certified technicians or their employers. Keep sales records for 3 years."],
          ["Recovery cylinders", "Gray body, yellow top for standard recovery cylinders. Do not fill above 80%. Never refill disposable cylinders. DOT hydrostatic retest generally every 5 years."],
          ["Leak testing", "Use dry nitrogen with a pressure regulator and relief valve. Never use oxygen or compressed air."],
          ["Small-appliance disposal", "The final processor must recover refrigerant or verify recovery. Keep signed statements or contracts for 3 years."],
          ["Apprentices", "Registered apprentices may work only under close and continual supervision of a certified technician, for up to 2 years."]
        ] },
        { caption: "Low-pressure chillers", head: ["Topic", "Remember"], rows: [
          ["Leaks", "Chillers often run below atmospheric pressure, so air and moisture leak in. Excessive purging indicates a leak."],
          ["Leak testing", "Raise pressure first with controlled hot water or built-in heating. Typical maximum test pressure is 10 psig; rupture discs are typically 15 psig."],
          ["Recovery", "Remove liquid, then vapor, to 25 mm Hg absolute. Circulate or drain water to prevent freezing."],
          ["Charging", "Charge vapor first through the evaporator charging valve, until pressure is high enough to prevent freezing; then add liquid."]
        ] },
        { caption: "Exam format", head: ["Item", "Detail"], rows: [
          ["Questions", "25 per section; 100 for Universal"],
          ["Federal passing score", "70% for closed-book tests. On 25 questions, 17 = 68% (fail) and 18 = 72% (pass). Mail-in Type I: 84%."],
          ["ESCO passing score", "18 of 25 in each section (72%). Each section is scored separately."],
          ["2027 change", "EPA updated its test bank on August 28, 2026. The previous 2018 version must be retired by January 1, 2027. Existing certifications remain valid."]
        ] }
      ],
      notes: []
    }
  ];

  // Each item: [prompt, correct answer, wrong, wrong, wrong, explanation, citation]
  const drills = {
    evacuation: { title: "Evacuation levels", subtitle: "40 CFR §82.156 Table 1 and small-appliance recovery", items: [] },
    leaks: { title: "Leak repair thresholds", subtitle: "50 lb Section 608 vs. 15 lb AIM Act", items: [] },
    a2l: { title: "A2L and R-454B / R-32", subtitle: "Safety classes, cylinders, charging, and detection", items: [] }
  };

  const preferred = {
    "0 psig": ["4 in Hg vacuum", "10 in Hg vacuum", "25 mm Hg absolute"],
    "4 in Hg vacuum": ["0 psig", "10 in Hg vacuum", "15 in Hg vacuum"],
    "10 in Hg vacuum": ["4 in Hg vacuum", "15 in Hg vacuum", "0 psig"],
    "15 in Hg vacuum": ["10 in Hg vacuum", "4 in Hg vacuum", "25 mm Hg absolute"],
    "25 mm Hg absolute": ["15 in Hg vacuum", "10 in Hg vacuum", "0 psig"]
  };
  for (const row of evacuation) {
    for (const newer of [false, true]) {
      const correct = row[newer ? 3 : 2];
      const charge = row[1] === "Any" ? "any charge size" : row[1];
      drills.evacuation.items.push([
        row[0] + " appliance · " + charge + "\nRecovery machine made " + (newer ? "in 2019" : "in 1992") + ". Required recovery level?",
        correct, ...preferred[correct],
        row[0] + ", " + charge + ": " + row[2] + " with recovery equipment made before November 15, 1993; " + row[3] + " with equipment made on or after that date.",
        "40 CFR §82.156(a), Table 1"
      ]);
    }
  }
  drills.evacuation.items.push(
    ["Small appliance, working compressor\nRecovery machine made in 2021. Minimum percentage?", "90%", "80%", "70%", "95%", "Newer equipment must recover 90% if the compressor works, or the appliance must be evacuated to 4 in Hg vacuum.", "40 CFR §82.156(b)"],
    ["Small appliance, compressor not working\nRecovery machine made in 2021. Minimum percentage?", "80%", "90%", "70%", "60%", "If the compressor does not work, the minimum is 80%, or evacuate to 4 in Hg vacuum.", "40 CFR §82.156(b)"],
    ["Small appliance\nWhat single evacuation level satisfies the rule regardless of compressor condition?", "4 in Hg vacuum", "0 psig", "10 in Hg vacuum", "25 mm Hg absolute", "Evacuating to four inches of mercury vacuum is an alternative to the percentage requirements.", "40 CFR §82.156(b)(3)"],
    ["Pressure class\nLiquid saturation pressure of 120 psia at 104°F", "Medium-pressure", "Low-pressure", "High-pressure", "Very high-pressure", "Medium-pressure is 45 to 170 psia at 104°F.", "40 CFR §82.152"],
    ["Pressure class\nLiquid saturation pressure below 45 psia at 104°F", "Low-pressure", "Medium-pressure", "High-pressure", "Very high-pressure", "Below 45 psia at 104°F defines a low-pressure appliance.", "40 CFR §82.152"]
  );

  drills.leaks.items.push(
    ["Section 608 §82.157\nApplies to ODS appliances starting at what full charge?", "50 lb", "5 lb", "15 lb", "200 lb", "Section 608 leak repair applies to 50 lb or more of Class I or II refrigerant.", "40 CFR §82.157(a)"],
    ["AIM Act §84.106\nApplies to covered HFC appliances starting at what full charge?", "15 lb", "5 lb", "50 lb", "500 lb", "The AIM Act leak-repair threshold is 15 lb, effective January 1, 2026.", "40 CFR §84.106(a)"],
    ["Industrial process refrigeration\nLeak-rate threshold?", "30%", "20%", "10%", "35%", "Industrial process refrigeration: 30%.", "40 CFR §82.157(c)(2); §84.106(c)(2)"],
    ["Commercial refrigeration\nLeak-rate threshold?", "20%", "30%", "10%", "35%", "Commercial refrigeration: 20%.", "40 CFR §82.157(c)(2); §84.106(c)(2)"],
    ["Comfort cooling\nLeak-rate threshold?", "10%", "15%", "20%", "30%", "Comfort cooling and other covered appliances: 10%.", "40 CFR §82.157(c)(2); §84.106(c)(2)"],
    ["Standard repair deadline\nAfter adding refrigerant shows an exceeded leak rate", "30 days", "10 days", "60 days", "120 days", "Repairs and initial verification are due within 30 days.", "40 CFR §82.157(d)–(e); §84.106(d)–(e)"],
    ["Industrial process refrigeration\nRepair deadline when an industrial process shutdown is required", "120 days", "30 days", "90 days", "365 days", "The deadline extends to 120 days if an industrial process shutdown is required.", "40 CFR §82.157(d); §84.106(d)"],
    ["Follow-up verification\nSystem was evacuated and has returned to normal operation", "Within 10 days", "Within 24 hours", "Within 30 days", "Within 90 days", "Follow-up verification is due within 10 days.", "40 CFR §82.157(e)(2); §84.106(e)(2)"],
    ["Initial verification\nWhen is it performed?", "Before adding refrigerant back", "10 days after recharging", "At the next annual inspection", "Before the repair begins", "Initial verification shows the repair holds before refrigerant is added.", "40 CFR §82.157(e)(1); §84.106(e)(1)"],
    ["Owner chooses to retire the appliance\nDeadline to create the plan?", "30 days", "10 days", "6 months", "1 year", "A retrofit or retirement plan must be created within 30 days.", "40 CFR §82.157(h); §84.106(h)"],
    ["Chronic leak reporting\nWhat annual loss requires a report to EPA?", "125% of full charge", "10% of full charge", "50% of full charge", "100 lb in any system", "Leaking 125% or more of full charge in a calendar year must be reported by March 1 of the next year.", "40 CFR §82.157(j); §84.106(j)"],
    ["20 lb residential R-454B heat pump\nDoes the AIM Act §84.106 leak-repair rule apply?", "No — residential AC and heat pumps are excluded", "Yes — because it exceeds 15 lb", "Yes — because R-454B is A2L", "Only after the second leak", "Residential and light-commercial air conditioning and heat pumps are excluded from §84.106. Venting is still prohibited.", "40 CFR §84.106(a)(3)"],
    ["30 lb supermarket system using R-448A\nWhich leak-repair rule applies?", "AIM Act §84.106", "Section 608 §82.157", "Both rules", "Neither rule", "R-448A contains no ODS, so §82.157 does not apply. At 15 lb or more, a covered commercial HFC system falls under §84.106.", "40 CFR §82.157(a); §84.106(a)"],
    ["600 lb commercial R-22 system exceeded its leak rate\nInspection frequency?", "Every 3 months", "Every month", "Once a year", "Every 3 years", "Commercial and industrial systems with 500 lb or more need quarterly inspections until four clean quarters.", "40 CFR §82.157(g)(1)(i)"],
    ["AIM Act automatic leak detection\nCommercial refrigeration charge threshold?", "1,500 lb", "50 lb", "200 lb", "500 lb", "Automatic leak detection is required for covered commercial and industrial process refrigeration with 1,500 lb or more.", "40 CFR §84.108(a)"]
  );

  drills.a2l.items.push(
    ["ASHRAE 34\nWhat does A2L mean?", "Lower toxicity, lower flammability", "Higher toxicity, lower flammability", "Lower toxicity, no flame propagation", "Lower toxicity, higher flammability", "A = lower toxicity. 2L = lower flammability with a burning velocity of 10 cm/s or less.", "ASHRAE Standard 34"],
    ["A2L burning velocity\nMaximum for subclass 2L?", "10 cm/s", "1 cm/s", "40 cm/s", "100 cm/s", "Subclass 2L refrigerants have a maximum burning velocity of 10 cm/s.", "ASHRAE Standard 34"],
    ["R-454B\nWhat is it made of?", "R-32 and R-1234yf", "R-32 and R-125", "R-125 and R-134a", "R-290 only", "R-454B is a zeotropic blend of 68.9% R-32 and 31.1% R-1234yf.", "ASHRAE Standard 34"],
    ["R-32\nWhich description is correct?", "Single-component A2L HFC", "Zeotropic A1 blend", "A3 hydrocarbon", "Low-pressure HCFC", "R-32 is difluoromethane, a single-component A2L refrigerant.", "ASHRAE Standard 34"],
    ["A2L supply cylinder\nCommon left-hand-thread connection?", "CGA-166", "CGA-165", "CGA-540", "CGA-580", "CGA-166 is the left-hand connection used for A2L cylinders. CGA-165 is the corresponding right-hand A1 connection.", "CGA V-1; Arkema Forane cylinder guidance"],
    ["A2L cylinder marking\nWhat color warns of flammable refrigerant?", "Red band or red top", "Yellow top only", "Green band", "Blue band", "A2L cylinders have a red band or red top. Confirm the contents by reading the label.", "AHRI Guideline N; EPA SNAP Rule 23"],
    ["Charging R-454B\nHow should it leave the cylinder?", "As liquid", "As vapor", "As vapor after heating with a torch", "Either; composition never changes", "Withdraw zeotropic blends as liquid to keep the composition correct.", "ASHRAE Standard 34; EPA Section 608 Test Topics"],
    ["UL 60335-2-40\nAt what concentration must a refrigerant detection system start mitigation?", "25% of the LFL", "100% of the LFL", "50% of the upper flammability limit", "1 ppm", "The detection system must initiate a mitigating response at 25% of the lower flammability limit.", "UL 60335-2-40, Annex LL"],
    ["UL 60335-2-40\nTypical mitigation action?", "Run the indoor fan to disperse refrigerant", "Vent the remaining charge", "Turn off all fans and seal the room", "Switch the system to R-410A", "Circulating air disperses and dilutes leaked refrigerant.", "UL 60335-2-40"],
    ["A2L recovery\nWhich recovery machine is required?", "One certified for flammable refrigerants", "Any machine rated for R-22", "A standard vacuum pump", "Only a passive bag", "Recovery equipment must be certified for the refrigerant type. Flammable-refrigerant equipment follows UL 1963 Supplement SB.", "40 CFR §82.154(b); §82.158"],
    ["AIM Act Technology Transitions\nGWP limit for new residential AC systems?", "Below 700", "Below 150", "Below 2,088", "Below 1,400", "New residential and light-commercial AC and heat pumps generally must use refrigerants with GWP below 700.", "40 CFR §84.54(a)(1), (c)(1)"],
    ["Existing R-410A split system\nCan it be converted to R-454B by topping off?", "No — R-454B is for new equipment designed for it", "Yes — it is a drop-in", "Yes — after adding mineral oil", "Yes — if under 15 lb", "EPA listed these A2Ls only for new equipment designed for them.", "EPA SNAP Rule 23, 86 FR 24444 (2021)"],
    ["R-290 and R-600a\nASHRAE safety class?", "A3", "A2L", "A1", "B2L", "Propane and isobutane are higher-flammability A3 hydrocarbons.", "ASHRAE Standard 34"],
    ["AIM Act phasedown\nHFC allowance starting in 2036?", "15% of baseline", "60% of baseline", "30% of baseline", "0% of baseline", "The 2036 cap is 15% of baseline, an 85% reduction.", "40 CFR §84.7(a)"]
  );

  const data = { sheets, drills, evacuation };
  if (typeof module !== "undefined" && module.exports) module.exports = data;
  else root.EPA_REFERENCE = data;
})(typeof window !== "undefined" ? window : globalThis);
