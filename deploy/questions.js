// Original practice questions. Not copied from the confidential EPA test bank.
// supplemental: true marks AIM Act field knowledge; ESCO has said AIM Act regulations are not on the revised Section 608 exam.
(function (root) {
  "use strict";
  const questions = [
  {
    "id": "C-001",
    "section": "core",
    "topic": "Environmental impact",
    "isA2L": false,
    "question": "Which element released from CFCs in the stratosphere is primarily responsible for destroying ozone?",
    "choices": [
      "Chlorine",
      "Hydrogen",
      "Carbon",
      "Nitrogen"
    ],
    "answerIndex": 0,
    "explanation": "Ultraviolet light breaks down CFCs in the stratosphere and releases chlorine, which catalytically destroys ozone. Hydrogen actually makes HCFCs break down more readily in the lower atmosphere, and carbon and nitrogen are not the ozone-destroying agents in CFCs.",
    "citation": "EPA Section 608 Test Topics, Core: Environmental Impacts"
  },
  {
    "id": "C-002",
    "section": "core",
    "topic": "Environmental impact",
    "isA2L": false,
    "question": "Which group lists only refrigerants with zero ozone depletion potential?",
    "choices": [
      "R-22, R-134a, and R-410A",
      "R-12, R-22, and R-123",
      "R-123, R-32, and R-454B",
      "R-134a, R-410A, and R-32"
    ],
    "answerIndex": 3,
    "explanation": "R-134a, R-410A, and R-32 are HFCs or HFC blends; they contain no chlorine. R-22 and R-123 are HCFCs and R-12 is a CFC, all of which contain chlorine. Zero ozone depletion does not mean zero global warming potential.",
    "citation": "EPA Section 608 Test Topics, Core: Environmental Impacts"
  },
  {
    "id": "C-003",
    "section": "core",
    "topic": "Environmental impact",
    "isA2L": false,
    "question": "Why do HCFCs generally have lower ozone depletion potentials than CFCs?",
    "choices": [
      "HCFCs contain no chlorine at all.",
      "HCFCs are heavier and never leave the equipment room.",
      "HCFCs contain hydrogen, so more of the molecule breaks down before reaching the stratosphere.",
      "HCFCs are flammable and burn off immediately after release."
    ],
    "answerIndex": 2,
    "explanation": "The hydrogen in an HCFC makes it less stable, allowing much of it to break down in the troposphere. HCFCs such as R-22 still contain chlorine, so their ozone depletion potential is lower than that of CFCs but not zero. Common HCFCs are not flammable.",
    "citation": "EPA Section 608 Test Topics, Core: Environmental Impacts"
  },
  {
    "id": "C-004",
    "section": "core",
    "topic": "Environmental impact",
    "isA2L": false,
    "question": "What is the main environmental concern with releasing R-410A, even though it does not deplete ozone?",
    "choices": [
      "It releases large amounts of stratospheric chlorine.",
      "It has a high global warming potential.",
      "It is a Class I ozone-depleting substance.",
      "It permanently removes nitrogen from the atmosphere."
    ],
    "answerIndex": 1,
    "explanation": "R-410A is an HFC blend with a 100-year GWP of 2,088 according to EPA. It contains no chlorine and is not a Class I substance, but it traps substantial heat in the atmosphere.",
    "citation": "EPA Technology Transitions GWP Reference Table"
  },
  {
    "id": "C-005",
    "section": "core",
    "topic": "Environmental impact",
    "isA2L": false,
    "question": "Which health effect is associated with depletion of the stratospheric ozone layer?",
    "choices": [
      "Increased skin cancer and cataracts from ultraviolet radiation",
      "Increased frostbite from colder surface air",
      "Carbon monoxide poisoning from outdoor air",
      "Hearing loss from higher atmospheric pressure"
    ],
    "answerIndex": 0,
    "explanation": "Stratospheric ozone absorbs harmful ultraviolet-B radiation. Less ozone means more UV reaches the surface, increasing skin cancer, cataracts, and damage to plants and marine life. Ozone depletion does not cause carbon monoxide poisoning.",
    "citation": "EPA Section 608 Test Topics, Core: Environmental Impacts"
  },
  {
    "id": "C-006",
    "section": "core",
    "topic": "Regulations",
    "isA2L": false,
    "question": "Which international agreement controls the worldwide phaseout of ozone-depleting substances?",
    "choices": [
      "Kyoto building code",
      "Geneva Convention",
      "Paris transit agreement",
      "Montreal Protocol"
    ],
    "answerIndex": 3,
    "explanation": "The Montreal Protocol is the international treaty that phases out production and consumption of ozone-depleting substances. In the United States, Title VI of the Clean Air Act implements these controls. The other choices are unrelated.",
    "citation": "Clean Air Act Title VI; EPA Section 608 Test Topics, Core"
  },
  {
    "id": "C-007",
    "section": "core",
    "topic": "Regulations",
    "isA2L": false,
    "question": "A customer owns an existing R-22 air conditioner that needs refrigerant in 2027. What is correct?",
    "choices": [
      "The system must be replaced because all R-22 use became illegal in 2020.",
      "It must be topped off with R-410A without recovering the R-22.",
      "It may still be serviced with recovered, reclaimed, or previously produced R-22.",
      "Any homeowner may buy bulk R-22 because the refrigerant is obsolete."
    ],
    "answerIndex": 2,
    "explanation": "The January 1, 2020 phaseout ended U.S. production and import of HCFC-22, with limited exceptions. Existing equipment may continue to operate and be serviced using remaining or reclaimed refrigerant. Mixing refrigerants is improper, and R-22 sales remain restricted.",
    "citation": "EPA, Phaseout of Class II Ozone-Depleting Substances; 40 CFR §82.154(c)"
  },
  {
    "id": "C-008",
    "section": "core",
    "topic": "Venting",
    "isA2L": false,
    "question": "Which release is treated as a de minimis release under Section 608?",
    "choices": [
      "Purging a system with R-410A to blow out debris",
      "A small loss when disconnecting low-loss hoses during a proper recovery",
      "Releasing recovered refrigerant from a cylinder to empty it",
      "Venting the charge of a refrigerator before scrapping it"
    ],
    "answerIndex": 1,
    "explanation": "De minimis releases are small releases that occur despite good-faith recovery or recycling performed according to the rules. Purging with refrigerant, emptying a recovery cylinder into the air, and venting at disposal are knowing releases and are prohibited.",
    "citation": "40 CFR §82.154(a)(1)–(3)"
  },
  {
    "id": "C-009",
    "section": "core",
    "topic": "Venting",
    "isA2L": false,
    "question": "Which statement about venting HFC refrigerants such as R-134a and R-410A is correct?",
    "choices": [
      "Knowingly venting them is prohibited, just as it is for CFCs and HCFCs.",
      "Venting them is allowed because they do not deplete ozone.",
      "Venting them is allowed only from appliances holding less than 50 pounds.",
      "Venting them is allowed if the appliance is being disposed of."
    ],
    "answerIndex": 0,
    "explanation": "The venting prohibition covers non-exempt substitute refrigerants, including HFCs, during maintenance, service, repair, and disposal. There is no general exemption based on a small charge or on disposal.",
    "citation": "40 CFR §82.154(a)"
  },
  {
    "id": "C-010",
    "section": "core",
    "topic": "Venting",
    "isA2L": false,
    "question": "Which refrigerant is exempt from the Section 608 venting prohibition in any application?",
    "choices": [
      "R-32",
      "R-410A",
      "R-134a",
      "Carbon dioxide (R-744)"
    ],
    "answerIndex": 3,
    "explanation": "Section 82.154(a)(1) exempts carbon dioxide, nitrogen, and water in any application. R-32, R-410A, and R-134a are non-exempt substitutes and must be recovered. An exemption from the venting ban does not remove other safety obligations.",
    "citation": "40 CFR §82.154(a)(1)"
  },
  {
    "id": "C-011",
    "section": "core",
    "topic": "Venting",
    "isA2L": true,
    "question": "Isobutane (R-600a) is exempt from the federal venting prohibition in a household refrigerator. What does that mean for the technician?",
    "choices": [
      "The refrigerator can be opened with a torch without checking the refrigerant.",
      "R-600a may now be used to retrofit any R-134a appliance.",
      "The refrigerant is still highly flammable and must be handled with appropriate fire precautions.",
      "All other refrigerants in household appliances are also exempt."
    ],
    "answerIndex": 2,
    "explanation": "The exemption applies only to listed substitutes in listed end uses. R-600a is an A3 hydrocarbon, so ignition hazards remain. The exemption does not approve retrofits and does not extend to HFCs used in other household appliances.",
    "citation": "40 CFR §82.154(a)(1)(ix); ASHRAE Standard 34"
  },
  {
    "id": "C-012",
    "section": "core",
    "topic": "Certification",
    "isA2L": false,
    "question": "Which activity requires Section 608 technician certification?",
    "choices": [
      "Painting the outside cabinet of a condenser",
      "Attaching gauges to an R-410A split system to add refrigerant",
      "Replacing insulation on the outside of a suction line",
      "Rewiring an external thermostat circuit without touching the refrigerant circuit"
    ],
    "answerIndex": 1,
    "explanation": "Attaching or detaching hoses and gauges, adding or removing refrigerant, and cutting refrigerant lines are activities expected to compromise the refrigerant circuit. Painting, replacing external insulation, and rewiring external circuits are not.",
    "citation": "40 CFR §82.152 (Technician); §82.161(a)"
  },
  {
    "id": "C-013",
    "section": "core",
    "topic": "Certification",
    "isA2L": false,
    "question": "Under what condition may an uncertified apprentice work on a refrigerant circuit?",
    "choices": [
      "The apprentice is properly registered and is closely and continually supervised by a certified technician.",
      "The apprentice has completed any online video course and works alone.",
      "The apprentice works only on HFC equipment, with no supervision.",
      "The apprentice has a letter from a customer allowing unsupervised work."
    ],
    "answerIndex": 0,
    "explanation": "The apprentice exemption requires registration with the Department of Labor or a recognized State Apprenticeship Council, lasts at most two years from first registration, and requires close and continual supervision by a certified technician. It is not limited to, or expanded by, the type of refrigerant.",
    "citation": "40 CFR §82.152 (Apprentice); §82.161(a)(2)"
  },
  {
    "id": "C-014",
    "section": "core",
    "topic": "Certification",
    "isA2L": false,
    "question": "A technician earned Universal certification in 2019. What must the technician do because of the 2027 exam change?",
    "choices": [
      "Retake all four sections before January 1, 2027.",
      "Retake only the Core section every three years.",
      "Apply to EPA for an A2L endorsement before servicing any equipment.",
      "Nothing to keep the certification; existing certifications remain valid."
    ],
    "answerIndex": 3,
    "explanation": "Section 608 credentials do not expire, and existing certifications remain valid after the exam update. Technicians must still follow current regulations. There is no separate federal A2L certification type.",
    "citation": "40 CFR §82.161(a)(5); ESCO Institute, EPA Section 608 FAQ (2026)"
  },
  {
    "id": "C-015",
    "section": "core",
    "topic": "Certification",
    "isA2L": false,
    "question": "A technician passed only an open-book, mail-in Type I exam. What is needed to obtain Universal certification?",
    "choices": [
      "Pass only Type II and Type III; the open-book Core counts.",
      "Nothing; any Type I credential automatically becomes Universal after two years.",
      "Pass a closed-book, proctored Core exam and the other required type sections.",
      "Submit the old mail-in answer sheet directly to EPA."
    ],
    "answerIndex": 2,
    "explanation": "Universal certification requires closed-book, proctored testing. A mail-in Type I test cannot be used toward Universal certification, so the Core must be retaken under proctored conditions. ESCO notes that the Type I portion itself does not need to be retaken.",
    "citation": "40 CFR Part 82, Subpart F, Appendix D(a); ESCO Institute, EPA Section 608 FAQ"
  },
  {
    "id": "C-016",
    "section": "core",
    "topic": "Certification",
    "isA2L": false,
    "question": "What is the federal passing score for a closed-book Section 608 certification test, and how many correct answers does that require out of 25?",
    "choices": [
      "70 percent; 17 correct answers",
      "70 percent; 18 correct answers",
      "84 percent; 21 correct answers",
      "60 percent; 15 correct answers"
    ],
    "answerIndex": 1,
    "explanation": "The federal minimum for closed-book tests is 70 percent. On a 25-question section, 17/25 is 68 percent, which fails, and 18/25 is 72 percent, which passes. The 84 percent score applies to mail-in Type I tests.",
    "citation": "40 CFR Part 82, Subpart F, Appendix D(e)"
  },
  {
    "id": "C-017",
    "section": "core",
    "topic": "Certification",
    "isA2L": false,
    "question": "Which certification covers motor vehicle air conditioners?",
    "choices": [
      "Section 609 certification",
      "Section 608 Type I only",
      "Section 608 Type III only",
      "No certification is ever required"
    ],
    "answerIndex": 0,
    "explanation": "Motor vehicle air conditioning is covered by Clean Air Act Section 609. Section 608 covers stationary appliances. A Section 608 credential alone does not authorize servicing MVAC systems for pay.",
    "citation": "40 CFR §82.161(a)(1)(vi); Clean Air Act §609"
  },
  {
    "id": "C-018",
    "section": "core",
    "topic": "Sales and records",
    "isA2L": false,
    "question": "How long must a refrigerant seller keep invoices showing the purchaser, date, and quantity of refrigerant sold?",
    "choices": [
      "30 days",
      "One year",
      "Ten years",
      "Three years"
    ],
    "answerIndex": 3,
    "explanation": "Sellers must retain refrigerant sales invoices for three years. Thirty days and one year are too short, and the rule does not require ten years.",
    "citation": "40 CFR §82.154(c)(3)"
  },
  {
    "id": "C-019",
    "section": "core",
    "topic": "Sales and records",
    "isA2L": false,
    "question": "Which buyer may legally purchase a 25-pound cylinder of R-454B for stationary air-conditioning work?",
    "choices": [
      "Any homeowner who signs a waiver",
      "Any person over 18 with a driver's license",
      "A contractor that employs a certified technician and provides proof to the seller",
      "Only a technician holding Type III certification"
    ],
    "answerIndex": 2,
    "explanation": "Sales restrictions apply to non-exempt substitutes, including R-454B. A certified technician, or an employer of one who provides proof, may buy it. Age or a homeowner waiver does not qualify the buyer, and Type III specifically is not required.",
    "citation": "40 CFR §82.154(c)(1)"
  },
  {
    "id": "C-020",
    "section": "core",
    "topic": "Three Rs",
    "isA2L": false,
    "question": "Removing refrigerant from an appliance and storing it in an external cylinder, without necessarily testing or processing it, is called:",
    "choices": [
      "Recycling",
      "Recovering",
      "Reclaiming",
      "Retrofitting"
    ],
    "answerIndex": 1,
    "explanation": "Recovery is simply removal and storage. Recycling cleans refrigerant for reuse, usually by oil separation and filter-driers. Reclaiming reprocesses refrigerant to purity specifications and verifies it by analysis. Retrofitting converts an appliance to another refrigerant.",
    "citation": "40 CFR §82.152 (Recover, Recycle, Reclaim)"
  },
  {
    "id": "C-021",
    "section": "core",
    "topic": "Three Rs",
    "isA2L": false,
    "question": "A technician wants to sell used refrigerant recovered from one customer to a different equipment owner. What is generally required?",
    "choices": [
      "The refrigerant must first be reclaimed by a certified reclaimer.",
      "The refrigerant may be sold after passing through a filter-drier once.",
      "The refrigerant may be sold if the buyer is told it is used.",
      "The refrigerant only needs to be stored for 30 days."
    ],
    "answerIndex": 0,
    "explanation": "Used refrigerant generally must be reclaimed by a certified reclaimer before it is sold to a new owner. Field recycling is enough only for reuse by the same owner. Disclosure or storage time does not replace reclamation.",
    "citation": "40 CFR §82.154(d); §82.164(a)"
  },
  {
    "id": "C-022",
    "section": "core",
    "topic": "Three Rs",
    "isA2L": false,
    "question": "Which standard is the basis for the purity specifications that reclaimed refrigerant must meet?",
    "choices": [
      "ASHRAE Standard 34",
      "UL 60335-2-40",
      "AHRI Standard 740",
      "AHRI Standard 700"
    ],
    "answerIndex": 3,
    "explanation": "Reclamation must meet specifications based on AHRI Standard 700. ASHRAE 34 covers refrigerant designations and safety classifications, UL 60335-2-40 is an equipment safety standard, and AHRI 740 covers recovery equipment performance.",
    "citation": "40 CFR §82.152 (Reclaim); §82.164(a)(1)"
  },
  {
    "id": "C-023",
    "section": "core",
    "topic": "Three Rs",
    "isA2L": false,
    "question": "Can refrigerant recovered from a unit be returned to another appliance owned by the same person without being recycled or reclaimed?",
    "choices": [
      "No, all recovered refrigerant must go to a reclaimer.",
      "Yes, and it may also be sold to any other owner.",
      "Yes, for stationary appliances, provided the refrigerant is suitable for that appliance.",
      "Only if the refrigerant is an HFC."
    ],
    "answerIndex": 2,
    "explanation": "Recovered refrigerant may go back into the appliance it came from or into another appliance owned by the same person, except for MVACs and MVAC-like appliances. Selling used refrigerant to a new owner generally requires reclamation.",
    "citation": "40 CFR §82.156(h); §82.154(d)"
  },
  {
    "id": "C-024",
    "section": "core",
    "topic": "Recovery",
    "isA2L": false,
    "question": "Why should different refrigerants never be mixed in the same recovery cylinder?",
    "choices": [
      "Mixing always makes the cylinder pressure drop to zero.",
      "The mixture is very difficult and expensive to separate and may have to be destroyed.",
      "Mixed refrigerants become exempt from the venting prohibition.",
      "The mixture automatically meets reclaimed-refrigerant specifications."
    ],
    "answerIndex": 1,
    "explanation": "Mixed refrigerants contaminate each other. Separation is costly, and contaminated mixtures may need to be destroyed. Mixing does not make refrigerant exempt or reclaimed.",
    "citation": "EPA Section 608 Test Topics, Core: Recovery Techniques; 40 CFR §82.164"
  },
  {
    "id": "C-025",
    "section": "core",
    "topic": "Recovery",
    "isA2L": false,
    "question": "Which change will generally speed up refrigerant recovery?",
    "choices": [
      "Using shorter hoses with a larger diameter",
      "Using longer hoses with a smaller diameter",
      "Heating the recovery cylinder",
      "Recovering only vapor from the start"
    ],
    "answerIndex": 0,
    "explanation": "Short, wide hoses reduce flow restriction. Long, narrow hoses slow recovery. Heating the recovery cylinder raises its pressure and works against transfer, and removing liquid first is usually faster than starting with vapor.",
    "citation": "EPA Section 608 Test Topics, Core and Type II: Recovery Techniques"
  },
  {
    "id": "C-026",
    "section": "core",
    "topic": "Dehydration",
    "isA2L": false,
    "question": "What is the purpose of evacuating a system with a vacuum pump after a repair and before charging?",
    "choices": [
      "Recover the refrigerant charge for reuse",
      "Increase the system's oil capacity",
      "Test the compressor's electrical windings",
      "Remove air and moisture"
    ],
    "answerIndex": 3,
    "explanation": "Dehydration removes air and moisture left after service. Refrigerant recovery is a separate step performed with recovery equipment before opening the system. Evacuation does not add oil or test windings.",
    "citation": "EPA Section 608 Test Topics, Core: Dehydration Evacuation"
  },
  {
    "id": "C-027",
    "section": "core",
    "topic": "Dehydration",
    "isA2L": false,
    "question": "During a standing vacuum test, an isolated system rises quickly from 500 microns and levels off at about 20,000 microns. What is the most likely cause?",
    "choices": [
      "A completely dry and leak-free system",
      "Too much refrigerant oil of the correct type",
      "Moisture remaining in the system",
      "Normal operation of the condenser fan"
    ],
    "answerIndex": 2,
    "explanation": "A rise that levels off below atmospheric pressure usually indicates moisture or residual refrigerant vaporizing. With a leak, pressure generally keeps rising toward atmospheric pressure. A dry, tight system holds a low micron reading. Oil quantity and fan operation do not explain this test result.",
    "citation": "EPA Section 608 Test Topics, Core: Dehydration Evacuation"
  },
  {
    "id": "C-028",
    "section": "core",
    "topic": "Dehydration",
    "isA2L": false,
    "question": "What problems does moisture cause inside a refrigeration system?",
    "choices": [
      "Lower head pressure in every case and better lubrication",
      "Ice at the metering device and acids that damage the compressor",
      "It converts HFC refrigerant into a CFC.",
      "It raises the oil's ability to absorb heat without any downside."
    ],
    "answerIndex": 1,
    "explanation": "Water can freeze at the expansion device and restrict flow. It also reacts with refrigerant and oil to form acids, which corrode components and damage compressor windings. It does not improve lubrication or change the refrigerant type.",
    "citation": "EPA Section 608 Test Topics, Core: Dehydration Evacuation"
  },
  {
    "id": "C-029",
    "section": "core",
    "topic": "Safety",
    "isA2L": false,
    "question": "Which gas should be used to pressure-test a refrigeration system for leaks?",
    "choices": [
      "Dry nitrogen, supplied through a pressure regulator",
      "Oxygen",
      "Compressed air mixed with refrigerant",
      "Acetylene"
    ],
    "answerIndex": 0,
    "explanation": "Dry nitrogen is inert and adds no moisture. Oxygen and compressed air can create a fire or explosion hazard with oil, and compressed air adds moisture. Acetylene is flammable. Always use a regulator and relief valve.",
    "citation": "EPA Section 608 Test Topics, Core: Safety"
  },
  {
    "id": "C-030",
    "section": "core",
    "topic": "Safety",
    "isA2L": false,
    "question": "What is the main danger of a large refrigerant release in an enclosed mechanical room?",
    "choices": [
      "The refrigerant will always ignite spontaneously.",
      "The refrigerant will raise oxygen levels to a dangerous concentration.",
      "The refrigerant will turn into harmless water vapor.",
      "The refrigerant can displace oxygen and cause suffocation."
    ],
    "answerIndex": 3,
    "explanation": "Most refrigerants are heavier than air and can displace oxygen in low or enclosed areas, even if they are nonflammable. They do not always ignite, and they neither increase oxygen nor become water.",
    "citation": "EPA Section 608 Test Topics, Core: Safety; ASHRAE Standard 15"
  },
  {
    "id": "C-031",
    "section": "core",
    "topic": "Cylinders",
    "isA2L": false,
    "question": "What color identifies a standard refillable recovery cylinder for nonflammable refrigerant?",
    "choices": [
      "Gray body with a red band",
      "Completely green body",
      "Gray body with a yellow top",
      "White body with a brown top"
    ],
    "answerIndex": 2,
    "explanation": "Standard recovery cylinders are gray with yellow tops. A red band or red top marks a flammable-refrigerant container. Cylinder color should always be confirmed by reading the label.",
    "citation": "EPA Section 608 Test Topics, Core: Safety; AHRI Guideline N"
  },
  {
    "id": "C-032",
    "section": "core",
    "topic": "Cylinders",
    "isA2L": false,
    "question": "Why should a recovery cylinder generally be filled to no more than 80 percent of capacity?",
    "choices": [
      "To keep the refrigerant from separating into its original elements",
      "To leave room for liquid refrigerant to expand as temperature rises",
      "To make the cylinder light enough to ship without labels",
      "To allow the remaining space to be filled with compressed air"
    ],
    "answerIndex": 1,
    "explanation": "Liquid expands when heated. The remaining space prevents hydrostatic pressure from building to the point of rupture or relief-device discharge. The limit has nothing to do with shipping labels, and air must never be added.",
    "citation": "EPA Section 608 Test Topics, Core: Safety; 49 CFR Part 173"
  },
  {
    "id": "C-033",
    "section": "core",
    "topic": "Cylinders",
    "isA2L": false,
    "question": "How should an empty disposable refrigerant cylinder be handled?",
    "choices": [
      "Recover any remaining heel as appropriate, and never refill the cylinder.",
      "Refill it with the same refrigerant from a recovery machine.",
      "Refill it with nitrogen and use it as a recovery cylinder.",
      "Puncture it while full so it can be recycled immediately."
    ],
    "answerIndex": 0,
    "explanation": "Disposable cylinders are not designed or approved for refilling. Refilling one can cause it to fail. Only DOT-approved refillable cylinders may be used for recovery.",
    "citation": "EPA Section 608 Test Topics, Core: Safety; 49 CFR Part 173"
  },
  {
    "id": "C-034",
    "section": "core",
    "topic": "Refrigeration cycle",
    "isA2L": false,
    "question": "In which component does refrigerant absorb heat and mostly change from liquid to vapor?",
    "choices": [
      "Condenser",
      "Compressor",
      "Liquid-line receiver",
      "Evaporator"
    ],
    "answerIndex": 3,
    "explanation": "Low-pressure refrigerant boils in the evaporator and absorbs heat. The condenser rejects heat and condenses vapor into liquid. The compressor raises vapor pressure, and the receiver stores liquid.",
    "citation": "EPA Section 608 Test Topics, Core: Refrigeration"
  },
  {
    "id": "C-035",
    "section": "core",
    "topic": "Gauges",
    "isA2L": false,
    "question": "A compound gauge reads 0 psig. What is the approximate absolute pressure at sea level?",
    "choices": [
      "0 psia",
      "29.9 psia",
      "14.7 psia",
      "30.7 psia"
    ],
    "answerIndex": 2,
    "explanation": "Absolute pressure equals gauge pressure plus atmospheric pressure, about 14.7 psi at standard conditions. A reading of 0 psig is atmospheric pressure, not a perfect vacuum.",
    "citation": "EPA Section 608 Test Topics, Type II: Refrigeration (pressure conversion)"
  },
  {
    "id": "C-036",
    "section": "core",
    "topic": "Lubricants",
    "isA2L": false,
    "question": "Which property of polyolester (POE) oil requires containers to be opened only when ready to use?",
    "choices": [
      "It evaporates completely within seconds at room temperature.",
      "It is highly hygroscopic and quickly absorbs moisture from air.",
      "It cannot be used with any HFC refrigerant.",
      "It freezes whenever it is exposed to nitrogen."
    ],
    "answerIndex": 1,
    "explanation": "POE oil readily absorbs moisture. Keep containers sealed and limit how long the system is open. POE is commonly used with HFC and HFO refrigerants; it does not evaporate or freeze on exposure to nitrogen.",
    "citation": "EPA Section 608 Test Topics, Core: Substitute Refrigerants and Oils"
  },
  {
    "id": "C-037",
    "section": "core",
    "topic": "Safety classification",
    "isA2L": true,
    "question": "Under ASHRAE Standard 34, what does the safety classification A2L mean?",
    "choices": [
      "Lower toxicity and lower flammability, with a low burning velocity",
      "Higher toxicity and no flame propagation",
      "Lower toxicity and high flammability",
      "Higher toxicity and high flammability"
    ],
    "answerIndex": 0,
    "explanation": "The letter A means lower toxicity and B means higher toxicity. Class 1 shows no flame propagation, 2L is lower flammability with low burning velocity, 2 is flammable, and 3 is higher flammability.",
    "citation": "ASHRAE Standard 34"
  },
  {
    "id": "C-038",
    "section": "core",
    "topic": "AIM Act",
    "isA2L": true,
    "question": "By what amount does the AIM Act ultimately reduce U.S. HFC production and consumption?",
    "choices": [
      "15 percent below baseline by 2036",
      "50 percent below baseline by 2027",
      "100 percent below baseline by 2027",
      "85 percent below baseline by 2036"
    ],
    "answerIndex": 3,
    "explanation": "The phasedown reaches 15 percent of baseline in 2036, which is an 85 percent reduction. It is a phasedown, not a complete ban, and it does not end all HFC use in 2027.",
    "citation": "40 CFR §84.7(a); AIM Act §103",
    "supplemental": true
  },
  {
    "id": "T1-001",
    "section": "type1",
    "topic": "Definitions",
    "isA2L": false,
    "question": "Which appliance meets the EPA definition of a small appliance?",
    "choices": [
      "A field-assembled split system containing 5 pounds of R-410A",
      "A supermarket rack containing 200 pounds of R-404A",
      "A factory-sealed household refrigerator containing 8 ounces of R-134a",
      "A low-pressure chiller containing 800 pounds of R-123"
    ],
    "answerIndex": 2,
    "explanation": "A small appliance is fully manufactured, charged, and hermetically sealed at the factory with five pounds or less of refrigerant. A field-assembled split system is not factory hermetically sealed, and the other systems hold far more refrigerant.",
    "citation": "40 CFR §82.152 (Small appliance)"
  },
  {
    "id": "T1-002",
    "section": "type1",
    "topic": "Definitions",
    "isA2L": false,
    "question": "What is the maximum factory charge for an appliance to be classified as a small appliance?",
    "choices": [
      "10 pounds",
      "5 pounds",
      "15 pounds",
      "50 pounds"
    ],
    "answerIndex": 1,
    "explanation": "The small-appliance limit is five pounds or less. Fifteen pounds relates to system-dependent recovery equipment and to AIM Act leak rules; 50 pounds is the Section 608 leak-repair threshold.",
    "citation": "40 CFR §82.152 (Small appliance)"
  },
  {
    "id": "T1-003",
    "section": "type1",
    "topic": "Definitions",
    "isA2L": true,
    "question": "A window air conditioner was factory sealed with 2 pounds of R-32. Which certification is the minimum needed to service its refrigerant circuit?",
    "choices": [
      "Type I",
      "Type II",
      "Type III",
      "Section 609"
    ],
    "answerIndex": 0,
    "explanation": "A factory-sealed room air conditioner with five pounds or less is a small appliance, regardless of whether it uses an A2L refrigerant. Type II covers larger medium-, high-, and very high-pressure appliances, Type III covers low-pressure appliances, and Section 609 covers motor vehicles.",
    "citation": "40 CFR §82.152; §82.161(a)(1)"
  },
  {
    "id": "T1-004",
    "section": "type1",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "Using recovery equipment built in 2020, what percentage of refrigerant must be recovered from a small appliance whose compressor is working?",
    "choices": [
      "80 percent",
      "70 percent",
      "100 percent",
      "90 percent"
    ],
    "answerIndex": 3,
    "explanation": "For recovery equipment manufactured on or after November 15, 1993, the requirement is 90 percent when the compressor works and 80 percent when it does not. Alternatively, the technician may evacuate the appliance to 4 inches of mercury vacuum. The rule does not require 100 percent.",
    "citation": "40 CFR §82.156(b)"
  },
  {
    "id": "T1-005",
    "section": "type1",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "Using recovery equipment built after November 15, 1993, what percentage must be recovered from a small appliance with a compressor that does not work?",
    "choices": [
      "90 percent",
      "60 percent",
      "80 percent",
      "95 percent"
    ],
    "answerIndex": 2,
    "explanation": "With newer recovery equipment, an inoperative compressor lowers the required percentage to 80 percent because the appliance compressor cannot help move refrigerant. The 90 percent figure applies when the compressor functions.",
    "citation": "40 CFR §82.156(b)(2)"
  },
  {
    "id": "T1-006",
    "section": "type1",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "What recovery percentage applies to a small appliance when using recovery equipment manufactured before November 15, 1993?",
    "choices": [
      "90 percent, whether or not the compressor works",
      "80 percent, whether or not the compressor works",
      "80 percent only if the compressor works; otherwise nothing",
      "50 percent if the compressor does not work"
    ],
    "answerIndex": 1,
    "explanation": "Older recovery equipment must recover 80 percent of the refrigerant. The distinction between working and nonworking compressors applies to equipment made on or after November 15, 1993.",
    "citation": "40 CFR §82.156(b)(1)"
  },
  {
    "id": "T1-007",
    "section": "type1",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "Instead of measuring a recovery percentage, to what level may a technician evacuate a small appliance?",
    "choices": [
      "4 inches of mercury vacuum",
      "25 mm Hg absolute",
      "15 inches of mercury vacuum",
      "500 psig"
    ],
    "answerIndex": 0,
    "explanation": "Evacuating a small appliance to 4 inches of mercury vacuum satisfies the small-appliance recovery rule. The 25 mm Hg absolute level applies to low-pressure appliances, and 500 psig is a positive pressure.",
    "citation": "40 CFR §82.156(b)(3)"
  },
  {
    "id": "T1-008",
    "section": "type1",
    "topic": "Recovery techniques",
    "isA2L": false,
    "question": "A refrigerator compressor does not run. How should a technician set up system-dependent (passive) recovery?",
    "choices": [
      "Install one fitting on the low side only.",
      "Connect only to the fresh-water line.",
      "Cut both lines open to the atmosphere before connecting anything.",
      "Install access fittings on both the high and low sides."
    ],
    "answerIndex": 3,
    "explanation": "When the compressor is inoperative, refrigerant is trapped on both sides of the metering device. Accessing both high and low sides allows recovery from the whole circuit. Cutting lines open would vent refrigerant.",
    "citation": "EPA Section 608 Test Topics, Type I: Recovery Techniques"
  },
  {
    "id": "T1-009",
    "section": "type1",
    "topic": "Recovery techniques",
    "isA2L": false,
    "question": "When using passive recovery on a small appliance with a working compressor, what should the technician do?",
    "choices": [
      "Remove the compressor oil before recovering any refrigerant.",
      "Heat the recovery cylinder with a torch.",
      "Run the compressor to help move refrigerant out.",
      "Disable the compressor and access neither side."
    ],
    "answerIndex": 2,
    "explanation": "EPA guidance says to operate a functioning compressor during system-dependent recovery because it helps push refrigerant out. The compressor should be monitored to avoid overheating. Oil is removed only after recovery, and open flames must not be used on refrigerant containers.",
    "citation": "EPA Section 608 Test Topics, Type I: Recovery Techniques"
  },
  {
    "id": "T1-010",
    "section": "type1",
    "topic": "Definitions",
    "isA2L": false,
    "question": "What distinguishes self-contained recovery equipment from system-dependent recovery equipment?",
    "choices": [
      "Self-contained equipment can only be used on small appliances.",
      "Self-contained equipment removes refrigerant without help from the appliance's components.",
      "Self-contained equipment releases refrigerant through a vent hose.",
      "Self-contained equipment never needs a recovery cylinder or storage device."
    ],
    "answerIndex": 1,
    "explanation": "Self-contained recovery equipment has its own means of removing refrigerant. System-dependent equipment relies on the appliance's compressor or internal pressure. Both types still need to capture the refrigerant.",
    "citation": "40 CFR §82.152 (Self-contained and system-dependent recovery equipment)"
  },
  {
    "id": "T1-011",
    "section": "type1",
    "topic": "Access fittings",
    "isA2L": false,
    "question": "What feature must a small appliance containing a regulated refrigerant have to allow refrigerant removal?",
    "choices": [
      "A process stub",
      "A liquid receiver",
      "A purge unit",
      "A pair of Schrader valves on a rooftop condenser"
    ],
    "answerIndex": 0,
    "explanation": "Small appliances must have a process stub, a length of tubing that provides access and can be resealed after service. Other appliances generally need a servicing aperture. Receivers and purge units are not required.",
    "citation": "40 CFR §82.154(e); §82.152 (Process stub)"
  },
  {
    "id": "T1-012",
    "section": "type1",
    "topic": "Access fittings",
    "isA2L": false,
    "question": "What should be done with a temporary solderless piercing access valve at the end of service?",
    "choices": [
      "Leave it in place as the permanent service port.",
      "Loosen it slightly to check for residual pressure.",
      "Cover it with electrical tape and leave it attached.",
      "Remove it and permanently seal the process stub."
    ],
    "answerIndex": 3,
    "explanation": "Solderless piercing valves are prone to leaking over time. EPA test topics specify removing them at the conclusion of service; the stub is then crimped and permanently sealed. Tape or loosening the valve would not provide a reliable seal.",
    "citation": "EPA Section 608 Test Topics, Type I: Recovery Techniques"
  },
  {
    "id": "T1-013",
    "section": "type1",
    "topic": "Disposal",
    "isA2L": false,
    "question": "Who is responsible for ensuring refrigerant is recovered from a household refrigerator before final disposal?",
    "choices": [
      "Only the original manufacturer",
      "No one, because household units are exempt",
      "The final processor, such as a scrap recycler or landfill operator",
      "The electric utility that served the home"
    ],
    "answerIndex": 2,
    "explanation": "The final processor must recover remaining refrigerant or verify through a signed statement or contract that it was recovered. Household refrigerators are not exempt from disposal recovery.",
    "citation": "40 CFR §82.155(b)"
  },
  {
    "id": "T1-014",
    "section": "type1",
    "topic": "Disposal",
    "isA2L": false,
    "question": "Is Section 608 certification required for a person who only disposes of small appliances?",
    "choices": [
      "No, and the refrigerant may be released.",
      "No, but the refrigerant must still be recovered properly.",
      "Yes, Universal certification is always required.",
      "Yes, unless the appliance uses an HFC."
    ],
    "answerIndex": 1,
    "explanation": "Persons disposing of small appliances, MVACs, and MVAC-like appliances are not required to be certified. Recovery is still required, including for HFCs. Servicing or repairing a small appliance does require certification.",
    "citation": "40 CFR §82.161(a)(1)(vii); §82.155"
  },
  {
    "id": "T1-015",
    "section": "type1",
    "topic": "Disposal",
    "isA2L": false,
    "question": "How long must a final processor keep signed statements verifying refrigerant recovery from small appliances?",
    "choices": [
      "Three years",
      "Six months",
      "One year",
      "Indefinitely, for the life of the company"
    ],
    "answerIndex": 0,
    "explanation": "Final processors must keep copies of signed statements or contracts on site for three years. The other periods do not match the rule.",
    "citation": "40 CFR §82.155(c)"
  },
  {
    "id": "T1-016",
    "section": "type1",
    "topic": "Disposal",
    "isA2L": false,
    "question": "What information must a signed recovery statement for a discarded small appliance include?",
    "choices": [
      "Only the brand of the appliance",
      "The homeowner's Social Security number",
      "The purchase price of the appliance",
      "Name and address of the person who recovered the refrigerant, and the recovery date"
    ],
    "answerIndex": 3,
    "explanation": "A signed statement must include the name and address of the person who recovered the refrigerant and the date of recovery. The other items are not the required verification.",
    "citation": "40 CFR §82.155(b)(2)"
  },
  {
    "id": "T1-017",
    "section": "type1",
    "topic": "Refrigerant identification",
    "isA2L": false,
    "question": "A small appliance has an unreadable nameplate. What is the best way to determine which refrigerant it contains?",
    "choices": [
      "Assume it is R-22 because most small appliances use R-22.",
      "Release a little refrigerant and identify it by smell.",
      "Use other equipment labels or manufacturer information and a suitable refrigerant identifier.",
      "Add R-410A and see whether the pressure looks normal."
    ],
    "answerIndex": 2,
    "explanation": "The refrigerant must be identified before recovery to avoid mixing. Check available markings, manufacturer data, or an identifier. Guessing, smelling refrigerant, or adding another refrigerant can contaminate equipment and expose the technician.",
    "citation": "EPA Section 608 Test Topics, Type I: Recovery Techniques"
  },
  {
    "id": "T1-018",
    "section": "type1",
    "topic": "Refrigerant identification",
    "isA2L": false,
    "question": "A cylinder of recovered refrigerant has been sitting long enough to reach room temperature. Its pressure is much higher than the pressure-temperature chart value for that refrigerant. What does this suggest?",
    "choices": [
      "The refrigerant is definitely pure.",
      "Air or other noncondensables, or a different refrigerant, may be present.",
      "The cylinder is definitely empty.",
      "The cylinder temperature must be below absolute zero."
    ],
    "answerIndex": 1,
    "explanation": "At a stable temperature, a pure refrigerant's pressure should match its saturation pressure. Higher pressure indicates noncondensable gases such as air or contamination with another refrigerant. It does not prove purity or emptiness.",
    "citation": "EPA Section 608 Test Topics, Type I: Recovery Techniques"
  },
  {
    "id": "T1-019",
    "section": "type1",
    "topic": "Recovery techniques",
    "isA2L": false,
    "question": "Why might a technician apply gentle heat or strike the compressor during passive recovery from a small appliance?",
    "choices": [
      "To help release refrigerant trapped in the compressor oil",
      "To convert the refrigerant into a different type",
      "To permanently increase the appliance's cooling capacity",
      "To test the rupture disc of the recovery cylinder"
    ],
    "answerIndex": 0,
    "explanation": "Refrigerant dissolves in compressor oil. Warming the compressor or striking it can help drive that refrigerant out so more can be recovered. These actions do not change refrigerant chemistry or improve capacity.",
    "citation": "EPA Section 608 Test Topics, Type I: Recovery Techniques"
  },
  {
    "id": "T1-020",
    "section": "type1",
    "topic": "Safety",
    "isA2L": false,
    "question": "What can form when R-12 or R-22 is exposed to an open flame or high heat?",
    "choices": [
      "Pure oxygen and nitrogen",
      "Only harmless water vapor",
      "Additional usable refrigerant",
      "Toxic decomposition products, including phosgene and hydrogen halides"
    ],
    "answerIndex": 3,
    "explanation": "Halogenated refrigerants decompose at high temperatures into poisonous and corrosive products such as phosgene, hydrogen chloride, and hydrogen fluoride. Recover refrigerant before brazing and keep the area ventilated.",
    "citation": "EPA Section 608 Test Topics, Type I: Safety"
  },
  {
    "id": "T1-021",
    "section": "type1",
    "topic": "Hydrocarbons",
    "isA2L": true,
    "question": "Which safety classification applies to R-600a used in many newer household refrigerators?",
    "choices": [
      "A1",
      "A2L",
      "A3",
      "B1"
    ],
    "answerIndex": 2,
    "explanation": "Isobutane (R-600a) is a hydrocarbon with lower toxicity and higher flammability, class A3. R-134a is A1, R-32 and R-454B are A2L, and R-123 is B1.",
    "citation": "ASHRAE Standard 34"
  },
  {
    "id": "T1-022",
    "section": "type1",
    "topic": "Hydrocarbons",
    "isA2L": true,
    "question": "Before brazing a sealed refrigerator that used R-600a, what should the technician do?",
    "choices": [
      "Begin brazing immediately because hydrocarbons are exempt from the venting ban.",
      "Remove the hydrocarbon refrigerant and purge the circuit with dry nitrogen, controlling ignition sources.",
      "Add oxygen to the circuit to neutralize the hydrocarbon.",
      "Mix the remaining hydrocarbon with R-134a to make it nonflammable."
    ],
    "answerIndex": 1,
    "explanation": "R-600a is highly flammable even where its release is exempt. Remove it, purge with an inert gas such as dry nitrogen, ventilate, and control ignition sources. Oxygen increases fire risk, and mixing refrigerants contaminates the system.",
    "citation": "40 CFR §82.154(a)(1); EPA SNAP hydrocarbon use conditions; ASHRAE Standard 34"
  },
  {
    "id": "T1-023",
    "section": "type1",
    "topic": "A2L small appliances",
    "isA2L": true,
    "question": "A factory-sealed portable room air conditioner contains 1.5 pounds of R-32. Must the R-32 be recovered during service?",
    "choices": [
      "Yes. R-32 is a non-exempt substitute and must be recovered.",
      "No. All mildly flammable refrigerants are exempt.",
      "No. Charges under 2 pounds may always be vented.",
      "Only if the unit is less than one year old."
    ],
    "answerIndex": 0,
    "explanation": "R-32 is not on the list of exempt substitutes. The venting prohibition and recovery requirements apply to A2L HFCs regardless of the small charge size.",
    "citation": "40 CFR §82.154(a); §82.156(b)"
  },
  {
    "id": "T1-024",
    "section": "type1",
    "topic": "Recovery equipment",
    "isA2L": true,
    "question": "Which additional safety standard applies to newer recovery equipment certified for flammable refrigerants from small appliances?",
    "choices": [
      "AHRI Standard 700",
      "UL 60335-2-89 only",
      "ASHRAE Standard 62.1",
      "UL 1963, Supplement SB"
    ],
    "answerIndex": 3,
    "explanation": "Recovery equipment for flammable refrigerants is certified under Appendix B4, based on AHRI 740 and UL 1963 Supplement SB. AHRI 700 is a refrigerant purity standard, and ASHRAE 62.1 concerns ventilation.",
    "citation": "40 CFR §82.158(e)(4); 40 CFR Part 82, Subpart F, Appendix B4"
  },
  {
    "id": "T1-025",
    "section": "type1",
    "topic": "Recovery equipment",
    "isA2L": false,
    "question": "What must be installed on all hoses of certified recovery equipment to minimize refrigerant loss?",
    "choices": [
      "Manual purge valves that vent to air",
      "Oxygen sensors",
      "Low-loss fittings",
      "Copper capillary tubes"
    ],
    "answerIndex": 2,
    "explanation": "Certified recovery and recycling equipment must have low-loss fittings on all hoses. These close automatically or manually when disconnected. Venting purge valves would increase emissions.",
    "citation": "40 CFR §82.158(d)(7); §82.152 (Low-loss fitting)"
  },
  {
    "id": "T1-026",
    "section": "type1",
    "topic": "Charging",
    "isA2L": false,
    "question": "How should a small appliance with a critically charged capillary-tube system be charged?",
    "choices": [
      "Fill until the suction line reaches outdoor ambient pressure.",
      "Measure the charge by weight according to the manufacturer's specifications.",
      "Add refrigerant until the compressor housing sweats.",
      "Charge by doubling the amount printed on the nameplate."
    ],
    "answerIndex": 1,
    "explanation": "Small capillary-tube appliances are critical-charge systems, so the correct amount is weighed in. Estimating by appearance or adding extra refrigerant leads to poor performance or compressor damage.",
    "citation": "EPA Section 608 Test Topics, Core: Refrigeration; appliance manufacturer charging instructions"
  },
  {
    "id": "T1-027",
    "section": "type1",
    "topic": "AIM Act",
    "isA2L": true,
    "question": "Since January 1, 2025, what GWP limit applies to regulated HFCs used in newly manufactured household refrigerators and freezers?",
    "choices": [
      "The refrigerant must have a GWP below 150.",
      "The refrigerant must have a GWP below 700.",
      "The refrigerant must have a GWP below 2,200.",
      "There is no GWP limit for household refrigerators."
    ],
    "answerIndex": 0,
    "explanation": "Under the Technology Transitions rule, newly manufactured or imported household refrigerators and freezers cannot use regulated substances or blends with a GWP of 150 or greater starting January 1, 2025. The 700 limit applies to residential air conditioning.",
    "citation": "40 CFR §84.54(a)(3)",
    "supplemental": true
  },
  {
    "id": "T1-028",
    "section": "type1",
    "topic": "Recovery equipment",
    "isA2L": false,
    "question": "A technician completes recovery from a small appliance. Why should the recovery cylinder be checked before the next job?",
    "choices": [
      "To release excess pressure into the room",
      "To add air and test the relief valve",
      "To change its label to whatever refrigerant is next",
      "To confirm its contents and remaining capacity so refrigerants are not mixed and the cylinder is not overfilled"
    ],
    "answerIndex": 3,
    "explanation": "Checking the label and weight prevents cross-contamination and overfilling. Releasing pressure, adding air, or relabeling a cylinder with the wrong refrigerant are unsafe or illegal.",
    "citation": "EPA Section 608 Test Topics, Core and Type I: Recovery Techniques; 40 CFR §82.156(g)"
  },
  {
    "id": "T2-001",
    "section": "type2",
    "topic": "Pressure definitions",
    "isA2L": false,
    "question": "EPA classifies a high-pressure appliance by the refrigerant's liquid saturation pressure at 104°F. What is that range?",
    "choices": [
      "Below 45 psia",
      "45 to 170 psia",
      "Above 355 psia only",
      "170 to 355 psia"
    ],
    "answerIndex": 3,
    "explanation": "High-pressure appliances use refrigerants with a liquid saturation pressure between 170 and 355 psia at 104°F. Below 45 psia is low pressure, 45 to 170 psia is medium pressure, and above 355 psia is very high pressure.",
    "citation": "40 CFR §82.152 (High-pressure appliance)"
  },
  {
    "id": "T2-002",
    "section": "type2",
    "topic": "Pressure definitions",
    "isA2L": false,
    "question": "Which certification covers a field-installed commercial system using R-134a, a medium-pressure refrigerant?",
    "choices": [
      "Type I",
      "Type III",
      "Type II",
      "No certification"
    ],
    "answerIndex": 2,
    "explanation": "Type II covers medium-, high-, and very high-pressure appliances other than small appliances and MVACs. Type III is only for low-pressure appliances, and Type I is only for factory-sealed small appliances.",
    "citation": "40 CFR §82.161(a)(1)(ii)"
  },
  {
    "id": "T2-003",
    "section": "type2",
    "topic": "Pressure definitions",
    "isA2L": false,
    "question": "Which refrigerant is an example of a very high-pressure refrigerant under EPA's definitions?",
    "choices": [
      "R-123",
      "R-23",
      "R-134a",
      "R-245fa"
    ],
    "answerIndex": 1,
    "explanation": "EPA lists R-13, R-23, R-503, R-508A, and R-508B as very high-pressure examples. R-123 and R-245fa are low-pressure refrigerants, and R-134a is medium-pressure.",
    "citation": "40 CFR §82.152 (Very high-pressure appliance)"
  },
  {
    "id": "T2-004",
    "section": "type2",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "A technician is replacing the compressor on an R-410A system containing 12 pounds. Using recovery equipment made after November 15, 1993, what level is required?",
    "choices": [
      "0 psig",
      "10 inches Hg vacuum",
      "15 inches Hg vacuum",
      "25 mm Hg absolute"
    ],
    "answerIndex": 0,
    "explanation": "High-pressure appliances with less than 200 pounds must be evacuated to 0 psig, regardless of the recovery machine's age. Deeper vacuums apply to larger high-pressure systems and to medium-pressure systems.",
    "citation": "40 CFR §82.156(a), Table 1"
  },
  {
    "id": "T2-005",
    "section": "type2",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "An R-22 commercial system holds exactly 200 pounds. What recovery level applies with a recovery machine manufactured in 2018?",
    "choices": [
      "0 psig",
      "4 inches Hg vacuum",
      "15 inches Hg vacuum",
      "10 inches Hg vacuum"
    ],
    "answerIndex": 3,
    "explanation": "The higher threshold begins at 200 pounds or more, so exactly 200 pounds requires 10 inches Hg vacuum for a high-pressure appliance with newer equipment. Four inches applies to older equipment, and 15 inches applies to large medium-pressure appliances.",
    "citation": "40 CFR §82.156(a), Table 1"
  },
  {
    "id": "T2-006",
    "section": "type2",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "A high-pressure appliance contains 350 pounds of R-410A. What is required if the recovery machine was manufactured before November 15, 1993?",
    "choices": [
      "10 inches Hg vacuum",
      "15 inches Hg vacuum",
      "4 inches Hg vacuum",
      "25 mm Hg absolute"
    ],
    "answerIndex": 2,
    "explanation": "For high-pressure appliances of 200 pounds or more, recovery equipment made before November 15, 1993 must reach 4 inches Hg vacuum. Newer equipment must reach 10 inches Hg vacuum.",
    "citation": "40 CFR §82.156(a), Table 1"
  },
  {
    "id": "T2-007",
    "section": "type2",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "A medium-pressure R-134a appliance contains 80 pounds. What recovery level is required using post-1993 recovery equipment?",
    "choices": [
      "0 psig",
      "10 inches Hg vacuum",
      "4 inches Hg vacuum",
      "15 inches Hg vacuum"
    ],
    "answerIndex": 1,
    "explanation": "Medium-pressure appliances under 200 pounds require 10 inches Hg vacuum with newer recovery equipment. The same size high-pressure appliance would require only 0 psig.",
    "citation": "40 CFR §82.156(a), Table 1"
  },
  {
    "id": "T2-008",
    "section": "type2",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "A medium-pressure appliance contains 600 pounds. What recovery level is required with recovery equipment built in 2022?",
    "choices": [
      "15 inches Hg vacuum",
      "10 inches Hg vacuum",
      "4 inches Hg vacuum",
      "0 psig"
    ],
    "answerIndex": 0,
    "explanation": "Medium-pressure appliances with 200 pounds or more require 15 inches Hg vacuum when using recovery equipment manufactured on or after November 15, 1993. Ten inches applies to smaller medium-pressure systems.",
    "citation": "40 CFR §82.156(a), Table 1"
  },
  {
    "id": "T2-009",
    "section": "type2",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "What recovery level applies to a very high-pressure appliance?",
    "choices": [
      "15 inches Hg vacuum with newer equipment",
      "25 mm Hg absolute with all equipment",
      "10 inches Hg vacuum if the charge exceeds 200 pounds",
      "0 psig with either older or newer recovery equipment"
    ],
    "answerIndex": 3,
    "explanation": "Table 1 sets very high-pressure appliances at 0 psig for recovery equipment made both before and on or after November 15, 1993.",
    "citation": "40 CFR §82.156(a), Table 1"
  },
  {
    "id": "T2-010",
    "section": "type2",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "Which repair is considered major maintenance, service, or repair?",
    "choices": [
      "Replacing a Schrader valve core",
      "Tightening a service-port cap",
      "Replacing a condenser",
      "Replacing an external fan motor"
    ],
    "answerIndex": 2,
    "explanation": "Major maintenance involves removing the compressor, condenser, evaporator, or auxiliary heat exchange coil, or uncovering more than four square inches of flow area for more than 15 minutes. The other tasks do not meet that definition.",
    "citation": "40 CFR §82.152 (Major maintenance, service, or repair)"
  },
  {
    "id": "T2-011",
    "section": "type2",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "A technician performs a non-major repair on a high-pressure system and will not evacuate the appliance to the atmosphere afterward. What is the minimum action allowed?",
    "choices": [
      "Open the appliance at full operating pressure.",
      "Evacuate the appliance to no higher than 0 psig before opening it.",
      "Vent half the charge and leave the rest.",
      "Evacuate to 25 mm Hg absolute in every case."
    ],
    "answerIndex": 1,
    "explanation": "For non-major repairs where the appliance will not be evacuated to the atmosphere after completion, medium-, high-, and very high-pressure appliances may be opened after being reduced to 0 psig or lower. Opening at operating pressure or venting is not allowed.",
    "citation": "40 CFR §82.156(a)(1)(i)"
  },
  {
    "id": "T2-012",
    "section": "type2",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "A leaking high-pressure system cannot reach the required vacuum. What must the technician do with the leaking components?",
    "choices": [
      "Isolate them where possible and evacuate them as far as possible without substantially contaminating the refrigerant, never above 0 psig.",
      "Open them immediately at whatever pressure remains.",
      "Add nitrogen and vent the mixture outdoors.",
      "Continue pulling a deep vacuum indefinitely while drawing air into the recovery cylinder."
    ],
    "answerIndex": 0,
    "explanation": "Leaking and non-leaking components must be isolated where possible. Non-leaking parts must meet Table 1. Leaking parts are evacuated to the lowest attainable level without substantially contaminating recovered refrigerant, and that level may not exceed 0 psig.",
    "citation": "40 CFR §82.156(a)(2)"
  },
  {
    "id": "T2-013",
    "section": "type2",
    "topic": "Recovery equipment",
    "isA2L": false,
    "question": "When may portable system-dependent recovery equipment be used?",
    "choices": [
      "On any appliance up to 200 pounds",
      "Only on appliances above 50 pounds",
      "On all low-pressure chillers",
      "Only on appliances with 15 pounds of refrigerant or less"
    ],
    "answerIndex": 3,
    "explanation": "System-dependent equipment may not be used with appliances containing more than 15 pounds unless it is permanently attached to the appliance as a pump-out unit.",
    "citation": "40 CFR §82.156(e)"
  },
  {
    "id": "T2-014",
    "section": "type2",
    "topic": "Recovery techniques",
    "isA2L": false,
    "question": "What is the fastest way to begin recovering refrigerant from a large high-pressure system?",
    "choices": [
      "Recover vapor only",
      "Recover oil only",
      "Recover liquid refrigerant first",
      "Start by heating the recovery cylinder"
    ],
    "answerIndex": 2,
    "explanation": "Liquid recovery removes much more mass per unit of time than vapor recovery. After the liquid is removed, the remaining vapor is recovered. Heating the recovery cylinder slows the process.",
    "citation": "EPA Section 608 Test Topics, Type II: Recovery Techniques"
  },
  {
    "id": "T2-015",
    "section": "type2",
    "topic": "Recovery techniques",
    "isA2L": false,
    "question": "After a system reaches the required recovery level, the technician isolates it and waits a few minutes. The pressure rises above the required level. What is the likely cause?",
    "choices": [
      "The system has become completely free of refrigerant.",
      "Refrigerant remaining in the oil or as liquid is vaporizing.",
      "The recovery cylinder has become too cold.",
      "The vacuum pump has added nitrogen to the system."
    ],
    "answerIndex": 1,
    "explanation": "Refrigerant dissolved in oil or remaining as liquid continues to vaporize, raising pressure. The technician must wait and recover again until the required level holds. A rise does not show that the system is empty.",
    "citation": "EPA Section 608 Test Topics, Type II: Recovery Techniques; 40 CFR §82.156(a)"
  },
  {
    "id": "T2-016",
    "section": "type2",
    "topic": "Recovery techniques",
    "isA2L": false,
    "question": "Which action helps speed recovery by lowering the pressure in the recovery cylinder?",
    "choices": [
      "Cooling the recovery cylinder",
      "Heating the recovery cylinder",
      "Placing the recovery cylinder in direct sunlight",
      "Adding compressed air to the recovery cylinder"
    ],
    "answerIndex": 0,
    "explanation": "Cooling the receiving cylinder lowers its pressure, increasing the pressure difference that drives refrigerant into it. Heating the cylinder raises its pressure. Adding air contaminates the refrigerant.",
    "citation": "EPA Section 608 Test Topics, Type II: Recovery Techniques"
  },
  {
    "id": "T2-017",
    "section": "type2",
    "topic": "Recovery techniques",
    "isA2L": false,
    "question": "Before switching a recovery machine to a different refrigerant, what should the technician do?",
    "choices": [
      "Add some of the new refrigerant to the old cylinder.",
      "Vent the machine's contents indoors.",
      "Do nothing, because recovery machines separate refrigerants automatically.",
      "Clear residual refrigerant and change filters or oil as directed by the manufacturer."
    ],
    "answerIndex": 3,
    "explanation": "Residual refrigerant in the recovery machine can contaminate the next cylinder. Follow the manufacturer's procedure to remove it. Recovery machines do not separate mixed refrigerants.",
    "citation": "EPA Section 608 Test Topics, Type II: Recovery Techniques; 40 CFR §82.156(g)"
  },
  {
    "id": "T2-018",
    "section": "type2",
    "topic": "Leak detection",
    "isA2L": false,
    "question": "Which observation can indicate a refrigerant leak on a hermetic high-pressure system?",
    "choices": [
      "A clean, dry coil surface",
      "Normal superheat and subcooling",
      "Oil traces around fittings or joints",
      "A full column of liquid refrigerant at the receiver"
    ],
    "answerIndex": 2,
    "explanation": "Refrigerant leaks often carry oil out of the system, leaving oily residue. Excessive superheat is another sign of low charge. Normal readings and a clean surface do not indicate a leak.",
    "citation": "EPA Section 608 Test Topics, Type II: Leak Detection"
  },
  {
    "id": "T2-019",
    "section": "type2",
    "topic": "Leak detection",
    "isA2L": false,
    "question": "What is the preferred gas for leak testing a high-pressure system after refrigerant recovery?",
    "choices": [
      "Oxygen",
      "Dry nitrogen",
      "Acetylene",
      "Compressed shop air"
    ],
    "answerIndex": 1,
    "explanation": "Dry nitrogen is the preferred leak-test gas because it is inert and dry. Oxygen and compressed air can react dangerously with oil, and acetylene is flammable.",
    "citation": "EPA Section 608 Test Topics, Type II: Leak Detection"
  },
  {
    "id": "T2-020",
    "section": "type2",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "Section 608 leak-repair requirements in §82.157 currently apply to appliances containing which refrigerants?",
    "choices": [
      "50 pounds or more of an ozone-depleting refrigerant or a blend containing one",
      "Any amount of any refrigerant",
      "15 pounds or more of R-410A only",
      "5 pounds or more of carbon dioxide"
    ],
    "answerIndex": 0,
    "explanation": "Since April 10, 2020, §82.157 applies to appliances with a full charge of 50 or more pounds of Class I or Class II refrigerant, or blends containing one. HFC appliances are addressed separately under 40 CFR Part 84.",
    "citation": "40 CFR §82.157(a)"
  },
  {
    "id": "T2-021",
    "section": "type2",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "What are the current Section 608 leak-rate thresholds for industrial process refrigeration, commercial refrigeration, and comfort cooling?",
    "choices": [
      "35%, 35%, and 15%",
      "10%, 20%, and 30%",
      "20%, 30%, and 10%",
      "30%, 20%, and 10%"
    ],
    "answerIndex": 3,
    "explanation": "The thresholds are 30 percent for industrial process refrigeration, 20 percent for commercial refrigeration, and 10 percent for comfort cooling and other appliances. The 35/35/15 values are obsolete.",
    "citation": "40 CFR §82.157(c)(2)"
  },
  {
    "id": "T2-022",
    "section": "type2",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "An R-22 comfort-cooling system with 100 pounds of charge exceeds its leak-rate threshold. Within how many days must the leaks generally be repaired?",
    "choices": [
      "10 days",
      "90 days",
      "30 days",
      "180 days"
    ],
    "answerIndex": 2,
    "explanation": "Leaks must be repaired within 30 days of the refrigerant addition that shows the threshold was exceeded. Industrial process refrigeration gets 120 days if an industrial process shutdown is required. Ten days is the follow-up verification period.",
    "citation": "40 CFR §82.157(d)"
  },
  {
    "id": "T2-023",
    "section": "type2",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "When must the initial verification test be performed after a leak repair that required evacuating the appliance?",
    "choices": [
      "Thirty days after recharging",
      "After the repair and before adding refrigerant back",
      "Only at the next annual inspection",
      "Before locating the leak"
    ],
    "answerIndex": 1,
    "explanation": "The initial verification test confirms the repair before refrigerant is added back to the appliance. The follow-up verification test occurs after the system returns to normal operation.",
    "citation": "40 CFR §82.152; §82.157(e)(1)"
  },
  {
    "id": "T2-024",
    "section": "type2",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "An evacuated appliance is repaired, passes its initial verification test, and returns to normal operating conditions. When is the follow-up verification test due?",
    "choices": [
      "Within 10 days",
      "Within 30 days",
      "Within 120 days",
      "Within one year"
    ],
    "answerIndex": 0,
    "explanation": "The follow-up test is due within 10 days of a successful initial verification test, or within 10 days of reaching normal operating conditions if the appliance was evacuated.",
    "citation": "40 CFR §82.157(e)(2)"
  },
  {
    "id": "T2-025",
    "section": "type2",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "A commercial R-22 refrigeration appliance containing 800 pounds exceeded the applicable leak rate. How often are leak inspections required afterward?",
    "choices": [
      "Once every five years",
      "Only when the owner sells the building",
      "Every week for the life of the appliance",
      "Every three months, until four consecutive quarters show no exceedance"
    ],
    "answerIndex": 3,
    "explanation": "Commercial and industrial process refrigeration appliances with 500 pounds or more require quarterly inspections until the appliance stays within its leak rate for four quarters in a row. Smaller covered appliances require annual inspections.",
    "citation": "40 CFR §82.157(g)(1)"
  },
  {
    "id": "T2-026",
    "section": "type2",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "An owner decides to retire a leaking covered appliance instead of repairing it. What is required?",
    "choices": [
      "Continue adding refrigerant indefinitely without a plan.",
      "Retire the appliance within 10 days without documenting anything.",
      "Create a retrofit or retirement plan within 30 days and complete the work within one year of the plan.",
      "Notify the refrigerant manufacturer within five years."
    ],
    "answerIndex": 2,
    "explanation": "The owner or operator must create a plan within 30 days and finish the retrofit or retirement within one year of the plan's date, unless an extension applies.",
    "citation": "40 CFR §82.157(h)"
  },
  {
    "id": "T2-027",
    "section": "type2",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "A covered appliance leaks 125 percent or more of its full charge in a calendar year. By when must the owner report it to EPA?",
    "choices": [
      "December 31 of the same year",
      "March 1 of the following year",
      "Within 24 hours",
      "No report is required"
    ],
    "answerIndex": 1,
    "explanation": "Chronically leaking appliances that leak 125 percent or more of full charge in a calendar year must be reported by March 1 of the subsequent year, describing efforts to find and repair leaks.",
    "citation": "40 CFR §82.157(j)"
  },
  {
    "id": "T2-028",
    "section": "type2",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "Using the rolling-average method, a 200-pound system received 30 pounds of refrigerant over the past 365 days. What is its leak rate?",
    "choices": [
      "15 percent",
      "30 percent",
      "6.7 percent",
      "150 percent"
    ],
    "answerIndex": 0,
    "explanation": "The rolling-average leak rate is refrigerant added divided by full charge: 30 ÷ 200 = 0.15, or 15 percent. That would exceed the 10 percent comfort-cooling threshold but not the 20 percent commercial or 30 percent industrial thresholds.",
    "citation": "40 CFR §82.152 (Leak rate)"
  },
  {
    "id": "T2-029",
    "section": "type2",
    "topic": "Safety",
    "isA2L": false,
    "question": "Why must a hermetic compressor never be energized while the system is under a deep vacuum?",
    "choices": [
      "The compressor will reverse the direction of the refrigerant cycle permanently.",
      "The vacuum will turn the compressor oil into refrigerant.",
      "The compressor will draw in too much liquid refrigerant.",
      "The motor can overheat or arc internally because refrigerant does not cool it and the vacuum reduces insulation."
    ],
    "answerIndex": 3,
    "explanation": "Hermetic compressor motors depend on refrigerant flow for cooling. Energizing one in a deep vacuum can overheat the motor and cause electrical arcing. Break the vacuum appropriately before starting.",
    "citation": "EPA Section 608 Test Topics, Type II: Safety"
  },
  {
    "id": "T2-030",
    "section": "type2",
    "topic": "Components",
    "isA2L": false,
    "question": "What is the function of a suction-line accumulator?",
    "choices": [
      "Store liquid refrigerant leaving the condenser",
      "Remove noncondensable gases automatically",
      "Prevent liquid refrigerant from entering the compressor",
      "Raise the pressure of discharge vapor"
    ],
    "answerIndex": 2,
    "explanation": "The accumulator is on the suction side and traps liquid so it does not slug the compressor. The receiver stores liquid on the high side. Purge units remove noncondensables, and the compressor raises discharge pressure.",
    "citation": "EPA Section 608 Test Topics, Type II: Refrigeration"
  },
  {
    "id": "T2-031",
    "section": "type2",
    "topic": "Components",
    "isA2L": false,
    "question": "Where is liquid refrigerant normally stored in a high-pressure system that has a receiver?",
    "choices": [
      "Between the evaporator and the compressor",
      "Between the condenser and the metering device",
      "Inside the compressor crankcase",
      "Between the compressor and the condenser"
    ],
    "answerIndex": 1,
    "explanation": "A receiver stores condensed liquid refrigerant on the high side, after the condenser and before the metering device. The line between evaporator and compressor carries suction vapor.",
    "citation": "EPA Section 608 Test Topics, Type II: Refrigeration"
  },
  {
    "id": "T2-032",
    "section": "type2",
    "topic": "A2L service",
    "isA2L": true,
    "question": "Can R-454B be used as a drop-in replacement in an existing R-410A split system?",
    "choices": [
      "No. It may be used only in new equipment designed and listed for that refrigerant.",
      "Yes. The operating pressures are close enough.",
      "Yes, if the technician also replaces the filter-drier.",
      "Yes, if the charge is reduced by 10 percent."
    ],
    "answerIndex": 0,
    "explanation": "EPA listed R-454B and R-32 for residential and light commercial air conditioning only in new equipment designed for them. Equipment built for nonflammable refrigerants may have ignition sources. Changing a filter-drier or charge amount does not make a retrofit acceptable.",
    "citation": "EPA SNAP Rule 23, 86 FR 24444 (2021); 40 CFR Part 82, Subpart G"
  },
  {
    "id": "T2-033",
    "section": "type2",
    "topic": "A2L service",
    "isA2L": true,
    "question": "How should R-454B be removed from its cylinder when charging a system?",
    "choices": [
      "As vapor from the top of an upright cylinder",
      "Either way, because R-454B is a single-component refrigerant",
      "Only after mixing it with nitrogen in the cylinder",
      "As liquid, then throttled to vapor if the equipment needs vapor charging"
    ],
    "answerIndex": 3,
    "explanation": "R-454B is a zeotropic blend of R-32 and R-1234yf. Removing vapor changes the composition because the components boil at different rates. Draw liquid from the cylinder to preserve the blend, and meter it into vapor before it enters the suction side if needed.",
    "citation": "ASHRAE Standard 34; EPA Section 608 Test Topics, Core: Substitute Refrigerants"
  },
  {
    "id": "T2-034",
    "section": "type2",
    "topic": "A2L service",
    "isA2L": true,
    "question": "Which statement correctly compares R-32 and R-454B?",
    "choices": [
      "R-32 is a blend; R-454B is a single-component refrigerant.",
      "Both are A1 refrigerants.",
      "R-32 is a single-component refrigerant; R-454B is a blend of R-32 and R-1234yf.",
      "Both contain chlorine and deplete ozone."
    ],
    "answerIndex": 2,
    "explanation": "R-32 is difluoromethane, a single compound. R-454B combines R-32 and HFO-1234yf. Both are A2L, and neither contains chlorine.",
    "citation": "ASHRAE Standard 34; EPA Technology Transitions GWP Reference Table"
  },
  {
    "id": "T2-035",
    "section": "type2",
    "topic": "A2L cylinders",
    "isA2L": true,
    "question": "Which cylinder connection is used on many A2L refrigerant supply cylinders to distinguish them from A1 cylinders?",
    "choices": [
      "CGA-165 right-hand thread",
      "CGA-166 left-hand thread",
      "A standard garden-hose thread",
      "An oxygen cylinder connection"
    ],
    "answerIndex": 1,
    "explanation": "Arkema, for example, uses CGA-166 left-hand threads on A2L cylinders instead of the CGA-165 right-hand thread used on A1 cylinders. The reverse thread helps prevent cross-connection. Equipment service ports themselves commonly remain right-hand threaded.",
    "citation": "CGA V-1, CGA-166; Arkema Forane A2L cylinder guidance; Copeland A2L Servicing Best Practices"
  },
  {
    "id": "T2-036",
    "section": "type2",
    "topic": "A2L cylinders",
    "isA2L": true,
    "question": "What marking identifies a cylinder containing a flammable A2L refrigerant?",
    "choices": [
      "A red band or red top, along with the refrigerant label",
      "A yellow top on a gray body, with no other label needed",
      "A green band indicating oxygen service",
      "No marking is used on A2L cylinders"
    ],
    "answerIndex": 0,
    "explanation": "A2L cylinders carry a red band or red top to warn that the contents are flammable. Always confirm the refrigerant by its label. A gray cylinder with a yellow top is the traditional recovery-cylinder marking.",
    "citation": "AHRI Guideline N; EPA SNAP Rule 23, 86 FR 24444 (2021)"
  },
  {
    "id": "T2-037",
    "section": "type2",
    "topic": "A2L safety",
    "isA2L": true,
    "question": "Under UL 60335-2-40, what should a refrigerant detection system do when it detects refrigerant at 25 percent of the lower flammability limit?",
    "choices": [
      "Release the remaining refrigerant charge outdoors",
      "Shut off all air movement permanently",
      "Add refrigerant automatically",
      "Initiate mitigation, such as running the evaporator fan to disperse the refrigerant"
    ],
    "answerIndex": 3,
    "explanation": "UL 60335-2-40 requires the detection system to start a mitigating response at 25 percent of the LFL. Typically the indoor fan runs to dilute and disperse refrigerant before it can approach a flammable concentration.",
    "citation": "UL 60335-2-40 (4th ed.), Annex LL"
  },
  {
    "id": "T2-038",
    "section": "type2",
    "topic": "A2L safety",
    "isA2L": true,
    "question": "Which recovery machine should be used on an R-32 system?",
    "choices": [
      "Any recovery machine, because R-32 is only mildly flammable",
      "A machine certified only for R-11",
      "A recovery machine certified for flammable refrigerants",
      "A vacuum pump venting directly to the room"
    ],
    "answerIndex": 2,
    "explanation": "Recovery equipment must be certified for the type of refrigerant and appliance. Equipment for flammable refrigerants is designed to avoid ignition sources. Mild flammability still requires suitable equipment.",
    "citation": "40 CFR §82.154(b); §82.158; 40 CFR Part 82, Subpart F, Appendix B4"
  },
  {
    "id": "T2-039",
    "section": "type2",
    "topic": "AIM Act",
    "isA2L": true,
    "question": "What GWP limit applies to newly installed residential and light-commercial split air-conditioning systems under the AIM Act Technology Transitions rule?",
    "choices": [
      "Regulated refrigerants must have a GWP below 2,500.",
      "Regulated refrigerants must have a GWP below 700.",
      "Only refrigerants with a GWP of exactly zero are allowed.",
      "Regulated refrigerants must have a GWP below 150."
    ],
    "answerIndex": 1,
    "explanation": "Since January 1, 2025, new residential and light-commercial air-conditioning and heat pump systems generally cannot use regulated refrigerants with a GWP of 700 or greater, subject to limited allowances. R-410A is about 2,088; R-32 and R-454B are below 700.",
    "citation": "40 CFR §84.54(c)(1)",
    "supplemental": true
  },
  {
    "id": "T2-040",
    "section": "type2",
    "topic": "AIM Act",
    "isA2L": true,
    "question": "A homeowner's existing R-410A split system develops a leak in 2027. May a certified technician repair and recharge it with R-410A?",
    "choices": [
      "Yes. The technology transition limits do not require replacing existing systems or prohibit servicing them.",
      "No. All R-410A systems had to be replaced by 2025.",
      "No. The system must be converted to R-454B.",
      "Yes, but only the homeowner may add the refrigerant."
    ],
    "answerIndex": 0,
    "explanation": "The GWP restrictions apply to manufacturing and installing new products and systems. Existing R-410A equipment can still be repaired and serviced with R-410A by a certified technician.",
    "citation": "40 CFR §84.54; EPA Technology Transitions restrictions",
    "supplemental": true
  },
  {
    "id": "T2-041",
    "section": "type2",
    "topic": "AIM Act",
    "isA2L": true,
    "question": "Since January 1, 2026, the AIM Act leak-repair rule generally applies to covered HFC appliances with a full charge of at least:",
    "choices": [
      "5 pounds",
      "50 pounds",
      "200 pounds",
      "15 pounds"
    ],
    "answerIndex": 3,
    "explanation": "Section 84.106 applies to covered appliances containing 15 pounds or more of HFCs or certain substitutes. Residential and light-commercial air conditioning and heat pumps are excluded. Section 608's ODS threshold remains 50 pounds.",
    "citation": "40 CFR §84.106(a)",
    "supplemental": true
  },
  {
    "id": "T2-042",
    "section": "type2",
    "topic": "AIM Act",
    "isA2L": true,
    "question": "Which appliance is excluded from the AIM Act HFC leak-repair requirements of §84.106?",
    "choices": [
      "A supermarket R-404A rack with 300 pounds",
      "A commercial office HFC chiller with 100 pounds",
      "A residential R-410A split air conditioner",
      "An industrial HFC refrigeration system with 1,000 pounds"
    ],
    "answerIndex": 2,
    "explanation": "Section 84.106(a)(3) excludes appliances used in the residential and light commercial air conditioning and heat pump subsector, as well as appliances containing only ozone-depleting substances. The other listed systems are covered.",
    "citation": "40 CFR §84.106(a)(3)",
    "supplemental": true
  },
  {
    "id": "T3-001",
    "section": "type3",
    "topic": "Pressure definitions",
    "isA2L": false,
    "question": "How does EPA define a low-pressure appliance?",
    "choices": [
      "It uses a refrigerant with liquid saturation pressure below 45 psia at 104°F.",
      "It uses any refrigerant at a pressure below 45 psig while running.",
      "It uses a refrigerant with liquid saturation pressure between 45 and 170 psia at 104°F.",
      "It holds less than five pounds of refrigerant."
    ],
    "answerIndex": 0,
    "explanation": "Low-pressure appliances use refrigerants whose liquid saturation pressure is below 45 psia at 104°F. The 45 to 170 psia range is medium pressure. Charge size does not determine the pressure class.",
    "citation": "40 CFR §82.152 (Low-pressure appliance)"
  },
  {
    "id": "T3-002",
    "section": "type3",
    "topic": "Pressure definitions",
    "isA2L": false,
    "question": "Which group contains only low-pressure refrigerants?",
    "choices": [
      "R-22, R-410A, and R-32",
      "R-12, R-134a, and R-407C",
      "R-13, R-23, and R-508B",
      "R-11, R-123, and R-1233zd(E)"
    ],
    "answerIndex": 3,
    "explanation": "R-11, R-123, and R-1233zd(E) are low-pressure refrigerants used in chillers. The other groups are high-, medium-, or very high-pressure refrigerants.",
    "citation": "40 CFR §82.152; ASHRAE Standard 34"
  },
  {
    "id": "T3-003",
    "section": "type3",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "What recovery level is required for a low-pressure appliance?",
    "choices": [
      "0 psig",
      "4 inches Hg vacuum",
      "25 mm Hg absolute",
      "10 inches Hg vacuum"
    ],
    "answerIndex": 2,
    "explanation": "Low-pressure appliances must be evacuated to 25 mm Hg absolute. This is a much deeper vacuum than the levels specified for most other appliances.",
    "citation": "40 CFR §82.156(a), Table 1"
  },
  {
    "id": "T3-004",
    "section": "type3",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "Does the required recovery level for a low-pressure chiller change if the recovery machine was built before November 15, 1993?",
    "choices": [
      "Yes. Older equipment only needs to reach 0 psig.",
      "No. Both older and newer equipment must reach 25 mm Hg absolute.",
      "Yes. Older equipment must reach 15 inches Hg vacuum.",
      "Yes, but only for chillers under 200 pounds."
    ],
    "answerIndex": 1,
    "explanation": "Table 1 lists 25 mm Hg absolute for low-pressure appliances in both equipment-age columns, and it makes no distinction by charge size.",
    "citation": "40 CFR §82.156(a), Table 1"
  },
  {
    "id": "T3-005",
    "section": "type3",
    "topic": "Recovery requirements",
    "isA2L": false,
    "question": "During recovery from a low-pressure chiller, which refrigerant should be removed first?",
    "choices": [
      "Liquid refrigerant, followed by vapor",
      "Vapor only; liquid can remain",
      "Only the refrigerant dissolved in oil",
      "Vapor first, leaving liquid until disposal"
    ],
    "answerIndex": 0,
    "explanation": "Removing liquid first is fastest. The technician must then remove the remaining vapor to reach the required level. All liquid refrigerant must be evacuated before opening.",
    "citation": "40 CFR §82.156(a); EPA Section 608 Test Topics, Type III: Recovery Techniques"
  },
  {
    "id": "T3-006",
    "section": "type3",
    "topic": "Recovery techniques",
    "isA2L": false,
    "question": "Why should water pumps continue to run, or water be drained, while refrigerant is removed from a low-pressure chiller?",
    "choices": [
      "To increase the amount of refrigerant dissolved in the oil",
      "To raise the chiller pressure above 15 psig",
      "To clean noncondensables out of the purge unit",
      "To prevent water in the tubes from freezing"
    ],
    "answerIndex": 3,
    "explanation": "Recovering refrigerant lowers its pressure and temperature as the remaining liquid evaporates. Circulating or removing water keeps the water in the chiller tubes from freezing and damaging them.",
    "citation": "EPA Section 608 Test Topics, Type III: Recovery Techniques"
  },
  {
    "id": "T3-007",
    "section": "type3",
    "topic": "Recovery techniques",
    "isA2L": false,
    "question": "EPA test topics recommend heating low-pressure chiller oil to approximately what temperature before removing it?",
    "choices": [
      "70°F",
      "212°F",
      "130°F",
      "300°F"
    ],
    "answerIndex": 2,
    "explanation": "Heating the oil to about 130°F drives off dissolved refrigerant, reducing the amount released when the oil is removed. Lower temperatures leave more refrigerant in the oil; much higher temperatures are unnecessary and unsafe.",
    "citation": "EPA Section 608 Test Topics, Type III: Recovery Techniques"
  },
  {
    "id": "T3-008",
    "section": "type3",
    "topic": "Recovery techniques",
    "isA2L": false,
    "question": "After recovering a low-pressure chiller to 25 mm Hg absolute, the pressure rises during a waiting period. What should the technician do?",
    "choices": [
      "Open the chiller immediately.",
      "Resume recovery until the pressure remains at or below the required level.",
      "Add nitrogen and open the chiller.",
      "Declare the recovery complete because the gauge reached the level once."
    ],
    "answerIndex": 1,
    "explanation": "A pressure rise can mean refrigerant is still coming out of oil or liquid is still evaporating. The technician must verify that the required level has been reached before opening the appliance.",
    "citation": "40 CFR §82.156(a); EPA Section 608 Test Topics, Type III: Recovery Techniques"
  },
  {
    "id": "T3-009",
    "section": "type3",
    "topic": "Leak behavior",
    "isA2L": false,
    "question": "What typically happens at a leak in a low-pressure chiller that is operating below atmospheric pressure?",
    "choices": [
      "Air and moisture leak into the system.",
      "Large amounts of refrigerant always spray outward.",
      "The refrigerant changes into nitrogen.",
      "The system pressure rises above the condenser design pressure immediately."
    ],
    "answerIndex": 0,
    "explanation": "Because much of a low-pressure chiller operates in a vacuum, leaks draw air and moisture inward. That is why purge operation and moisture contamination are important indicators.",
    "citation": "EPA Section 608 Test Topics, Type III: Leak Detection"
  },
  {
    "id": "T3-010",
    "section": "type3",
    "topic": "Purge units",
    "isA2L": false,
    "question": "What is the purpose of a purge unit on a low-pressure chiller?",
    "choices": [
      "Add lubricating oil to the compressor",
      "Increase cooling capacity by releasing refrigerant",
      "Control chilled-water flow to the building",
      "Remove air and other noncondensable gases from the system"
    ],
    "answerIndex": 3,
    "explanation": "A purge unit removes noncondensables, mainly air, that collect in the condenser and raise head pressure. It returns as much refrigerant as possible to the chiller.",
    "citation": "EPA Section 608 Test Topics, Type III: Refrigeration"
  },
  {
    "id": "T3-011",
    "section": "type3",
    "topic": "Purge units",
    "isA2L": false,
    "question": "A low-pressure chiller's purge unit has started running much more often than normal. What does this indicate?",
    "choices": [
      "The chiller is overcharged with oil only.",
      "The refrigerant has become more pure.",
      "Air is leaking into the system.",
      "The purge unit is working less efficiently because there is no air."
    ],
    "answerIndex": 2,
    "explanation": "Excessive purge operation is a sign that air is entering through a leak. The technician should find and repair the leak rather than ignore the purge activity.",
    "citation": "EPA Section 608 Test Topics, Type III: Leak Detection"
  },
  {
    "id": "T3-012",
    "section": "type3",
    "topic": "Purge units",
    "isA2L": false,
    "question": "Where do noncondensable gases tend to collect in a centrifugal low-pressure chiller?",
    "choices": [
      "At the bottom of the oil sump only",
      "In the condenser",
      "Inside the chilled-water piping",
      "In the cooling tower basin"
    ],
    "answerIndex": 1,
    "explanation": "Noncondensables collect in the condenser, where refrigerant vapor condenses but air remains a gas. Purge units take suction from the condenser. Chilled-water and cooling-tower circuits are separate from the refrigerant.",
    "citation": "EPA Section 608 Test Topics, Type III: Refrigeration"
  },
  {
    "id": "T3-013",
    "section": "type3",
    "topic": "Leak testing",
    "isA2L": false,
    "question": "What is the preferred first method for raising the pressure of a low-pressure chiller for leak testing?",
    "choices": [
      "Use controlled hot water or the chiller's built-in heating or pressurization device.",
      "Introduce compressed oxygen into the evaporator.",
      "Connect a nitrogen cylinder without a regulator.",
      "Heat the shell with an open torch."
    ],
    "answerIndex": 0,
    "explanation": "EPA prefers controlled hot water or a built-in heating/pressurization device. These methods raise pressure without adding gas that later must be purged. Oxygen and open flames create serious hazards.",
    "citation": "40 CFR §82.156(a)(1)(ii); EPA Section 608 Test Topics, Type III: Leak Detection"
  },
  {
    "id": "T3-014",
    "section": "type3",
    "topic": "Leak testing",
    "isA2L": false,
    "question": "A low-pressure chiller has a rupture disc rated at 15 psig. What is the typical maximum pressure used for a field leak test?",
    "choices": [
      "15 psig",
      "50 psig",
      "150 psig",
      "10 psig"
    ],
    "answerIndex": 3,
    "explanation": "Low-pressure chillers are typically leak tested at no more than 10 psig to avoid rupturing a 15 psig disc. Reaching 15 psig or more can burst the disc and release the charge.",
    "citation": "EPA Section 608 Test Topics, Type III: Leak Detection; ASHRAE Standard 15"
  },
  {
    "id": "T3-015",
    "section": "type3",
    "topic": "Safety",
    "isA2L": false,
    "question": "Where should the discharge from a low-pressure chiller's rupture disc be piped?",
    "choices": [
      "Into the mechanical room near the floor",
      "Into the building's return-air duct",
      "Outdoors, in accordance with ASHRAE Standard 15",
      "Into the chilled-water loop"
    ],
    "answerIndex": 2,
    "explanation": "A rupture disc releases refrigerant if pressure becomes excessive. Its discharge must be vented outdoors so a release does not endanger people inside the building.",
    "citation": "ASHRAE Standard 15; EPA Section 608 Test Topics, Type III: Safety"
  },
  {
    "id": "T3-016",
    "section": "type3",
    "topic": "Charging",
    "isA2L": false,
    "question": "When charging an evacuated low-pressure chiller, how should refrigerant initially be introduced?",
    "choices": [
      "As liquid all at once, directly into a deep vacuum",
      "As vapor, until the system pressure rises above the freezing point of water",
      "As a mixture of refrigerant and compressed air",
      "Through the rupture-disc connection"
    ],
    "answerIndex": 1,
    "explanation": "Introducing liquid into a deep vacuum can cause it to flash and drop to a very low temperature, freezing water in the tubes. Vapor is charged first to raise system pressure, and liquid can follow.",
    "citation": "EPA Section 608 Test Topics, Type III: Recharging Techniques"
  },
  {
    "id": "T3-017",
    "section": "type3",
    "topic": "Charging",
    "isA2L": false,
    "question": "Through which connection is a centrifugal low-pressure chiller normally charged?",
    "choices": [
      "The evaporator charging valve",
      "The purge unit exhaust",
      "The rupture disc",
      "The condenser water drain"
    ],
    "answerIndex": 0,
    "explanation": "EPA's test topics specify charging centrifugal chillers through the evaporator charging valve. The purge exhaust, rupture disc, and water drain are not charging connections.",
    "citation": "EPA Section 608 Test Topics, Type III: Recharging Techniques"
  },
  {
    "id": "T3-018",
    "section": "type3",
    "topic": "Safety",
    "isA2L": false,
    "question": "What is the ASHRAE 34 safety classification of R-123?",
    "choices": [
      "A1",
      "A2L",
      "A3",
      "B1"
    ],
    "answerIndex": 3,
    "explanation": "R-123 is class B1: higher toxicity and no flame propagation. R-11 and many common HFCs are A1. R-123 machinery rooms need appropriate refrigerant monitoring.",
    "citation": "ASHRAE Standard 34"
  },
  {
    "id": "T3-019",
    "section": "type3",
    "topic": "Safety",
    "isA2L": false,
    "question": "According to ASHRAE Standard 15, what safety device is needed in a machinery room containing a refrigeration system?",
    "choices": [
      "A device that adds oxygen continuously to the room",
      "A purge unit that discharges into the room",
      "A refrigerant sensor or monitor that activates alarms and ventilation",
      "No detection is needed if the refrigerant is nonflammable"
    ],
    "answerIndex": 2,
    "explanation": "ASHRAE 15 requires refrigerant detection in refrigerant machinery rooms to warn occupants and activate ventilation. Even nonflammable refrigerants can displace oxygen.",
    "citation": "ASHRAE Standard 15; EPA Section 608 Test Topics, Type III: Safety"
  },
  {
    "id": "T3-020",
    "section": "type3",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "An R-123 chiller used for comfort cooling contains 1,200 pounds. At what leak rate must the owner repair leaks under Section 608?",
    "choices": [
      "When the leak rate exceeds 20 percent",
      "When the leak rate exceeds 10 percent",
      "When the leak rate exceeds 30 percent",
      "Only when the leak rate exceeds 125 percent"
    ],
    "answerIndex": 1,
    "explanation": "Comfort-cooling appliances have a 10 percent threshold. Twenty percent applies to commercial refrigeration and 30 percent to industrial process refrigeration. The 125 percent level triggers a chronic-leak report.",
    "citation": "40 CFR §82.157(c)(2)"
  },
  {
    "id": "T3-021",
    "section": "type3",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "An R-11 industrial process chiller exceeds its leak-rate threshold, and repairing it requires an industrial process shutdown. How long is allowed for the repair?",
    "choices": [
      "120 days",
      "10 days",
      "30 days",
      "Two years"
    ],
    "answerIndex": 0,
    "explanation": "The normal repair period is 30 days. If an industrial process shutdown is required, industrial process refrigeration gets 120 days.",
    "citation": "40 CFR §82.157(d)"
  },
  {
    "id": "T3-022",
    "section": "type3",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "What happens to the leak-repair deadlines if a leaking chiller is mothballed?",
    "choices": [
      "They continue and expire normally.",
      "They are permanently canceled even after restart.",
      "They restart automatically every 30 days.",
      "They are suspended until refrigerant is added back to the appliance."
    ],
    "answerIndex": 3,
    "explanation": "Mothballing means evacuating the refrigerant and temporarily shutting the appliance down. Repair time frames pause and resume when refrigerant is added again.",
    "citation": "40 CFR §82.152 (Mothball); §82.157(d)(3)"
  },
  {
    "id": "T3-023",
    "section": "type3",
    "topic": "Leak repair",
    "isA2L": false,
    "question": "How long must an owner keep records of refrigerant added to a covered low-pressure appliance during service?",
    "choices": [
      "90 days",
      "One year",
      "At least three years",
      "Six months"
    ],
    "answerIndex": 2,
    "explanation": "Service and leak-repair records under §82.157 must generally be kept for at least three years. Some appliance information, such as full charge, must be kept until three years after retirement.",
    "citation": "40 CFR §82.157(l)"
  },
  {
    "id": "T3-024",
    "section": "type3",
    "topic": "Opening appliances",
    "isA2L": false,
    "question": "For an oil change on a low-pressure appliance, what pressure limit applies before opening, if the oil is not drained into a system receiver?",
    "choices": [
      "Pressurize to 25 psig.",
      "Evacuate or pressurize to no higher than 5 psig.",
      "Leave the appliance at normal full charge.",
      "Pressurize to 50 psig with nitrogen."
    ],
    "answerIndex": 1,
    "explanation": "For oil changes, the appliance may be evacuated or pressurized to no higher than 5 psig before opening, or the oil may be drained into a system receiver meeting that limit.",
    "citation": "40 CFR §82.156(a)(1)(iii)"
  },
  {
    "id": "T3-025",
    "section": "type3",
    "topic": "Opening appliances",
    "isA2L": false,
    "question": "A technician will perform a non-major repair on a low-pressure chiller using a refrigerant that boils below 85°F. Which method may be used to bring it to atmospheric pressure?",
    "choices": [
      "Controlled heating, without adding nitrogen that would later need purging",
      "Adding nitrogen as the first and only step",
      "Adding compressed air",
      "Releasing the remaining refrigerant to the room"
    ],
    "answerIndex": 0,
    "explanation": "For low-pressure refrigerants boiling at or below 85°F, non-major repairs must not use pressurization methods such as nitrogen that require subsequent purging. Heat is used to raise pressure. Nitrogen may supplement heat only for refrigerants boiling above 85°F.",
    "citation": "40 CFR §82.156(a)(1)(ii)"
  },
  {
    "id": "T3-026",
    "section": "type3",
    "topic": "Recovery equipment",
    "isA2L": false,
    "question": "What should a technician do with the water circuits before opening a low-pressure chiller for a major repair?",
    "choices": [
      "Fill the refrigerant side with water to flush it.",
      "Leave refrigerant in the chiller to keep it cold.",
      "Drain chilled water into the recovery cylinder.",
      "Make sure water is circulated or removed, and confirm refrigerant recovery is complete."
    ],
    "answerIndex": 3,
    "explanation": "Water must be kept from freezing during recovery, and recovery must be verified before opening. Water must never be introduced into the refrigerant circuit or recovery cylinder.",
    "citation": "40 CFR §82.156(a); EPA Section 608 Test Topics, Type III"
  },
  {
    "id": "T3-027",
    "section": "type3",
    "topic": "Refrigerants",
    "isA2L": false,
    "question": "Which statement about R-1233zd(E) is correct?",
    "choices": [
      "It is a high-pressure A3 hydrocarbon.",
      "It is a CFC with high ozone depletion potential.",
      "It is a low-pressure, nonflammable HFO/HCFO refrigerant used in newer chillers.",
      "It is the same substance as R-410A."
    ],
    "answerIndex": 2,
    "explanation": "R-1233zd(E) is a low-pressure HCFO classified A1, with very low GWP, used as an alternative in low-pressure chillers. It is not a high-pressure hydrocarbon, a CFC, or R-410A.",
    "citation": "ASHRAE Standard 34; 40 CFR §84.64"
  },
  {
    "id": "T3-028",
    "section": "type3",
    "topic": "Refrigerants",
    "isA2L": true,
    "question": "A technician is servicing a low-pressure chiller. Which document or marking determines the refrigerant's flammability classification and the service equipment required?",
    "choices": [
      "The color of the chilled-water pipes",
      "The chiller nameplate and manufacturer instructions, together with the refrigerant's ASHRAE 34 classification",
      "The age of the building",
      "The assumption that every low-pressure refrigerant is nonflammable"
    ],
    "answerIndex": 1,
    "explanation": "Low pressure describes an operating-pressure category, not a flammability class. Check the nameplate, manufacturer instructions, and ASHRAE 34 classification to select compatible recovery equipment and safety procedures.",
    "citation": "ASHRAE Standard 34; 40 CFR §82.154(b)"
  },
  {
    "id": "T3-029",
    "section": "type3",
    "topic": "Disposal",
    "isA2L": false,
    "question": "Before disposing of a low-pressure chiller, who must recover the refrigerant?",
    "choices": [
      "A Type III or Universal certified technician",
      "Any uncertified scrap worker",
      "Only a Type I certified technician",
      "No recovery is required for chillers"
    ],
    "answerIndex": 0,
    "explanation": "Disposing of low-pressure appliances requires Type III or Universal certification. The certification exemption for disposal applies only to small appliances, MVACs, and MVAC-like appliances.",
    "citation": "40 CFR §82.161(a)(1)"
  },
  {
    "id": "T3-030",
    "section": "type3",
    "topic": "Leak detection",
    "isA2L": false,
    "question": "A hydrostatic tube test is used on a low-pressure chiller to find what?",
    "choices": [
      "The acidity of compressor oil",
      "The purity of new refrigerant",
      "The amount of noncondensables in a recovery cylinder",
      "Leaking tubes in the condenser or evaporator"
    ],
    "answerIndex": 3,
    "explanation": "Hydrostatic testing pressurizes the water side or otherwise checks tubes to locate leaks between the water and refrigerant circuits. It does not measure oil acidity or refrigerant purity.",
    "citation": "EPA Section 608 Test Topics, Type III: Leak Detection"
  },
  {
    "id": "T3-031",
    "section": "type3",
    "topic": "Recovery techniques",
    "isA2L": false,
    "question": "Where should recovered R-123 be stored before it is sent to a reclaimer?",
    "choices": [
      "In an open drum",
      "In a disposable cylinder that previously held another refrigerant",
      "In a labeled, refillable recovery cylinder approved for that refrigerant",
      "In the chiller's cooling-tower sump"
    ],
    "answerIndex": 2,
    "explanation": "Recovered refrigerant must be stored in an appropriate refillable container and labeled so it is not mixed or misidentified. Open drums, disposable cylinders, and water systems are unsafe or prohibited.",
    "citation": "EPA Section 608 Test Topics, Core: Safety and Shipping; 49 CFR Part 173"
  },
  {
    "id": "T3-032",
    "section": "type3",
    "topic": "AIM Act",
    "isA2L": true,
    "question": "Under the AIM Act, when must an existing commercial refrigeration or industrial process system with 1,500 pounds or more of covered HFC, installed in 2020, have automatic leak detection?",
    "choices": [
      "By January 1, 2020",
      "By January 1, 2027",
      "By January 1, 2036",
      "Automatic leak detection is never required"
    ],
    "answerIndex": 1,
    "explanation": "Covered commercial and industrial process refrigeration systems with 1,500 pounds or more installed from January 1, 2017 through 2025 must have automatic leak detection by January 1, 2027. Systems installed on or after January 1, 2026 need it at installation or within 30 days.",
    "citation": "40 CFR §84.108(a)–(b)",
    "supplemental": true
  },
  {
    "id": "T3-033",
    "section": "type3",
    "topic": "AIM Act",
    "isA2L": true,
    "question": "What GWP limit applies to newly manufactured comfort-cooling chillers under the Technology Transitions rule?",
    "choices": [
      "Below 700",
      "Below 2,088",
      "Below 3,900",
      "No limit applies to chillers"
    ],
    "answerIndex": 0,
    "explanation": "Since January 1, 2025, comfort-cooling chillers generally may not be manufactured, imported, or installed with regulated refrigerants having a GWP of 700 or greater.",
    "citation": "40 CFR §84.54(a)(10)(i); §84.54(c)(3)",
    "supplemental": true
  }
];
  if (typeof module !== "undefined" && module.exports) module.exports = questions;
  else root.EPA_QUESTIONS = questions;
})(typeof window !== "undefined" ? window : globalThis);
