import type { LegalGuidance } from "./types";

const DEFAULT_GUIDANCE: Omit<LegalGuidance, "countryCode" | "countryName"> = {
  advanceDirectives:
    "Most jurisdictions recognize advance directives (living wills, healthcare proxies). Requirements vary — some require witnesses, others require notarization. Consult a local attorney to ensure your document meets formal requirements.",
  bodyDisposition:
    "Laws govern cremation, burial, organ donation, and body donation. Medical donation typically requires prior registration and family consent at time of death. Natural/green burial may be restricted in urban areas.",
  estateAndWill:
    "A formal will is generally required to distribute money and property. Intestacy laws apply if no valid will exists. Wills typically require written form, signature, and witnesses; some jurisdictions accept holographic (handwritten) wills.",
  notarization:
    "Notarization strengthens enforceability but is not always required. Some countries require wills to be notarized or registered with a court or notary public. Self-written wishes may serve as guidance but may not be legally binding.",
  conflictRemedies:
    "If family members disagree, courts typically resolve disputes using statutory hierarchy (spouse, children, parents). Mediation and family conferences are encouraged. A clearly dated, witnessed document reduces conflict.",
  effectiveness:
    "For maximum legal effect: (1) put wishes in writing, (2) sign before witnesses, (3) consider notarization, (4) register with relevant authorities, (5) inform your healthcare proxy and family, (6) review periodically.",
  additionalNotes:
    "This information is general guidance only and not legal advice. Laws change frequently. Always consult a qualified legal professional in your jurisdiction.",
};

function makeLegal(
  code: string,
  name: string,
  overrides: Partial<Omit<LegalGuidance, "countryCode" | "countryName">> = {}
): LegalGuidance {
  return {
    countryCode: code,
    countryName: name,
    ...DEFAULT_GUIDANCE,
    ...overrides,
  };
}

export const LEGAL_DATA: Record<string, LegalGuidance> = {
  US: makeLegal("US", "United States", {
    advanceDirectives:
      "Advance directives are recognized in all 50 states but laws differ. Most states require two witnesses; some accept notarization instead. POLST/MOLST forms apply to emergency medical settings. The Patient Self-Determination Act requires hospitals to inform patients of their rights.",
    bodyDisposition:
      "Cremation requires authorization from next-of-kin in most states. Green/natural burial is legal in many states but cemetery regulations vary. Whole-body donation requires registration with medical schools. Organ donation via registry (Donate Life) is strongly encouraged.",
    estateAndWill:
      "Wills must generally be in writing, signed, and witnessed by two disinterested parties. Holographic wills accepted in ~25 states. Community property states (AZ, CA, TX, etc.) have special rules. Revocable living trusts avoid probate in many cases.",
    notarization:
      "Notarization is not universally required but recommended. Some states allow 'self-proving affidavits' with notarized witness signatures. Estate planning documents should be stored with attorney, safe deposit box, or trusted person.",
    conflictRemedies:
      "Probate courts resolve will contests. No-contest clauses are enforceable in many states. Mediation is common. Healthcare disputes may go to ethics committees or courts. Durable power of attorney for healthcare designates decision-maker.",
    effectiveness:
      "High effectiveness when: (1) state-specific advance directive form used, (2) will properly witnessed, (3) healthcare proxy designated, (4) documents shared with family and physicians, (5) registered with organ donation registry if applicable.",
    additionalNotes:
      "Federal law does not govern wills or advance directives — state law applies. If you move states, review and update documents. Assisted dying is legal in CA, CO, OR, WA, VT, MT, NM, HI, ME, NJ, and DC with strict eligibility.",
  }),

  GB: makeLegal("GB", "United Kingdom", {
    advanceDirectives:
      "Advance decisions (living wills) are legally binding in England & Wales under the Mental Capacity Act 2005 if valid and applicable. Must specify refusal of treatment when you have capacity. Lasting Power of Attorney (LPA) for health & welfare is strongly recommended.",
    bodyDisposition:
      "Cremation requires application by executor or nearest relative. Natural burial available at designated sites. Body donation to medical science via HTA-licensed institutions. Organ donation uses opt-out system in England, Wales, and Scotland since 2020.",
    estateAndWill:
      "Wills must be in writing, signed by testator in presence of two witnesses who also sign. Holographic wills not recognized. Intestacy rules under Administration of Estates Act. Inheritance tax may apply above nil-rate band.",
    notarization:
      "Notarization not required for domestic wills. For international assets, notarized or apostilled copies may be needed. Will should be stored with solicitor or National Will Register.",
    conflictRemedies:
      "Probate Registry validates wills. Inheritance (Provision for Family and Dependants) Act 1975 allows claims by dependents. Court of Protection handles disputes when capacity is in question.",
    effectiveness:
      "Advance decisions are legally binding when properly drafted. LPAs must be registered with OPG (£82 fee). Wills are effective upon death after probate granted.",
    additionalNotes:
      "Scotland and Northern Ireland have separate legal systems. Assisted dying is not currently legal in the UK but is under parliamentary review.",
  }),

  CA: makeLegal("CA", "Canada", {
    advanceDirectives:
      "Advance care planning documents recognized provincially. Ontario uses Power of Attorney for Personal Care; BC uses Representation Agreement. Requirements vary by province — typically witnessed signatures.",
    bodyDisposition:
      "Cremation regulated provincially, usually requires medical certificate. Green burial available in several provinces. Body donation through university medical programs. Organ donation via provincial registry (e.g., Trillium Gift of Life in Ontario).",
    estateAndWill:
      "Wills must be written, signed, and witnessed by two people (beneficiaries should not witness). Holograph wills valid in some provinces. Probate required in most provinces for estate administration.",
    notarization:
      "Notarization not required domestically. Some provinces offer will registration services. Legal advice recommended for complex estates.",
    conflictRemedies:
      "Provincial courts handle will challenges. Dependants' relief legislation in all provinces. Mediation available through estate lawyers.",
    effectiveness:
      "Register organ donation wishes provincially. Keep advance directive accessible to healthcare providers. Review when moving provinces.",
    additionalNotes:
      "Medical assistance in dying (MAID) has been legal since 2016 with strict eligibility criteria, expanded in 2021 and 2023.",
  }),

  AU: makeLegal("AU", "Australia", {
    advanceDirectives:
      "Advance care directives recognized in all states/territories but legislation differs. NSW, Victoria, and QLD have specific statutory forms. Appointment of enduring guardian or medical treatment decision maker recommended.",
    bodyDisposition:
      "Cremation requires Form 1 ( cremation permit). Natural burial sites available. Body donation via university programs (must register in advance). Organ donation via DonateLife registry (opt-in).",
    estateAndWill:
      "Wills must be in writing, signed, and witnessed by two people present at same time. Handwritten wills may be accepted via court order in some cases. Probate through Supreme Court of each state.",
    notarization:
      "Not required for domestic wills. International estates may need notarized copies.",
    conflictRemedies:
      "Family provision claims available in all states. Courts can validate informal documents under certain circumstances.",
    effectiveness:
      "State-specific forms provide highest certainty. Upload advance care directive to My Health Record. Inform GP and family.",
    additionalNotes:
      "Voluntary assisted dying is legal in Victoria, Western Australia, Tasmania, Queensland, South Australia, and New South Wales with varying eligibility criteria.",
  }),

  DE: makeLegal("DE", "Germany", {
    advanceDirectives:
      "Patientenverfügung (patient decree) and Vorsorgevollmacht (power of attorney) are recognized. Patient decree should be specific about treatments refused. Betreuungsverfügung allows naming a guardian.",
    bodyDisposition:
      "Cremation legal and common (~70%). FriedWefG regulates burial. Body donation to anatomical institutes requires prior registration. Organ donation uses opt-out system since 2023 (Widerspruchslösung).",
    estateAndWill:
      "Erbschein (certificate of inheritance) often needed. Notarial will (notarielle Testament) provides highest certainty. Handwritten holographic will (eigenhändig) valid if entirely handwritten and signed.",
    notarization:
      "Notarial wills are self-proving. Handwritten wills need no witnesses but are easier to challenge. Register with local Betreuungsgericht for guardianship documents.",
    conflictRemedies:
      "Pflichtteil (forced heirship) gives children/spouse minimum shares. Nachlassgericht (probate court) resolves disputes.",
    effectiveness:
      "Notarial will + registered patient decree + Vorsorgevollmacht = highest effectiveness. Store copies with attorney, doctor, and trusted person.",
    additionalNotes:
      "Assisted suicide with professional help is legal under specific conditions since 2020 court ruling. Active euthanasia remains illegal.",
  }),

  FR: makeLegal("FR", "France", {
    advanceDirectives:
      "Directives anticipées are recognized under Leonetti-Claeys law. Can refuse unreasonable obstinacy of treatment. Person of trust (personne de confiance) should be designated in writing.",
    bodyDisposition:
      "Cremation requires declaration of no objection from family. Natural burial (sépulture naturelle) available in designated cemeteries. Body donation possible through science faculties. Organ donation opt-out since 2023.",
    estateAndWill:
      "Holographic will (olographe) — entirely handwritten, dated, signed — valid without witnesses. Authentic will before notaire is most secure. Réserve héréditaire limits freedom for reserved heirs (children).",
    notarization:
      "Notarial will (authentique) is self-executing. Handwritten wills should be registered with notaire for safekeeping.",
    conflictRemedies:
      "Tribunal judiciaire handles estate disputes. Reserved portion rules protect children. Mediation through notaire.",
    effectiveness:
      "Directives anticipées should be written, dated, signed, and given to person of trust and physician. Notarial will recommended for complex estates.",
    additionalNotes:
      "Claeys-Leonetti law allows deep and continuous sedation until death for terminal patients. Active euthanasia remains illegal.",
  }),

  JP: makeLegal("JP", "Japan", {
    advanceDirectives:
      "Advance directives increasingly recognized but not yet comprehensively legislated. Informed consent framework under medical law. Designating a family member as decision-maker is common practice.",
    bodyDisposition:
      "Cremation rate exceeds 99%. Burial requires cemetery plot (expensive, limited). Body donation rare but possible through universities. Organ donation requires family consent even if registered.",
    estateAndWill:
      "Notarial will (公正証書遺言) made before notary with two witnesses is most reliable. Holographic will (自筆証書遺言) valid if handwritten. Legal share (法定相続分) limits testamentary freedom.",
    notarization:
      "Notarial will is standard for enforceability. Holographic wills should be kept at home or with family court.",
    conflictRemedies:
      "Family court handles inheritance disputes. Mandatory legal share for certain heirs. Mediation through judicial scrivener.",
    effectiveness:
      "Notarial will strongly recommended. Discuss end-of-life wishes with family as cultural consensus is important.",
    additionalNotes:
      "No legal framework for assisted dying. Palliative care emphasis. Advance directive legislation under ongoing discussion.",
  }),

  CN: makeLegal("CN", "China", {
    advanceDirectives:
      "Shenzhen and other cities pilot advance directive programs. National legislation pending. Family-based decision making is the cultural and practical norm.",
    bodyDisposition:
      "Cremation mandatory or strongly encouraged in most urban areas. Burial land limited. Body donation through medical universities. Organ donation via China Organ Transplant Response System.",
    estateAndWill:
      "Notarized will (公证遗嘱) has highest legal weight. Self-written, witnessed, and audio/video wills also recognized under Civil Code (2021). Statutory inheritance applies without valid will.",
    notarization:
      "Notarized will at notary public office is most enforceable. Civil Code recognizes multiple will forms — last valid will prevails.",
    conflictRemedies:
      "People's courts resolve inheritance disputes. Mandatory inheritance shares for dependents. Community mediation common.",
    effectiveness:
      "Notarized will recommended. Advance directives gaining recognition in pilot cities. Inform family members clearly.",
    additionalNotes:
      "Euthanasia and assisted dying are not legal. Traditional family consultation remains central to end-of-life decisions.",
  }),

  SG: makeLegal("SG", "Singapore", {
    advanceDirectives:
      "Advance Medical Directive (AMD) Act allows refusal of extraordinary life-sustaining treatment for terminal illness. AMD must be signed by doctor and witness, filed with Ministry of Health. Lasting Power of Attorney (LPA) for personal welfare available.",
    bodyDisposition:
      "Cremation common (~70%). Burial limited to 15 years then exhumation. Body donation through Duke-NUS or NUS. Organ donation via HSA opt-in registry.",
    estateAndWill:
      "Wills must be in writing, signed, and witnessed by two people. Muslim citizens follow Syariah law for inheritance. Probate through Family Justice Courts.",
    notarization:
      "Not required for wills. AMD requires doctor certification. LPA must be registered with Office of Public Guardian.",
    conflictRemedies:
      "Family Justice Courts handle probate. Inheritance (Family Provision) Act allows claims. AMD cannot be overridden by family once valid.",
    effectiveness:
      "AMD is legally binding and cannot be revoked by family. Will + LPA + AMD together provide comprehensive coverage.",
    additionalNotes:
      "AMD only applies to terminal illness with no reasonable recovery — not for general end-of-life preferences.",
  }),

  IN: makeLegal("IN", "India", {
    advanceDirectives:
      "Supreme Court recognized living wills in Common Cause v. Union of India (2018). Guidelines require judicial magistrate oversight for withdrawal of life support. Implementation varies by state.",
    bodyDisposition:
      "Cremation, burial, and natural immersion practices vary by religion and region. Body donation through medical colleges. Organ donation via NOTTO registry.",
    estateAndWill:
      "Wills must be signed and attested by two witnesses. Registration with sub-registrar recommended. Muslim personal law, Hindu Succession Act, and Christian Succession Act apply by community.",
    notarization:
      "Registration of will with sub-registrar provides strong evidence. Notarization alone does not substitute for proper attestation.",
    conflictRemedies:
      "Civil courts and family courts resolve disputes. Personal law governs intestate succession. Median mediation through community elders common.",
    effectiveness:
      "Registered will + documented living will (following SC guidelines) + clear family communication recommended.",
    additionalNotes:
      "Passive euthanasia permitted under strict court guidelines. Active euthanasia remains illegal.",
  }),

  BR: makeLegal("BR", "Brazil", {
    advanceDirectives:
      "Advance directives recognized under CFM Resolution 1,995/2012 and Patient Rights Law (Lei 10,741). Written document with witness signatures recommended. Curatela (guardianship) for incapacity.",
    bodyDisposition:
      "Cremation legal and growing. Burial in cemeteries. Body donation through medical schools. Organ donation opt-out discussion ongoing; currently opt-in via REDS.",
    estateAndWill:
      "Public will (testamento público) before notary is most secure. Closed will (cerrado) and handwritten will also valid. Legítima (forced share) protects descendants and spouse.",
    notarization:
      "Notarial public will is standard. Handwritten wills need no notarization but are harder to prove.",
    conflictRemedies:
      "Probate through cartório de notas and judiciary. Legítima limits testamentary freedom. Family mediation encouraged.",
    effectiveness:
      "Public notarial will + advance directive with witness signatures + organ donation registration.",
    additionalNotes:
      "Constitutional debate on euthanasia ongoing. STF decriminalized assisted suicide in specific cases (2024 ruling, limited scope).",
  }),

  NL: makeLegal("NL", "Netherlands", {
    advanceDirectives:
      "Advance directives fully recognized. euthanasia and physician-assisted dying legal since 2002 under Termination of Life on Request and Assisted Suicide Act with strict criteria.",
    bodyDisposition:
      "Cremation and burial both common. Donorregister for organ donation (opt-in, changed from opt-out). Body donation to medical science available.",
    estateAndWill:
      "Notarial will before civil-law notary recommended. Handwritten will valid if entirely written and signed. Statutory shares for children and spouse.",
    notarization:
      "Notarial will stored centrally (Centraal Testamentenregister). Handwritten wills should be discoverable by family.",
    conflictRemedies:
      "District court handles will disputes. Regional euthanasia review committees assess compliance for assisted dying cases.",
    effectiveness:
      "Netherlands has among the world's clearest end-of-life legal frameworks. Notarial will + registered advance directive + euthanasia declaration if desired.",
    additionalNotes:
      "Euthanasia requires voluntary, well-considered request, unbearable suffering with no prospect of improvement, and independent physician confirmation.",
  }),

  CH: makeLegal("CH", "Switzerland", {
    advanceDirectives:
      "Patient decrees recognized under cantonal law. Vorsorgeauftrag (mandate) for incapacity. Swiss law permits assisted suicide through organizations (Exit, Dignitas) for non-residents under specific conditions.",
    bodyDisposition:
      "Cremation and burial regulated cantonally. Organ donation opt-in via Swisstransplant. Body donation to anatomical institutes.",
    estateAndWill:
      "Public will before cantonal official, holographic will, or oral will (emergency) recognized. Pflichtteil (forced heirship) applies.",
    notarization:
      "Public wills made before cantonal authority. Holographic wills need no notarization.",
    conflictRemedies:
      "Cantonal inheritance courts. Forced heirship limits testamentary freedom. Mediation through notaries.",
    effectiveness:
      "Cantonal variation significant — consult local notary. Assisted suicide organizations require capacity and repeated voluntary confirmation.",
    additionalNotes:
      "Assisted suicide legal; active euthanasia restricted to specific cantons and conditions.",
  }),

  KR: makeLegal("KR", "South Korea", {
    advanceDirectives:
      "Life-sustaining treatment decisions recognized under Act on Decisions on Life-Sustaining Treatment (2018). Advance directive form available. Family consultation required in practice.",
    bodyDisposition:
      "Cremation predominant. Burial in family graves. Body donation through medical schools. Organ donation opt-in via KODA.",
    estateAndWill:
      "Notarial will, holographic will, and witnessed will all recognized under Civil Act. Reserved portion for certain heirs.",
    notarization:
      "Notarial will at law office or notary provides highest certainty.",
    conflictRemedies:
      "Family courts handle inheritance. Reserved portion claims common. Life-sustaining treatment committee at hospitals for disputes.",
    effectiveness:
      "Advance directive form under 2018 Act + notarial will + family discussion.",
    additionalNotes:
      "Active euthanasia illegal. Life-sustaining treatment can be withdrawn per advance directive when conditions met.",
  }),

  AE: makeLegal("AE", "United Arab Emirates", {
    advanceDirectives:
      "Dubai Health Authority recognizes advance directives for healthcare decisions. Federal Personal Status Law governs inheritance for Muslims under Sharia. Non-Muslims may register wills with DIFC Wills Service Centre or Abu Dhabi Courts.",
    bodyDisposition:
      "Cremation generally not permitted for Muslims. Expatriate communities may repatriate remains. Burial within 24 hours customary for Muslims.",
    estateAndWill:
      "Muslim inheritance follows Sharia fixed shares. Non-Muslims can register common-law wills at DIFC or ADGM. UAE Civil Transactions Code applies to non-Muslims.",
    notarization:
      "DIFC/ADGM wills must be registered. Notarization through authorized centers for non-Muslim expatriates.",
    conflictRemedies:
      "Sharia courts for Muslims; common-law courts for registered non-Muslim wills. Inheritance law depends on nationality and religion.",
    effectiveness:
      "Non-Muslim expatriates should register will with DIFC Wills Service Centre. Muslim residents should understand Sharia inheritance rules.",
    additionalNotes:
      "Legal framework varies significantly between emirates. Professional legal advice essential for expatriates.",
  }),

  ZA: makeLegal("ZA", "South Africa", {
    advanceDirectives:
      "Living wills recognized through common law and National Health Act. Durable power of attorney for healthcare recommended.",
    bodyDisposition:
      "Cremation and burial both legal. Body donation through university medical schools. Organ donation via Organ Donor Foundation (opt-in).",
    estateAndWill:
      "Wills Act requires writing, signature at end, and two witnesses present simultaneously. Holographic wills not recognized.",
    notarization:
      "Not required but Master of High Court oversees estate administration. Safe custody with attorney recommended.",
    conflictRemedies:
      "Maintenance of Surviving Spouses Act allows claims. High Court handles will contests.",
    effectiveness:
      "Properly witnessed will + living will communicated to family and treating physicians.",
    additionalNotes:
      "Active euthanasia and assisted suicide illegal. Passive withdrawal permitted in limited circumstances with court guidance.",
  }),
};

export function getLegalGuidance(countryCode: string): LegalGuidance {
  if (LEGAL_DATA[countryCode]) {
    return LEGAL_DATA[countryCode];
  }
  const countryName = countryCode;
  return makeLegal(countryCode, countryName, {
    additionalNotes:
      "Detailed legal guidance for this jurisdiction is not yet in our database. The general principles below apply broadly, but you should consult a local attorney specializing in estate planning and healthcare law.",
  });
}

export function getLegalGuidanceForPair(
  citizenship: string,
  countryOfDeath: string
): { citizenship: LegalGuidance; countryOfDeath: LegalGuidance; crossBorder: string } {
  const cit = getLegalGuidance(citizenship);
  const death = getLegalGuidance(countryOfDeath);

  let crossBorder =
    "When citizenship and country of death differ, multiple legal systems may apply. Generally, body disposition follows local law where death occurs, while estate/inheritance may follow citizenship or domicile law.";

  if (citizenship !== countryOfDeath) {
    crossBorder =
      `You indicated citizenship in ${cit.countryName} but expect death in ${death.countryName}. ` +
      "Key considerations: (1) Your advance directive should ideally comply with both jurisdictions; (2) Body disposition is usually governed by local law at place of death; " +
      "(3) Estate and inheritance may be governed by your citizenship, domicile, or where assets are located; (4) Consider making separate documents for each jurisdiction; " +
      "(5) Inform family of which documents apply where; (6) Consult attorneys in both countries for complex estates.";
  }

  return { citizenship: cit, countryOfDeath: death, crossBorder };
}
