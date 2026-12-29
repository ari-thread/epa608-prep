// Original EPA Section 609 (MVAC) practice questions written by 609 Field Prep.
// Not copied from any certification program's test. Sources are listed in SOURCES.md.
(function (root) {
  "use strict";
  const questions = [
  {
    "id": "CERT-001",
    "section": "cert",
    "topic": "Who must be certified",
    "question": "Under Section 609, who must be trained and certified by an EPA-approved program?",
    "choices": [
      "Anyone who repairs or services a motor vehicle air conditioner for consideration",
      "Only technicians who work at new-car dealerships",
      "Only technicians who handle CFC-12",
      "Anyone who buys a car with air conditioning"
    ],
    "answerIndex": 0,
    "explanation": "Any person who repairs or services an MVAC for consideration, meaning payment or bartering, must be properly trained and certified under Section 609 by an EPA-approved program. The requirement is not limited to dealers or to one refrigerant.",
    "citation": "EPA, Section 609 Technician Training and Certification Programs",
    "free": true
  },
  {
    "id": "CERT-002",
    "section": "cert",
    "topic": "Consideration",
    "question": "Which of the following counts as \"consideration\" for MVAC service under Section 609?",
    "choices": [
      "Only cash payments",
      "Cash, credit, goods, or services, including bartering",
      "Only payments made by an insurance company",
      "Only payments over $50"
    ],
    "answerIndex": 1,
    "explanation": "Service for consideration means being paid to perform service, whether in cash, credit, goods, or services. It includes all service except that done for free.",
    "citation": "40 CFR 82.32(g); EPA, Regulatory Requirements for MVAC System Servicing",
    "free": false
  },
  {
    "id": "CERT-003",
    "section": "cert",
    "topic": "Refrigerant type",
    "question": "A technician services an MVAC that uses HFO-1234yf for payment. Which certification is required?",
    "choices": [
      "No certification, because HFO-1234yf does not deplete ozone",
      "Section 608 Type I only",
      "Section 609, because it is required regardless of the refrigerant in the system",
      "A separate HFO certification issued by the vehicle maker"
    ],
    "answerIndex": 2,
    "explanation": "Section 609 certification is required to service any MVAC system for consideration, regardless of what refrigerant the system uses.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing",
    "free": true
  },
  {
    "id": "CERT-004",
    "section": "cert",
    "topic": "How certification is earned",
    "question": "How does a technician become certified under Section 609?",
    "choices": [
      "By passing a Section 608 Universal exam",
      "By registering a recovery machine with EPA",
      "By being trained by an EPA-approved program and passing a test demonstrating the required knowledge",
      "By completing a state driver's license endorsement"
    ],
    "answerIndex": 2,
    "explanation": "To be certified, technicians must be trained by an EPA-approved program and pass a test demonstrating knowledge of MVAC servicing equipment, the regulatory requirements, refrigerant recovery, and the effects of improper refrigerant handling.",
    "citation": "EPA, Section 609 Technician Training and Certification Programs",
    "free": false
  },
  {
    "id": "CERT-005",
    "section": "cert",
    "topic": "Training methods",
    "question": "Which training methods may an approved Section 609 program use?",
    "choices": [
      "Only classroom training with an instructor",
      "On-the-job training, self-study of instructional material, or on-site training with instructors, videos, or hands-on demonstration",
      "Only hands-on training at an EPA regional office",
      "Only training provided by the equipment manufacturer"
    ],
    "answerIndex": 1,
    "explanation": "Each approved program must provide adequate training through one or more of these means: on-the-job training, self-study of instructional material, or on-site training involving instructors, videos, or a hands-on demonstration.",
    "citation": "40 CFR 82.40(a)(1)",
    "free": false
  },
  {
    "id": "CERT-006",
    "section": "cert",
    "topic": "Test subject material",
    "question": "Which topic must a Section 609 certification test cover?",
    "choices": [
      "State vehicle inspection procedures",
      "The environmental consequences of refrigerant release and the adverse effects of stratospheric ozone depletion",
      "Automotive engine diagnostics",
      "Pricing and billing practices for repair shops"
    ],
    "answerIndex": 1,
    "explanation": "Section 609 tests must cover the equipment and service standards, anticipated future technological developments, the environmental consequences of refrigerant release and ozone depletion, and the requirements imposed under Section 609.",
    "citation": "40 CFR 82.40(a)(2)",
    "free": true
  },
  {
    "id": "CERT-007",
    "section": "cert",
    "topic": "Test grading",
    "question": "Who may grade completed Section 609 certification tests?",
    "choices": [
      "Any technician who has already passed the test",
      "The technician's employer",
      "An entity or individual who receives no benefit based on the outcome of testing",
      "The manufacturer of the shop's recovery equipment"
    ],
    "answerIndex": 2,
    "explanation": "Completed tests must be graded by an entity or individual who receives no benefit based on the outcome of testing, although a fee may be charged for grading. The program must also verify the identity of the person taking the test.",
    "citation": "40 CFR 82.40(a)(3)",
    "free": false
  },
  {
    "id": "CERT-008",
    "section": "cert",
    "topic": "Translators",
    "question": "If a technician uses a translator while taking a Section 609 certification test, what must the certificate show?",
    "choices": [
      "The translator's certification number",
      "That translator assistance was required",
      "Nothing; translator use is not recorded",
      "That the technician must retake the test within one year"
    ],
    "answerIndex": 1,
    "explanation": "Programs are encouraged to provide tests in other languages or allow a translator. If a translator is used, the certificate received must indicate that translator assistance was required.",
    "citation": "40 CFR 82.40(a)(3)",
    "free": false
  },
  {
    "id": "CERT-009",
    "section": "cert",
    "topic": "Proof of certification",
    "question": "What must a Section 609 program provide as proof of certification?",
    "choices": [
      "A certificate, wallet-sized card, or display card with a unique number for each certified technician",
      "A copy of the graded test only",
      "A receipt from the equipment purchase",
      "A state-issued license plate sticker"
    ],
    "answerIndex": 0,
    "explanation": "Each program must offer individual proof of certification, such as a certificate, wallet-sized card, or display card, and must provide a unique number for each certified technician. Some early cards lack the number but are still valid.",
    "citation": "40 CFR 82.40(a)(4); EPA, Questions and Answers about the Refrigerant Sales Restriction",
    "free": true
  },
  {
    "id": "CERT-010",
    "section": "cert",
    "topic": "Revocation",
    "question": "EPA representatives may ask a technician to demonstrate proper recovery and recycling procedures at the business. What can happen if the technician fails?",
    "choices": [
      "The shop must buy new equipment within 30 days",
      "The technician's certificate may be revoked, and the technician must be recertified before servicing MVACs",
      "The technician is moved to Section 608 certification automatically",
      "Nothing, because certification cannot be revoked"
    ],
    "answerIndex": 1,
    "explanation": "Failure to demonstrate the procedures, or failure to properly use the equipment, may result in revocation of the technician's certificate. A technician whose certification is revoked must be recertified before servicing or repairing any MVAC.",
    "citation": "40 CFR 82.40(f)",
    "free": false
  },
  {
    "id": "CERT-011",
    "section": "cert",
    "topic": "Recertification",
    "question": "What does the Section 609 rule say about recertification?",
    "choices": [
      "Technicians must recertify every two years",
      "Technicians must recertify whenever they change employers",
      "EPA reserves the right to require technician recertification at a future date if necessary",
      "Certification expires when the certifying program closes"
    ],
    "answerIndex": 2,
    "explanation": "The Administrator reserves the right to specify the need for technician recertification at some future date, if necessary. There is no routine expiration built into the rule.",
    "citation": "40 CFR 82.40(d)",
    "free": false
  },
  {
    "id": "CERT-012",
    "section": "cert",
    "topic": "Former programs",
    "question": "A technician holds a Section 609 card from a program that is no longer approved. Is the card still valid?",
    "choices": [
      "No, the technician must be certified again",
      "Yes, cards from formerly approved programs remain valid, and retailers should continue to accept them",
      "Only if the card was issued after 2018",
      "Only for buying refrigerant, not for servicing"
    ],
    "answerIndex": 1,
    "explanation": "EPA lists programs that formerly offered Section 609 certification and says retailers should continue to accept their cards. Cards from programs that are no longer approved remain valid if issued while the program was approved.",
    "citation": "EPA, Section 609 Technician Training and Certification Programs; EPA, Questions and Answers about the Refrigerant Sales Restriction",
    "free": false
  },
  {
    "id": "CERT-013",
    "section": "cert",
    "topic": "MVAC-like appliances",
    "question": "Which certification may a person who services MVAC-like appliances, such as farm equipment and other non-road vehicles, hold?",
    "choices": [
      "Section 609 or Section 608 Type II",
      "Only Section 608 Type III",
      "Only Section 608 Type I",
      "No certification is needed for non-road vehicles"
    ],
    "answerIndex": 0,
    "explanation": "People who service or repair MVAC-like appliances can be certified under either Section 609 or Section 608 Type II. EPA recommends considering Section 609 because of the similarities to MVACs.",
    "citation": "EPA, Section 608 and Section 609 Overlap",
    "free": true
  },
  {
    "id": "CERT-014",
    "section": "cert",
    "topic": "608 vs 609 tests",
    "question": "How do Section 609 certification tests compare with Section 608 certification tests?",
    "choices": [
      "They are the same test",
      "They are different tests; Section 609 programs focus on MVAC recycling equipment and Section 609 requirements",
      "Section 609 has no test",
      "Section 608 tests replace Section 609 tests for MVAC work"
    ],
    "answerIndex": 1,
    "explanation": "Section 609 programs are designed to cover MVAC recycling equipment built to SAE standards and Section 609 requirements. After training, MVAC technicians must pass a test that is different from the Section 608 tests.",
    "citation": "EPA, Section 608 and Section 609 Overlap",
    "free": false
  },
  {
    "id": "CERT-015",
    "section": "cert",
    "topic": "Buses",
    "question": "A passenger bus uses HCFC-22 for its air conditioning. How is that system classified?",
    "choices": [
      "As an MVAC covered only by Section 609",
      "As an MVAC-like appliance",
      "As high-pressure equipment covered under Section 608 Type II",
      "As exempt from all refrigerant rules"
    ],
    "answerIndex": 2,
    "explanation": "Buses that use CFC-12 are MVACs, but buses that use HCFC-22 are neither MVACs nor MVAC-like appliances. They are high-pressure equipment covered under Section 608 Type II.",
    "citation": "EPA, Section 608 and Section 609 Overlap",
    "free": false
  },
  {
    "id": "CERT-016",
    "section": "cert",
    "topic": "Definition of MVAC",
    "question": "Which system is excluded from the definition of a motor vehicle air conditioner in the Section 609 regulations?",
    "choices": [
      "The passenger-compartment A/C of a light-duty pickup",
      "The passenger-compartment A/C of a heavy-duty truck",
      "A hermetically sealed refrigeration system used on a motor vehicle for refrigerated cargo",
      "The passenger-compartment A/C of a passenger car"
    ],
    "answerIndex": 2,
    "explanation": "MVAC means mechanical vapor compression refrigeration equipment used to cool the driver's or passenger's compartment of a motor vehicle. The definition does not cover hermetically sealed refrigerated-cargo systems or bus A/C systems that use HCFC-22.",
    "citation": "40 CFR 82.32(d)",
    "free": false
  },
  {
    "id": "CERT-017",
    "section": "cert",
    "topic": "Top-offs",
    "question": "A facility only adds refrigerant to MVACs that are low (\"top-offs\") and does no other A/C work. How is this treated?",
    "choices": [
      "It is not service involving refrigerant",
      "It is service involving refrigerant, so the facility must meet the requirements, including approved equipment",
      "It is allowed without certification if the refrigerant is R-134a",
      "It is regulated only if the vehicle is a truck"
    ],
    "answerIndex": 1,
    "explanation": "Charging an MVAC with refrigerant is service involving refrigerant even when no other service is performed. Facilities that only top off MVACs are subject to the requirements that apply to facilities doing a wider range of service, including approved recycling equipment.",
    "citation": "40 CFR 82.32(h); 40 CFR 82.32(e)(4)",
    "free": false
  },
  {
    "id": "CERT-018",
    "section": "cert",
    "topic": "Scope of Section 609",
    "question": "Which MVAC-related activity is covered by Section 608 rather than Section 609?",
    "choices": [
      "Recovering refrigerant before an A/C repair",
      "Recycling refrigerant for reuse in the same vehicle",
      "Disposal of MVACs and the purchase of refrigerant for use in MVACs",
      "Using approved equipment during service"
    ],
    "answerIndex": 2,
    "explanation": "MVACs are serviced under Section 609, but procedures not covered by Section 609, such as disposal of MVACs and purchase of refrigerant for use in MVACs, are covered by Section 608.",
    "citation": "EPA, Section 608 and Section 609 Overlap",
    "free": false
  },
  {
    "id": "CERT-019",
    "section": "cert",
    "topic": "Definition of refrigerant",
    "question": "Since November 15, 1995, what does \"refrigerant\" include under the Section 609 regulations?",
    "choices": [
      "Only CFC-12",
      "Only ozone-depleting substances",
      "Any class I or class II substance used in an MVAC, and any substitute substance",
      "Only refrigerants sold in containers under 20 pounds"
    ],
    "answerIndex": 2,
    "explanation": "Refrigerant means any class I or class II substance used in an MVAC. Effective November 15, 1995, it also includes any substitute substance, so substitutes such as HFC-134a and HFO-1234yf are covered.",
    "citation": "40 CFR 82.32(f)",
    "free": false
  },
  {
    "id": "CERT-020",
    "section": "cert",
    "topic": "Off-site service",
    "question": "May approved refrigerant recycling equipment be taken off-site to service vehicles at another location?",
    "choices": [
      "No, equipment must stay at the shop that certified it",
      "Yes, as long as the servicing meets all Section 609 requirements that would apply on-site",
      "Only for CFC-12 systems",
      "Only with written permission from the EPA regional office"
    ],
    "answerIndex": 1,
    "explanation": "Approved refrigerant recycling equipment may be transported off-site and used where servicing occurs, provided the servicing meets all the requirements of Subpart B that would apply if it occurred on-site.",
    "citation": "40 CFR 82.32(e)(3)",
    "free": false
  },
  {
    "id": "EQ-001",
    "section": "equipment",
    "topic": "Approved equipment",
    "question": "Who may certify MVAC refrigerant handling equipment under Section 609?",
    "choices": [
      "Any equipment dealer",
      "EPA or an independent standards testing organization approved by EPA",
      "The vehicle manufacturer",
      "The technician's certification program"
    ],
    "answerIndex": 1,
    "explanation": "Technicians must use refrigerant handling equipment certified by EPA or by an independent standards testing organization approved by EPA. Intertek (formerly ETL) and UL are currently the only approved independent testing organizations.",
    "citation": "EPA, Certified Equipment; 40 CFR 82.36(a)",
    "free": true
  },
  {
    "id": "EQ-002",
    "section": "equipment",
    "topic": "Testing organizations",
    "question": "Which organizations does EPA currently list as the only approved independent standards testing organizations for MVAC equipment?",
    "choices": [
      "SAE International and AHRI",
      "Intertek (formerly ETL) and Underwriters Laboratories (UL)",
      "ASHRAE and the Department of Transportation",
      "MACS and ASE"
    ],
    "answerIndex": 1,
    "explanation": "EPA states that Intertek, formerly ETL Testing Laboratories, and Underwriters Laboratories are currently the only independent standards testing organizations approved to certify refrigerant handling equipment.",
    "citation": "EPA, Certified Equipment",
    "free": false
  },
  {
    "id": "EQ-003",
    "section": "equipment",
    "topic": "SAE J2788",
    "question": "Which SAE standard applies to equipment that recovers and recycles HFC-134a, including equipment that also recharges the system?",
    "choices": [
      "SAE J1990",
      "SAE J2209",
      "SAE J2788",
      "SAE J1770"
    ],
    "answerIndex": 2,
    "explanation": "Since January 1, 2008, equipment that recovers and recycles HFC-134a, and equipment that also recharges with HFC-134a, must meet the standard based on SAE J2788. J2788 superseded the earlier J2210.",
    "citation": "40 CFR 82.36(a)(4); EPA, Background and Resources",
    "free": true
  },
  {
    "id": "EQ-004",
    "section": "equipment",
    "topic": "SAE J2810",
    "question": "Which SAE standard applies to equipment that recovers but does not recycle HFC-134a?",
    "choices": [
      "SAE J2810",
      "SAE J1990",
      "SAE J2843",
      "SAE J3030"
    ],
    "answerIndex": 0,
    "explanation": "Since October 31, 2008, equipment that recovers but does not recycle HFC-134a must meet the standard based on SAE J2810, which superseded SAE J1732.",
    "citation": "40 CFR 82.36(a)(5); EPA, Background and Resources",
    "free": false
  },
  {
    "id": "EQ-005",
    "section": "equipment",
    "topic": "SAE J2843",
    "question": "Which standard must equipment meet if it recovers and recycles HFO-1234yf from MVACs and recharges MVAC systems with HFO-1234yf?",
    "choices": [
      "SAE J2788",
      "SAE J2843",
      "SAE J2210",
      "SAE J1991"
    ],
    "answerIndex": 1,
    "explanation": "Equipment that recovers and recycles HFO-1234yf and recharges MVAC systems with HFO-1234yf must meet SAE J2843, which EPA adopted in its March 2021 final rule.",
    "citation": "40 CFR 82.36(a)(8); 40 CFR 82.31",
    "free": true
  },
  {
    "id": "EQ-006",
    "section": "equipment",
    "topic": "SAE J2851",
    "question": "What does SAE J2851 cover?",
    "choices": [
      "Recovery/recycling/recharging equipment for R-1234yf only",
      "Recovery equipment for contaminated R-134a or R-1234yf from MVAC systems",
      "Purity of recycled CFC-12",
      "Service hose fittings"
    ],
    "answerIndex": 1,
    "explanation": "Equipment that recovers but does not recycle contaminated HFC-134a and/or HFO-1234yf from MVACs must meet SAE J2851. Refrigerant recovered with it is not recycled on-site and should go to a reclamation facility.",
    "citation": "40 CFR 82.36(a)(9); EPA final rule, 86 FR 15587 (2021)",
    "free": false
  },
  {
    "id": "EQ-007",
    "section": "equipment",
    "topic": "SAE J3030",
    "question": "Which standard applies to equipment that recovers, recycles, and recharges both HFO-1234yf and R-134a?",
    "choices": [
      "SAE J3030",
      "SAE J1770",
      "SAE J2209",
      "SAE J2810"
    ],
    "answerIndex": 0,
    "explanation": "Equipment that recovers, recycles, and recharges both HFO-1234yf and R-134a from MVACs must meet SAE J3030. It is designed to prevent contamination when switching between the two refrigerants.",
    "citation": "40 CFR 82.36(a)(10); EPA final rule, 86 FR 15587 (2021)",
    "free": true
  },
  {
    "id": "EQ-008",
    "section": "equipment",
    "topic": "CFC-12 equipment",
    "question": "Equipment that recovers and recycles CFC-12 must meet the standards in which part of the Section 609 regulations?",
    "choices": [
      "Appendix A of Subpart B",
      "Appendix D of Subpart B",
      "Appendix F of Subpart B",
      "Subpart F, appendix A only"
    ],
    "answerIndex": 0,
    "explanation": "CFC-12 recover/recycle equipment must meet Appendix A of Subpart B, which covers the recommended service procedure, extraction and recycle equipment (SAE J1990), and the standard of purity for recycled R-12.",
    "citation": "40 CFR 82.36(a)(2); EPA, Certified Equipment",
    "free": false
  },
  {
    "id": "EQ-009",
    "section": "equipment",
    "topic": "CFC-12 recover-only",
    "question": "Which SAE standard is associated with CFC-12 recover-only equipment on EPA's certified equipment list?",
    "choices": [
      "SAE J2209",
      "SAE J2788",
      "SAE J2843",
      "SAE J3030"
    ],
    "answerIndex": 0,
    "explanation": "EPA lists CFC-12 recover-only equipment under SAE J2209. EPA adopted SAE J1989 and J2209 for CFC-12 recover-only equipment in 1995.",
    "citation": "EPA, Certified Equipment; EPA, Background and Resources",
    "free": false
  },
  {
    "id": "EQ-010",
    "section": "equipment",
    "topic": "Dual R-12/R-134a",
    "question": "What does SAE J1770 address?",
    "choices": [
      "Dual CFC-12/HFC-134a recover/recycle equipment that uses common circuitry",
      "R-1234yf recover-only equipment",
      "Refrigerant identifier accuracy",
      "Small-can self-sealing valves"
    ],
    "answerIndex": 0,
    "explanation": "EPA lists dual CFC-12/HFC-134a recover/recycle equipment that uses common circuitry under SAE J1770. Appendix E sets limits so the equipment does not cross-contaminate the two refrigerants.",
    "citation": "EPA, Certified Equipment; 40 CFR 82.36(a)(6)",
    "free": false
  },
  {
    "id": "EQ-011",
    "section": "equipment",
    "topic": "Recovery performance",
    "question": "What recovery performance do SAE J2788 and SAE J2810 require of HFC-134a equipment?",
    "choices": [
      "Recover at least 50% of the refrigerant",
      "Be capable of recovering 95% of the refrigerant",
      "Recover refrigerant only while the engine runs",
      "Recover refrigerant within 2 hours"
    ],
    "answerIndex": 1,
    "explanation": "Older equipment certified to SAE J2210 and J1732 left as much as 30% of the refrigerant in MVACs, so SAE developed J2788 and J2810, which require equipment to be capable of recovering 95% of the refrigerant.",
    "citation": "EPA final rule, 86 FR 15587 (2021)",
    "free": true
  },
  {
    "id": "EQ-012",
    "section": "equipment",
    "topic": "Recovery time",
    "question": "Under SAE J2788, within what time must the equipment recover at least 95% of the refrigerant from the test vehicle at about 70 to 75 °F?",
    "choices": [
      "10 minutes",
      "30 minutes",
      "60 minutes",
      "90 minutes"
    ],
    "answerIndex": 1,
    "explanation": "J2788 requires the equipment to recover at least 95% of the refrigerant from the test vehicle in 30 minutes or less at 21 to 24 °C (70 to 75 °F), without external heating.",
    "citation": "40 CFR Part 82, Subpart B, Appendix C (SAE J2788)",
    "free": false
  },
  {
    "id": "EQ-013",
    "section": "equipment",
    "topic": "Container fill",
    "question": "During recovery, J2788 equipment must keep the liquid fill of the storage container from exceeding what level?",
    "choices": [
      "50% of the tank's rated volume",
      "65% of the tank's rated volume",
      "80% of the tank's rated volume at 21 °C",
      "100% of the tank's rated volume"
    ],
    "answerIndex": 2,
    "explanation": "The equipment must provide overfill protection so the liquid fill does not exceed 80% of the container's rated volume at 21 °C (70 °F), consistent with DOT requirements.",
    "citation": "40 CFR Part 82, Subpart B, Appendix C (SAE J2788)",
    "free": false
  },
  {
    "id": "EQ-014",
    "section": "equipment",
    "topic": "Proper refrigerant",
    "question": "\"Properly using\" approved equipment includes which practice?",
    "choices": [
      "Using the equipment only for the refrigerant for which the machine is designed",
      "Using one machine for every refrigerant if the hoses fit",
      "Venting a small amount to check the charge",
      "Skipping recycling if the refrigerant looks clean"
    ],
    "answerIndex": 0,
    "explanation": "Properly using equipment includes operating it according to the manufacturer's guide and using it only for the controlled substance for which the machine is designed.",
    "citation": "40 CFR 82.32(e)(1)",
    "free": false
  },
  {
    "id": "EQ-015",
    "section": "equipment",
    "topic": "Recover-only equipment use",
    "question": "A shop uses approved recover-only equipment. What must happen to the recovered refrigerant before it is reused?",
    "choices": [
      "It can be recharged directly if it came from the same vehicle",
      "It must be recycled on-site or sent off-site for reclamation",
      "It must be vented and replaced with virgin refrigerant",
      "It must be stored for 30 days"
    ],
    "answerIndex": 1,
    "explanation": "For equipment that only recovers refrigerant, properly using it includes recycling the refrigerant on-site or sending it off-site for reclamation. Refrigerant must be recycled or reclaimed before reuse even when returned to the vehicle it came from.",
    "citation": "40 CFR 82.32(e)(1); EPA, Regulatory Requirements for MVAC System Servicing",
    "free": false
  },
  {
    "id": "EQ-016",
    "section": "equipment",
    "topic": "Cross-contamination limit",
    "question": "For dual CFC-12/HFC-134a recycling equipment with common circuitry, how much cross-contamination of one refrigerant in the other is allowed?",
    "choices": [
      "Not more than 0.5% by weight",
      "Not more than 5% by weight",
      "Not more than 10% by weight",
      "Any amount, as long as the system cools"
    ],
    "answerIndex": 0,
    "explanation": "Appendix E limits cross-contamination of CFC-12 in HFC-134a, or HFC-134a in CFC-12, to no more than 0.5% by weight, as determined by gas chromatography.",
    "citation": "40 CFR Part 82, Subpart B, Appendix E",
    "free": false
  },
  {
    "id": "EQ-017",
    "section": "equipment",
    "topic": "J3030 lockout",
    "question": "What must SAE J3030 dual-refrigerant equipment do if it determines the MVAC does not contain R-1234yf or R-134a in the required purity?",
    "choices": [
      "Recover the refrigerant anyway and recycle it",
      "Not permit refrigerant recovery",
      "Switch automatically to CFC-12 mode",
      "Vent the refrigerant to protect the machine"
    ],
    "answerIndex": 1,
    "explanation": "J3030 requires an electronically controlled electro-mechanical lockout for the recovery, recycle, and recharge sequence. If the system does not contain R-1234yf or R-134a in the required purity, the equipment shall not permit refrigerant recovery.",
    "citation": "EPA final rule, 86 FR 15587 (2021)",
    "free": false
  },
  {
    "id": "EQ-018",
    "section": "equipment",
    "topic": "Equipment sales",
    "question": "Refrigerant handling equipment manufactured or imported for servicing MVACs for consideration may be introduced into interstate commerce only if it meets which requirements?",
    "choices": [
      "The requirements of 40 CFR 82.36 for approved equipment",
      "Only the vehicle manufacturer's specifications",
      "Only DOT cylinder rules",
      "No federal requirements"
    ],
    "answerIndex": 0,
    "explanation": "Refrigerant handling equipment manufactured or imported for use during maintenance, service, or repair of MVACs for consideration cannot be introduced into interstate commerce unless it meets the requirements of §82.36.",
    "citation": "40 CFR 82.34(e)",
    "free": false
  },
  {
    "id": "EQ-019",
    "section": "equipment",
    "topic": "2021 rule",
    "question": "Which three SAE standards did EPA adopt in its March 2021 final rule for MVAC equipment?",
    "choices": [
      "SAE J1990, J1991, and J1989",
      "SAE J2843, J2851, and J3030",
      "SAE J2210, J1732, and J1770",
      "SAE J639, J2099, and J2196"
    ],
    "answerIndex": 1,
    "explanation": "On March 23, 2021, EPA adopted SAE J2843, SAE J2851, and SAE J3030 for equipment that recovers, recycles, and/or recharges HFO-1234yf in MVAC systems.",
    "citation": "EPA, Background and Resources; 86 FR 15587",
    "free": false
  },
  {
    "id": "EQ-020",
    "section": "equipment",
    "topic": "SAE J2911",
    "question": "Does EPA require MVAC servicing equipment to comply with SAE J2911?",
    "choices": [
      "Yes, for all equipment sold after 2021",
      "Yes, but only for R-1234yf equipment",
      "No, EPA does not require compliance with SAE J2911",
      "Only for equipment used on buses"
    ],
    "answerIndex": 2,
    "explanation": "SAE maintains a database of equipment certified under SAE J2911, but EPA states that it does not require compliance with SAE J2911.",
    "citation": "EPA, Certified Equipment",
    "free": false
  },
  {
    "id": "REF-001",
    "section": "refrigerants",
    "topic": "SNAP listings",
    "question": "How does EPA's SNAP program list MVAC refrigerants?",
    "choices": [
      "As acceptable, or acceptable subject to narrowed use limits",
      "As acceptable subject to use conditions, or unacceptable",
      "As approved, or approved for export only",
      "As ozone-depleting, or non-ozone-depleting"
    ],
    "answerIndex": 1,
    "explanation": "SNAP lists substitutes as acceptable, acceptable subject to use conditions, or unacceptable. MVAC refrigerants are listed as either acceptable subject to use conditions or unacceptable.",
    "citation": "EPA, Acceptable Refrigerants and their Impacts",
    "free": true
  },
  {
    "id": "REF-002",
    "section": "refrigerants",
    "topic": "Hydrocarbons",
    "question": "Are hydrocarbon refrigerants, such as propane, acceptable for use in MVACs?",
    "choices": [
      "Yes, if the system is small",
      "Yes, for retrofits of CFC-12 systems",
      "No, no hydrocarbon refrigerants are listed as acceptable for MVACs",
      "Yes, if mixed with R-134a"
    ],
    "answerIndex": 2,
    "explanation": "EPA says hydrocarbon refrigerants are highly flammable and are not acceptable alternatives for MVACs. No HC refrigerants are listed as acceptable by SNAP for use in MVACs.",
    "citation": "EPA, Q&A About the Safety Risks of Using Hydrocarbons in MVACs",
    "free": true
  },
  {
    "id": "REF-003",
    "section": "refrigerants",
    "topic": "Flammable refrigerants",
    "question": "Under SNAP, which flammable refrigerants are not listed as unacceptable for MVACs?",
    "choices": [
      "Propane and isobutane",
      "HFC-152a and HFO-1234yf",
      "CFC-12 and HCFC-22",
      "R-744 and nitrogen"
    ],
    "answerIndex": 1,
    "explanation": "All flammable refrigerants except HFC-152a and HFO-1234yf are listed as unacceptable for new and retrofit MVACs. HFC-152a and HFO-1234yf are acceptable for new MVACs only, where built-in safety features are present.",
    "citation": "EPA, Q&A About the Safety Risks of Using Hydrocarbons in MVACs; EPA, Acceptable Refrigerants and their Impacts",
    "free": false
  },
  {
    "id": "REF-004",
    "section": "refrigerants",
    "topic": "A2L classification",
    "question": "How is HFO-1234yf classified by ASHRAE?",
    "choices": [
      "A1, no flame propagation",
      "A2L, mildly flammable",
      "A3, highly flammable",
      "B2L, toxic and mildly flammable"
    ],
    "answerIndex": 1,
    "explanation": "EPA notes that HFO-1234yf is listed by ASHRAE as an A2L refrigerant, meaning it is mildly flammable. Equipment for it must have electrical components acceptable for exposure to refrigerants at that flammability level.",
    "citation": "EPA final rule, 86 FR 15587 (2021)",
    "free": true
  },
  {
    "id": "REF-005",
    "section": "refrigerants",
    "topic": "Safety group letters",
    "question": "In ASHRAE refrigerant safety classifications, what does the letter \"A\" indicate?",
    "choices": [
      "No evidence of toxicity",
      "Higher toxicity",
      "Lower flammability",
      "Approved for MVAC use"
    ],
    "answerIndex": 0,
    "explanation": "In the ASHRAE classification, the letter denotes toxicity: A means no evidence of toxicity and B signifies toxicity. The numeral denotes flammability.",
    "citation": "EPA final rule, 86 FR 15587 (2021)",
    "free": false
  },
  {
    "id": "REF-006",
    "section": "refrigerants",
    "topic": "GWP of R-1234yf",
    "question": "According to EPA's table of MVAC refrigerants, what is the global warming potential of HFO-1234yf?",
    "choices": [
      "4",
      "124",
      "1,430",
      "10,900"
    ],
    "answerIndex": 0,
    "explanation": "EPA lists the GWP of HFO-1234yf as 4, compared with 1,430 for HFC-134a and 10,900 for CFC-12. HFO-1234yf is not ozone-depleting.",
    "citation": "EPA, Acceptable Refrigerants and their Impacts",
    "free": true
  },
  {
    "id": "REF-007",
    "section": "refrigerants",
    "topic": "GWP of R-134a",
    "question": "What global warming potential does EPA list for HFC-134a?",
    "choices": [
      "1",
      "4",
      "1,430",
      "10,900"
    ],
    "answerIndex": 2,
    "explanation": "EPA lists HFC-134a's GWP as 1,430 and describes it as a potent greenhouse gas. It does not deplete ozone.",
    "citation": "EPA, Acceptable Refrigerants and their Impacts",
    "free": false
  },
  {
    "id": "REF-008",
    "section": "refrigerants",
    "topic": "CFC-12",
    "question": "Which statement about CFC-12 is correct?",
    "choices": [
      "It has zero ozone depletion potential",
      "It is an ozone-depleting refrigerant with a GWP of 10,900, and its use in new vehicles has been banned since 1994",
      "It is an A2L refrigerant",
      "It is exempt from the venting prohibition"
    ],
    "answerIndex": 1,
    "explanation": "CFC-12 is an ozone-depleting refrigerant and potent greenhouse gas with a GWP of 10,900. Its use in new vehicles has been banned since 1994, though some older vehicles may still use it.",
    "citation": "EPA, Acceptable Refrigerants and their Impacts; EPA, Choosing and Using a Retrofit Refrigerant for a CFC-12 MVAC",
    "free": false
  },
  {
    "id": "REF-009",
    "section": "refrigerants",
    "topic": "CO2 venting",
    "question": "Carbon dioxide (R-744) is exempt from the Section 608 venting prohibition. How is it treated under Section 609?",
    "choices": [
      "It is also exempt from all Section 609 requirements",
      "It is not exempt from Section 609 requirements",
      "It may be used only in CFC-12 systems",
      "It requires no approved equipment"
    ],
    "answerIndex": 1,
    "explanation": "CO2 is the only SNAP-approved alternative exempt from the venting prohibition under Section 608, but EPA states it is not exempt from the Section 609 requirements.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing",
    "free": false
  },
  {
    "id": "REF-010",
    "section": "refrigerants",
    "topic": "Unique fittings",
    "question": "Why does SNAP require a unique set of fittings for each approved MVAC refrigerant?",
    "choices": [
      "To make service faster",
      "To prevent accidental mixing of different refrigerants and protect refrigerant purity",
      "To identify the vehicle manufacturer",
      "To allow adapters to be used safely"
    ],
    "answerIndex": 1,
    "explanation": "Each SNAP-approved refrigerant must be used with a unique set of fittings to prevent accidental mixing of different refrigerants. This helps protect the purity of the refrigerant in the vehicle.",
    "citation": "EPA, Unique Fittings and Label Colors; EPA, Regulatory Requirements for MVAC System Servicing",
    "free": true
  },
  {
    "id": "REF-011",
    "section": "refrigerants",
    "topic": "Adapters",
    "question": "May an adapter be used to convert a unique MVAC refrigerant fitting to fit another refrigerant?",
    "choices": [
      "Yes, if it is removed afterward",
      "Yes, for small cans only",
      "No, an adapter should not be used to convert a fitting",
      "Only on the low side"
    ],
    "answerIndex": 2,
    "explanation": "EPA states that an adapter should not be used to convert a fitting. Once attached to a hose, the fitting is permanent and cannot be removed and replaced with a fitting for a different refrigerant.",
    "citation": "EPA, Unique Fittings and Label Colors; EPA, Regulatory Requirements for MVAC System Servicing",
    "free": false
  },
  {
    "id": "REF-012",
    "section": "refrigerants",
    "topic": "R-1234yf container threads",
    "question": "What fitting is specified for HFO-1234yf 30-lb cylinders and small cans?",
    "choices": [
      "1/2 inch, 16 Acme, right-hand thread",
      "1/2 inch, 16, left-hand thread",
      "7/16 inch, 20, right-hand thread",
      "3/8 inch flare"
    ],
    "answerIndex": 1,
    "explanation": "EPA lists HFO-1234yf 30-lb cylinders and small cans with 1/2 inch (8/16), 16 threads per inch, left-hand thread. HFC-134a containers use 1/2 inch, 16 Acme, right-hand thread.",
    "citation": "EPA, Unique Fittings and Label Colors",
    "free": false
  },
  {
    "id": "REF-013",
    "section": "refrigerants",
    "topic": "R-134a service ports",
    "question": "What type of service port fittings does EPA list for HFC-134a MVAC systems?",
    "choices": [
      "Threaded 6/16 inch fittings",
      "Quick-connect fittings",
      "Left-hand threaded fittings",
      "No fittings are specified"
    ],
    "answerIndex": 1,
    "explanation": "EPA lists quick-connect fittings for both the high-side and low-side service ports of HFC-134a systems.",
    "citation": "EPA, Unique Fittings and Label Colors",
    "free": false
  },
  {
    "id": "REF-014",
    "section": "refrigerants",
    "topic": "Label colors",
    "question": "Which label background colors did EPA establish for CFC-12 and HFC-134a?",
    "choices": [
      "CFC-12 white; HFC-134a sky blue",
      "CFC-12 green; HFC-134a red",
      "CFC-12 sky blue; HFC-134a white",
      "Both yellow"
    ],
    "answerIndex": 0,
    "explanation": "EPA's label color table lists a white background for CFC-12 and sky blue for HFC-134a. HFO-1234yf, HFC-152a, and R-744 are labeled in accordance with SAE J639 rather than a unique EPA color.",
    "citation": "EPA, Unique Fittings and Label Colors",
    "free": false
  },
  {
    "id": "REF-015",
    "section": "refrigerants",
    "topic": "Drop-in retrofits",
    "question": "EPA does not use the term \"drop-in\" for MVAC retrofit refrigerants. Why?",
    "choices": [
      "Because retrofit refrigerants are always identical to CFC-12",
      "Because retrofitting requires removing the CFC-12 with approved equipment and making required system changes, such as fittings and labels",
      "Because drop-in refrigerants are only sold overseas",
      "Because only dealers may perform retrofits"
    ],
    "answerIndex": 1,
    "explanation": "Before charging the new refrigerant, the original CFC-12 must be removed with EPA-approved equipment. With the other required system changes, no alternative can be used as a drop-in.",
    "citation": "EPA, Choosing and Using a Retrofit Refrigerant for a CFC-12 MVAC",
    "free": false
  },
  {
    "id": "REF-016",
    "section": "refrigerants",
    "topic": "Retrofit labels",
    "question": "When retrofitting a CFC-12 MVAC, what must the technician do with the original label?",
    "choices": [
      "Leave it in place and add a sticker on the windshield",
      "Remove it or completely cover it, then apply a new detailed label about the alternative",
      "Mail it to EPA",
      "Replace it only if the owner asks"
    ],
    "answerIndex": 1,
    "explanation": "The technician must remove or completely cover the CFC-12 label and apply a new, detailed label with specific information about the alternative refrigerant.",
    "citation": "EPA, Choosing and Using a Retrofit Refrigerant for a CFC-12 MVAC",
    "free": false
  },
  {
    "id": "REF-017",
    "section": "refrigerants",
    "topic": "High-pressure relief",
    "question": "Some systems have a device that automatically releases refrigerant to prevent extremely high pressure. What is required when retrofitting such a system?",
    "choices": [
      "Remove the compressor",
      "Install a high-pressure shutoff switch so the compressor cannot raise pressure to the point of venting",
      "Add more refrigerant",
      "Replace the device with a larger one"
    ],
    "answerIndex": 1,
    "explanation": "When retrofitting a system with a device that automatically releases refrigerant, the technician must install a high-pressure shutoff switch that prevents the compressor from increasing pressure to the point where refrigerant is vented.",
    "citation": "EPA, Choosing and Using a Retrofit Refrigerant for a CFC-12 MVAC",
    "free": false
  },
  {
    "id": "REF-018",
    "section": "refrigerants",
    "topic": "Barrier hoses",
    "question": "Why must less permeable barrier hoses be installed when retrofitting to blends that contain HCFC-22?",
    "choices": [
      "HCFC-22 can seep out through traditional CFC-12 hoses",
      "Barrier hoses are cheaper",
      "Barrier hoses change the refrigerant's GWP",
      "They are required only for appearance"
    ],
    "answerIndex": 0,
    "explanation": "HCFC-22, a component in some blends, can seep out through traditional CFC-12 hoses, so less permeable barrier hoses must be installed when switching to those blends.",
    "citation": "EPA, Choosing and Using a Retrofit Refrigerant for a CFC-12 MVAC",
    "free": false
  },
  {
    "id": "REF-019",
    "section": "refrigerants",
    "topic": "AIM Act transitions",
    "question": "How does the 2023 AIM Act Technology Transitions rule affect servicing existing MVACs?",
    "choices": [
      "It bans servicing existing vehicles with HFC-134a",
      "It does not restrict HFCs in servicing or repair of existing MVAC systems",
      "It requires all existing vehicles to be retrofitted by 2028",
      "It applies only to CFC-12"
    ],
    "answerIndex": 1,
    "explanation": "The rule restricts HFCs with a GWP of 150 or greater in newly manufactured and imported vehicles, but it does not restrict their use in servicing or repair of existing MVAC systems.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing; EPA, Acceptable Refrigerants and their Impacts",
    "free": false
  },
  {
    "id": "REF-020",
    "section": "refrigerants",
    "topic": "New light-duty vehicles",
    "question": "Under the 2023 Technology Transitions rule, what GWP limit applies to refrigerant in newly manufactured light-duty passenger vehicles?",
    "choices": [
      "4",
      "150",
      "1,430",
      "No limit"
    ],
    "answerIndex": 1,
    "explanation": "The rule sets a GWP limit of 150 for light-duty passenger vehicles beginning with Model Year 2025, and no earlier than October 24, 2024.",
    "citation": "EPA, Acceptable Refrigerants and their Impacts",
    "free": false
  },
  {
    "id": "REF-021",
    "section": "refrigerants",
    "topic": "New vs retrofit approval",
    "question": "A refrigerant is approved under SNAP for use in new MVAC systems only. May it be used to retrofit an existing system?",
    "choices": [
      "Yes, any SNAP-listed refrigerant may be used for retrofits",
      "No, vehicles may only be retrofitted with alternatives approved under SNAP for use as retrofits",
      "Yes, if the technician is certified",
      "Yes, if the system is flushed first"
    ],
    "answerIndex": 1,
    "explanation": "Some refrigerants are approved for new vehicles only and cannot be used as retrofits, and vice versa. Vehicles may only be retrofitted with alternatives approved under SNAP for use as retrofits.",
    "citation": "EPA, Choosing and Using a Retrofit Refrigerant for a CFC-12 MVAC; EPA, Acceptable Refrigerants and their Impacts",
    "free": false
  },
  {
    "id": "SVC-001",
    "section": "service",
    "topic": "Venting prohibition",
    "question": "Which law prohibits intentionally venting refrigerant from MVAC systems during service?",
    "choices": [
      "Section 609 of the Clean Air Act only",
      "Section 608 of the Clean Air Act",
      "The AIM Act only",
      "State law only"
    ],
    "answerIndex": 1,
    "explanation": "Section 608 of the Clean Air Act prohibits the intentional release (venting) of any refrigerant when maintaining, servicing, repairing, or disposing of air conditioning or refrigeration equipment, including MVAC systems.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing; 40 CFR 82.154(a)",
    "free": true
  },
  {
    "id": "SVC-002",
    "section": "service",
    "topic": "Reuse",
    "question": "Refrigerant recovered from an MVAC is to be put back into the same vehicle. What is required first?",
    "choices": [
      "Nothing, because it returns to the same vehicle",
      "It must be properly recycled or reclaimed",
      "It must be sent to EPA for testing",
      "It must be mixed with virgin refrigerant"
    ],
    "answerIndex": 1,
    "explanation": "Recovered refrigerant must be either recycled or reclaimed before it can be recharged into an MVAC, even if it is being returned to the system from which it was removed.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing",
    "free": true
  },
  {
    "id": "SVC-003",
    "section": "service",
    "topic": "Recycling vs reclamation",
    "question": "How does EPA describe the difference between recycling and reclamation?",
    "choices": [
      "They are the same process",
      "Recycling removes impurities and oil, while reclamation returns the refrigerant to virgin specifications",
      "Reclamation is done only on-site",
      "Recycling restores refrigerant to AHRI 700 purity"
    ],
    "answerIndex": 1,
    "explanation": "Recycling removes impurities and oil, while reclamation returns the refrigerant to virgin specifications. Refrigerant sent off-site must go to an EPA-certified refrigerant reclaimer.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing",
    "free": false
  },
  {
    "id": "SVC-004",
    "section": "service",
    "topic": "Reclaimed purity",
    "question": "Refrigerant from a reclamation facility that will be used to recharge MVACs must meet which standard?",
    "choices": [
      "The ARI (AHRI) 700 standard of purity",
      "SAE J639 only",
      "DOT cylinder standards only",
      "No purity standard"
    ],
    "answerIndex": 0,
    "explanation": "Refrigerant from reclamation facilities used to recharge MVACs must be at or above the ARI 700 standard of purity.",
    "citation": "40 CFR 82.32(e)(2)",
    "free": false
  },
  {
    "id": "SVC-005",
    "section": "service",
    "topic": "Off-site recycling",
    "question": "When may refrigerant be recycled off-site under the Section 609 regulations?",
    "choices": [
      "Whenever it is cheaper",
      "Only if it was extracted with recover-only equipment and is recycled off-site by equipment owned by the person who owns both that equipment and owns or operates the establishment where it was extracted",
      "Whenever it is sent to any other shop",
      "Never"
    ],
    "answerIndex": 1,
    "explanation": "Refrigerant may be recycled off-site only if it is extracted using recover-only equipment and subsequently recycled off-site by equipment owned by the person that owns both the recover-only equipment and owns or operates the establishment at which the refrigerant was extracted.",
    "citation": "40 CFR 82.32(e)(2)",
    "free": false
  },
  {
    "id": "SVC-006",
    "section": "service",
    "topic": "When recovery is required",
    "question": "Before which work must approved equipment be used to extract refrigerant from an MVAC?",
    "choices": [
      "Only before replacing the compressor",
      "Any service during which discharge of refrigerant from the MVAC can reasonably be expected",
      "Only before painting the vehicle",
      "Only when the system is empty"
    ],
    "answerIndex": 1,
    "explanation": "Approved equipment must be used to extract refrigerant before performing any service during which discharge of refrigerant from the MVAC can reasonably be expected.",
    "citation": "40 CFR 82.32(e)(2); EPA, Regulatory Requirements for MVAC System Servicing",
    "free": true
  },
  {
    "id": "SVC-007",
    "section": "service",
    "topic": "Improper use",
    "question": "Which action is an improper use of equipment under the Section 609 regulations?",
    "choices": [
      "Recycling refrigerant before returning it to the vehicle",
      "Intentionally venting or disposing of refrigerant to the atmosphere",
      "Following the manufacturer's operating guide",
      "Sending recovered refrigerant to a reclaimer"
    ],
    "answerIndex": 1,
    "explanation": "Intentionally venting or disposing of refrigerant to the atmosphere is an improper use of equipment.",
    "citation": "40 CFR 82.32(e)(2)",
    "free": false
  },
  {
    "id": "SVC-008",
    "section": "service",
    "topic": "R-12 purity",
    "question": "What moisture limit does the standard of purity for recycled CFC-12 set for use in mobile A/C systems?",
    "choices": [
      "15 ppm by weight",
      "50 ppm by weight",
      "400 ppm by weight",
      "4,000 ppm by weight"
    ],
    "answerIndex": 0,
    "explanation": "Appendix A limits contaminants in recycled R-12 to moisture of 15 ppm by weight, refrigerant oil of 4,000 ppm by weight, and noncondensable gases (air) of 330 ppm by weight.",
    "citation": "40 CFR Part 82, Subpart B, Appendix A",
    "free": false
  },
  {
    "id": "SVC-009",
    "section": "service",
    "topic": "R-12 oil limit",
    "question": "What is the refrigerant oil limit for recycled CFC-12 in Appendix A?",
    "choices": [
      "15 ppm by weight",
      "330 ppm by weight",
      "4,000 ppm by weight",
      "45,000 ppm by weight"
    ],
    "answerIndex": 2,
    "explanation": "The Appendix A purity standard for recycled R-12 allows refrigerant oil up to 4,000 ppm by weight.",
    "citation": "40 CFR Part 82, Subpart B, Appendix A",
    "free": false
  },
  {
    "id": "SVC-010",
    "section": "service",
    "topic": "Purity standards",
    "question": "Which SAE purity standards are referenced for recycled CFC-12 and recycled HFC-134a?",
    "choices": [
      "J1991 for CFC-12 and J2099 for HFC-134a",
      "J2099 for CFC-12 and J1991 for HFC-134a",
      "J639 for both",
      "J1771 for both"
    ],
    "answerIndex": 0,
    "explanation": "The equipment standards refer to SAE J1991, Standard of Purity for Use in Mobile Air-Conditioning Systems, for recycled R-12, and SAE J2099, Standard of Purity for Recycled HFC-134a, for recycled R-134a.",
    "citation": "40 CFR Part 82, Subpart B, Appendices A and C",
    "free": true
  },
  {
    "id": "SVC-011",
    "section": "service",
    "topic": "Used R-134a containers",
    "question": "How is a portable refillable container of used HFC-134a identified under the J2810 standard?",
    "choices": [
      "Gray with a yellow top",
      "Blue with a yellow top",
      "White with a red top",
      "Green with a white top"
    ],
    "answerIndex": 1,
    "explanation": "The container must be blue with a yellow top to indicate used HFC-134a and permanently marked \"CONTAMINATED HFC-134a (R-134a)—DO NOT USE, MUST BE REPROCESSED.\" Used CFC-12 containers are gray with a yellow top.",
    "citation": "40 CFR Part 82, Subpart B, Appendix D (SAE J2810)",
    "free": false
  },
  {
    "id": "SVC-012",
    "section": "service",
    "topic": "Refrigerant identification",
    "question": "Recovery equipment without refrigerant identification capability must warn the technician about what?",
    "choices": [
      "That failure to verify the system contains only the intended refrigerant can expose the technician to danger from flammable or toxic refrigerants",
      "That the equipment needs calibration yearly",
      "That the vehicle warranty is void",
      "That recovery takes longer in winter"
    ],
    "answerIndex": 0,
    "explanation": "The instructions must warn that failing to verify the system contains only R-134a potentially exposes the technician to danger from flammable refrigerants and health hazards from toxic refrigerants, and must alert to contamination problems.",
    "citation": "40 CFR Part 82, Subpart B, Appendix D (SAE J2810)",
    "free": false
  },
  {
    "id": "SVC-013",
    "section": "service",
    "topic": "Identifier standard",
    "question": "If recovery equipment has refrigerant identification equipment, which SAE standard must the identifier meet?",
    "choices": [
      "SAE J1771",
      "SAE J1990",
      "SAE J2196",
      "SAE J2296"
    ],
    "answerIndex": 0,
    "explanation": "The J2788 and J2810 standards state that recovery equipment having refrigerant identification equipment shall meet the requirements of SAE J1771, Criteria for Refrigerant Identification Equipment for Use with Mobile Air-Conditioning Systems.",
    "citation": "40 CFR Part 82, Subpart B, Appendices C and D",
    "free": false
  },
  {
    "id": "SVC-014",
    "section": "service",
    "topic": "Safe disposal",
    "question": "When an MVAC system enters the waste stream, who must remove the refrigerant, or make sure it has been removed, before disposal?",
    "choices": [
      "The vehicle's first owner",
      "The final person in the disposal chain",
      "The refrigerant manufacturer",
      "The certification program"
    ],
    "answerIndex": 1,
    "explanation": "When an MVAC system enters the waste stream, the final person in the disposal chain must remove the refrigerant, or make certain that their customer has removed it, prior to disposal.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing",
    "free": false
  },
  {
    "id": "SVC-015",
    "section": "service",
    "topic": "Disposal facilities",
    "question": "Refrigerant extracted from an MVAC bound for disposal at a motor vehicle disposal facility may be reused in an MVAC only if it is first:",
    "choices": [
      "Filtered through a shop rag",
      "Reclaimed, or recovered with approved equipment and then properly recycled by the facility that recharges it",
      "Stored for one year",
      "Mixed with new refrigerant"
    ],
    "answerIndex": 1,
    "explanation": "Such refrigerant may not be reused unless it is recovered and reclaimed, or recovered using approved recycling equipment dedicated to MVACs and MVAC-like appliances and then properly recycled by the facility that charges it.",
    "citation": "40 CFR 82.34(d)",
    "free": false
  },
  {
    "id": "SVC-016",
    "section": "service",
    "topic": "Disposal facility definition",
    "question": "Which facility is a motor vehicle disposal facility under the Section 609 regulations?",
    "choices": [
      "A collision repair shop",
      "A dealership service department",
      "A scrap yard or salvage yard that dismantles, crushes, or recycles vehicles",
      "A tire store"
    ],
    "answerIndex": 2,
    "explanation": "A motor vehicle disposal facility is a commercial facility that dismantles, crushes, or recycles MVACs or MVAC-like appliances, such as automotive recycling facilities, scrap yards, landfills, and salvage yards. Repair and servicing facilities, including collision repair facilities, are not disposal facilities.",
    "citation": "40 CFR 82.32(i)",
    "free": false
  },
  {
    "id": "SVC-017",
    "section": "service",
    "topic": "Lubricant",
    "question": "According to the equipment standards' manual requirements, which lubricant should be replaced in the MVAC system?",
    "choices": [
      "The lubricant removed during recovery, after filtering",
      "Only new lubricant, as identified by the system manufacturer",
      "Any mineral oil",
      "No lubricant should ever be replaced"
    ],
    "answerIndex": 1,
    "explanation": "The instruction manual must state that only new lubricant, as identified by the system manufacturer, should be replaced in the system, and that removed lubricant must be disposed of according to applicable regulations.",
    "citation": "40 CFR Part 82, Subpart B, Appendices C and D",
    "free": false
  },
  {
    "id": "SAL-001",
    "section": "sales",
    "topic": "Shop certification",
    "question": "What must a new service shop, or a shop servicing MVACs for the first time, send to its EPA Regional Office?",
    "choices": [
      "A copy of every technician's driver's license",
      "A one-time certification that it has acquired and is properly using approved refrigerant handling equipment",
      "A monthly refrigerant usage report",
      "A list of vehicles serviced"
    ],
    "answerIndex": 1,
    "explanation": "New shops or shops servicing MVAC systems for the first time must certify to their EPA Regional Office that they have acquired and are properly using approved refrigerant handling equipment. This is a one-time requirement.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing; 40 CFR 82.42(a)",
    "free": true
  },
  {
    "id": "SAL-002",
    "section": "sales",
    "topic": "New equipment",
    "question": "A shop certified its CFC-12 equipment years ago and now buys R-1234yf equipment. Must it submit a new equipment certification?",
    "choices": [
      "Yes, every new machine requires a new certification",
      "Yes, because the refrigerant changed",
      "No, a shop that certified ownership of CFC-12 or HFC-134a equipment in the past need not resubmit, even for equipment for a different refrigerant",
      "Only if the shop moved"
    ],
    "answerIndex": 2,
    "explanation": "If a shop has certified ownership of CFC-12 or HFC-134a equipment at any time in the past, it is not required to resubmit certification when it purchases new equipment, even equipment for a different refrigerant such as HFO-1234yf.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing",
    "free": true
  },
  {
    "id": "SAL-003",
    "section": "sales",
    "topic": "Certification statement",
    "question": "Which information must the shop's equipment certification statement include?",
    "choices": [
      "The purchaser's name, the establishment's details, and the equipment's brand, model, year, and serial number",
      "Only the shop's tax ID",
      "Only the technician's certification number",
      "The VIN of each vehicle serviced"
    ],
    "answerIndex": 0,
    "explanation": "The signed statement includes the name of the purchaser, the establishment's name, address, and telephone number, and the brand, model number, year, and serial number of the equipment, plus statements that the equipment is approved and users are certified.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing; 40 CFR 82.42(a)",
    "free": true
  },
  {
    "id": "SAL-004",
    "section": "sales",
    "topic": "Shop records",
    "question": "Which records must service shops keep on-site?",
    "choices": [
      "Records proving each person using the equipment is trained and certified under Section 609, and the name and address of any facility receiving recovered refrigerant",
      "Customer satisfaction surveys",
      "Vehicle registration records",
      "Only purchase receipts for refrigerant"
    ],
    "answerIndex": 0,
    "explanation": "Service shops must maintain on-site records proving that each person using servicing equipment has been properly trained and certified under Section 609, and records of the name and address of any facility to which they send recovered refrigerant.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing; 40 CFR 82.42(b)",
    "free": true
  },
  {
    "id": "SAL-005",
    "section": "sales",
    "topic": "Record retention",
    "question": "How long must records required under the Section 609 regulations be kept?",
    "choices": [
      "1 year",
      "3 years",
      "5 years",
      "Indefinitely"
    ],
    "answerIndex": 1,
    "explanation": "Records must be maintained for 3 years. Entities that service MVACs for consideration must keep these records on-site.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing; 40 CFR 82.42(b)(4)",
    "free": false
  },
  {
    "id": "SAL-006",
    "section": "sales",
    "topic": "EPA access",
    "question": "Must a shop that services MVACs for consideration allow EPA representatives access to required records?",
    "choices": [
      "No, records are private",
      "Yes, entities servicing MVACs for consideration must allow authorized EPA representatives entry and access to all required records",
      "Only with a court order",
      "Only if the shop has been cited before"
    ],
    "answerIndex": 1,
    "explanation": "All entities that service MVACs for consideration must allow an authorized representative of the Administrator entry onto their premises, upon presentation of credentials, and give access to all records required under §82.42.",
    "citation": "40 CFR 82.42(b)(5)",
    "free": false
  },
  {
    "id": "SAL-007",
    "section": "sales",
    "topic": "Small containers of CFC-12",
    "question": "Who may buy CFC-12 in a container holding less than 20 pounds?",
    "choices": [
      "Any adult",
      "Only technicians certified under Section 609, unless the containers are bought for resale only",
      "Anyone with a Section 608 Type I card",
      "Only vehicle manufacturers"
    ],
    "answerIndex": 1,
    "explanation": "CFC-12 in a container of less than 20 pounds may only be sold to technicians certified under Section 609. The seller must verify the purchaser's Section 609 certification, unless the purchase is for resale only.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing; 40 CFR 82.34(b)",
    "free": false
  },
  {
    "id": "SAL-008",
    "section": "sales",
    "topic": "Resale exception",
    "question": "A buyer purchases small containers of CFC-12 for resale only. What must the seller obtain?",
    "choices": [
      "Nothing",
      "A written statement from the purchaser that the containers are for resale only, including the purchaser's name and business address",
      "A copy of the buyer's driver's license only",
      "Approval from EPA headquarters"
    ],
    "answerIndex": 1,
    "explanation": "The exception applies when small containers are purchased for resale only. The seller must obtain a written statement from the purchaser that the containers are for resale only, including the purchaser's name and business address, and keep it for 3 years.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing; 40 CFR 82.42(b)(3)",
    "free": false
  },
  {
    "id": "SAL-009",
    "section": "sales",
    "topic": "Retail sign",
    "question": "What must a retailer that sells containers of less than 20 pounds of CFC-12 MVAC refrigerant display?",
    "choices": [
      "A price list",
      "A sign where sales occur stating the certification requirements for purchasers",
      "A copy of the Clean Air Act",
      "Nothing"
    ],
    "answerIndex": 1,
    "explanation": "Any person conducting retail sales of such containers must prominently display a sign where sales occur stating that it is a violation of federal law to sell them to anyone not properly trained and certified.",
    "citation": "40 CFR 82.42(c); EPA, Regulatory Requirements for MVAC System Servicing",
    "free": false
  },
  {
    "id": "SAL-010",
    "section": "sales",
    "topic": "Small cans for DIYers",
    "question": "Small cans of R-134a for MVAC use may be sold to people without certification if the cans:",
    "choices": [
      "Are designed to hold two pounds or less, have a unique fitting, and have a self-sealing valve",
      "Hold less than 20 pounds",
      "Are labeled for professional use",
      "Are sold only online"
    ],
    "answerIndex": 0,
    "explanation": "The sales restriction exempts non-exempt substitute refrigerant intended for MVAC use sold in a container designed to hold two pounds or less, with a unique fitting and, if manufactured or imported on or after January 1, 2018, a self-sealing valve.",
    "citation": "40 CFR 82.154(c)(1)(ix); EPA, Refrigerant Sales Restriction",
    "free": false
  },
  {
    "id": "SAL-011",
    "section": "sales",
    "topic": "Self-sealing valve",
    "question": "What must the self-sealing valve on a small can of MVAC substitute refrigerant do?",
    "choices": [
      "Stay open after first use",
      "Automatically close and seal when not dispensing refrigerant",
      "Release pressure above 100 psig",
      "Indicate the refrigerant type by color"
    ],
    "answerIndex": 1,
    "explanation": "Each small container must be equipped with a single self-sealing valve that automatically closes and seals when not dispensing refrigerant. The leakage rate from the container must not exceed 3.00 grams per year when the valve is closed.",
    "citation": "40 CFR 82.154(c)(2)",
    "free": false
  },
  {
    "id": "SAL-012",
    "section": "sales",
    "topic": "Small can records",
    "question": "Must sellers keep sales records for small cans of MVAC substitute refrigerant equipped with self-sealing valves?",
    "choices": [
      "Yes, for 3 years",
      "Yes, for 1 year",
      "No, there is an exception from the recordkeeping requirements for these small cans",
      "Only for online sales"
    ],
    "answerIndex": 2,
    "explanation": "EPA says there is an exception from the recordkeeping requirements for small cans (two pounds or less) of non-exempt substitute refrigerant for MVAC use equipped with a self-sealing valve.",
    "citation": "EPA, Questions and Answers about the Refrigerant Sales Restriction; 40 CFR 82.154(c)(3)",
    "free": false
  },
  {
    "id": "SAL-013",
    "section": "sales",
    "topic": "What 609 technicians may buy",
    "question": "May a refrigerant seller sell a Section 609 certified technician a refrigerant that is not suitable for use in MVAC systems?",
    "choices": [
      "Yes, 609 certification covers all refrigerants",
      "No, 609 certified technicians may only purchase refrigerant that is acceptable for use in MVACs",
      "Yes, if the container is under 20 pounds",
      "Yes, if the technician also owns a recovery machine"
    ],
    "answerIndex": 1,
    "explanation": "Section 609 regulations specifically address MVAC servicing, so 609 certified technicians may only purchase refrigerant that is acceptable for use in MVACs.",
    "citation": "EPA, Questions and Answers about the Refrigerant Sales Restriction",
    "free": false
  },
  {
    "id": "SAL-014",
    "section": "sales",
    "topic": "HCFC-22 purchases",
    "question": "May a technician certified only under Section 609 purchase HCFC-22?",
    "choices": [
      "Yes, in any size container",
      "Yes, in containers under 20 pounds",
      "No, Section 609 technicians cannot purchase HCFC-22 in any size container",
      "Only for bus air conditioning"
    ],
    "answerIndex": 2,
    "explanation": "Section 609 certification is required to purchase CFC-12 or EPA-approved substitutes for MVACs containing an ODS, but Section 609 technicians cannot purchase HCFC-22 in any size container.",
    "citation": "EPA, Section 608 and Section 609 Overlap",
    "free": false
  },
  {
    "id": "SAL-015",
    "section": "sales",
    "topic": "Sales invoices",
    "question": "Which information must refrigerant sellers' invoices include?",
    "choices": [
      "The name of the purchaser, the date of sale, and the quantity purchased",
      "The technician's certification number only",
      "The vehicle VIN",
      "The refrigerant's GWP"
    ],
    "answerIndex": 0,
    "explanation": "Vendors must maintain invoices that indicate the name of the purchaser, the date of sale, and the quantity of refrigerant purchased. The record does not need to include the technician's certification number. Records are kept for three years.",
    "citation": "EPA, Questions and Answers about the Refrigerant Sales Restriction; 40 CFR 82.154(c)(3)",
    "free": false
  },
  {
    "id": "SAL-016",
    "section": "sales",
    "topic": "Used refrigerant",
    "question": "Used refrigerant recovered from an MVAC may be sold for reuse in an MVAC without reclamation if it:",
    "choices": [
      "Was used only in an MVAC or MVAC-like appliance, is to be used only in one, and was recycled in accordance with Subpart B",
      "Looks clean",
      "Is sold to any adult",
      "Is transferred to a small can"
    ],
    "answerIndex": 0,
    "explanation": "Used refrigerant generally must be reclaimed by an EPA-certified reclaimer before sale. An exception applies to refrigerant used only in an MVAC or MVAC-like appliance that is to be used only in an MVAC or MVAC-like appliance and was recycled in accordance with Subpart B.",
    "citation": "40 CFR 82.154(d)",
    "free": false
  },
  {
    "id": "SAL-017",
    "section": "sales",
    "topic": "Sales restriction start",
    "question": "Beginning January 1, 2018, the refrigerant sales restriction also applied to which refrigerants?",
    "choices": [
      "Only CFC-12",
      "Non-ozone-depleting refrigerants such as HFCs and HFOs, except qualifying small cans for MVAC DIY use",
      "Only ammonia",
      "Only refrigerants sold to dealers"
    ],
    "answerIndex": 1,
    "explanation": "Beginning January 1, 2018, the sales restriction extended to non-ozone-depleting refrigerants like HFCs and HFOs, except small cans of substitute refrigerants sold to DIYers for servicing MVACs.",
    "citation": "EPA, Section 608 and Section 609 Overlap",
    "free": false
  },
  {
    "id": "SAF-001",
    "section": "safety",
    "topic": "Hydrocarbon risks",
    "question": "What does EPA say about the safety risks of using hydrocarbon refrigerants in MVACs?",
    "choices": [
      "They are safer than R-134a",
      "Their use can result in fire or explosion, possibly causing injury and property damage",
      "They only reduce cooling performance",
      "They are safe if the system is leak-free"
    ],
    "answerIndex": 1,
    "explanation": "EPA strongly advises against using HC refrigerants in MVACs because their use can result in fire or explosion, possibly causing injury and property damage. It may also void the car's warranty.",
    "citation": "EPA, Q&A About the Safety Risks of Using Hydrocarbons in MVACs",
    "free": true
  },
  {
    "id": "SAF-002",
    "section": "safety",
    "topic": "Suspect HC refrigerant",
    "question": "If a vehicle owner suspects a hydrocarbon refrigerant was put into the MVAC, what does EPA recommend?",
    "choices": [
      "Vent the system outdoors",
      "Contact a certified Section 609 technician or the state or local fire marshal for guidance",
      "Add R-134a on top of it",
      "Drive the vehicle until the refrigerant leaks out"
    ],
    "answerIndex": 1,
    "explanation": "EPA recommends contacting a certified Section 609 technician at an auto repair shop or the state or local fire marshal. Recovery equipment designed and approved for flammable refrigerants is available to remove the HC refrigerant safely.",
    "citation": "EPA, Q&A About the Safety Risks of Using Hydrocarbons in MVACs",
    "free": true
  },
  {
    "id": "SAF-003",
    "section": "safety",
    "topic": "Flammable equipment",
    "question": "Why must equipment meeting SAE J2843, J2851, and J3030 have suitable electrical components?",
    "choices": [
      "Because R-1234yf is listed by ASHRAE as mildly flammable (A2L)",
      "Because R-1234yf is toxic",
      "Because R-1234yf operates at very high voltage",
      "Because R-1234yf is ozone-depleting"
    ],
    "answerIndex": 0,
    "explanation": "Because R-1234yf is classified by ASHRAE as mildly flammable, equipment meeting these standards must have electrical components deemed acceptable for exposure to refrigerants at that level of flammability, ensuring technician safety.",
    "citation": "EPA final rule, 86 FR 15587 (2021)",
    "free": false
  },
  {
    "id": "SAF-004",
    "section": "safety",
    "topic": "Contaminated refrigerant recovery",
    "question": "What should happen to contaminated refrigerant recovered with SAE J2851 equipment?",
    "choices": [
      "It should be recycled on-site and reused",
      "It should be returned to a reclamation facility that processes it per AHRI 700",
      "It should be vented",
      "It should be sold to DIYers"
    ],
    "answerIndex": 1,
    "explanation": "Refrigerant recovered with J2851 equipment cannot be recycled on-site and instead should be returned to an EPA-approved reclamation facility that will process it appropriately as per AHRI 700.",
    "citation": "EPA final rule, 86 FR 15587 (2021)",
    "free": false
  },
  {
    "id": "SAF-005",
    "section": "safety",
    "topic": "Mixing refrigerants",
    "question": "Why is preventing the mixing of different MVAC refrigerants important?",
    "choices": [
      "Mixed refrigerants cool better",
      "Preventing mixing facilitates refrigerant recycling and reduces releases into the atmosphere",
      "Mixing is required for retrofits",
      "Mixing lowers the system pressure"
    ],
    "answerIndex": 1,
    "explanation": "EPA notes that use of equipment meeting the standards should reduce mixing of refrigerants, and preventing mixing facilitates refrigerant recycling and reduces releases into the atmosphere.",
    "citation": "EPA final rule, 86 FR 15587 (2021)",
    "free": false
  },
  {
    "id": "SAF-006",
    "section": "safety",
    "topic": "Unique fittings locations",
    "question": "Where are the unique fittings for each SNAP-approved MVAC refrigerant required?",
    "choices": [
      "Only on the car",
      "On the car, on recovery and recycling equipment, on large refrigerant containers, and on taps on small cans and other charging equipment",
      "Only on small cans",
      "Only on recovery machines"
    ],
    "answerIndex": 1,
    "explanation": "The fittings are attachment points on the car itself, on all recovery and recycling equipment, on large refrigerant containers, and on taps on small cans of refrigerant and other charging equipment.",
    "citation": "EPA, Unique Fittings and Label Colors",
    "free": false
  },
  {
    "id": "SAF-007",
    "section": "safety",
    "topic": "Enforcement",
    "question": "What range of enforcement actions can EPA take for violations of Title VI refrigerant regulations?",
    "choices": [
      "Warning letters only",
      "From civil fines to criminal prosecutions",
      "Only equipment confiscation",
      "Only state penalties"
    ],
    "answerIndex": 1,
    "explanation": "EPA is charged with enforcing these regulations, and enforcement actions range from civil fines to criminal prosecutions.",
    "citation": "EPA, Background and Resources",
    "free": false
  },
  {
    "id": "SAF-008",
    "section": "safety",
    "topic": "Illegally imported ODS",
    "question": "EPA found small cans marketed as \"F-12\" containing CFC-12 and other ODS. Which statement is correct?",
    "choices": [
      "Selling them is legal if the buyer is certified",
      "No person may sell or distribute regulated ODS that they know, or have reason to know, was imported illegally",
      "They may be sold to DIYers in small cans",
      "They are exempt because they are blends"
    ],
    "answerIndex": 1,
    "explanation": "Under current regulations, the import of these cans is illegal, and no person may sell or distribute, or offer for sale or distribution, any regulated ozone-depleting substance that they know, or have reason to know, was imported illegally.",
    "citation": "EPA, Regulatory Requirements for MVAC System Servicing",
    "free": false
  },
  {
    "id": "SAF-009",
    "section": "safety",
    "topic": "Program review",
    "question": "How often must directors of approved Section 609 certification programs submit a written summary of their review of test subject material to EPA?",
    "choices": [
      "Every year",
      "Every two years",
      "Every five years",
      "Only when EPA requests it"
    ],
    "answerIndex": 1,
    "explanation": "Directors of approved certification programs must periodically review test subject material and update it based on the latest technological developments. A written summary of the review and changes must be submitted to the Administrator every two years.",
    "citation": "40 CFR 82.40(c)",
    "free": false
  },
  {
    "id": "SAF-010",
    "section": "safety",
    "topic": "MVAC-like equipment",
    "question": "What must all persons opening MVAC-like appliances have at their place of business?",
    "choices": [
      "At least one piece of approved recovery or recycling equipment",
      "A Section 608 Type III card",
      "A refrigerant identifier only",
      "Nothing specific"
    ],
    "answerIndex": 0,
    "explanation": "All persons opening MVAC-like appliances must have at least one piece of approved recovery or recycling equipment available at their place of business.",
    "citation": "40 CFR 82.32(e)(5)",
    "free": false
  }
];
  if (typeof module !== "undefined" && module.exports) module.exports = questions;
  else root.EPA609_QUESTIONS = questions;
})(typeof window !== "undefined" ? window : globalThis);
