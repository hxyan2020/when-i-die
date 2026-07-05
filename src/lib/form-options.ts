export interface FormOption {
  id: string;
  labelKey: string;
  tooltipKey: string;
}

export const GIVE_UP_OPTIONS: FormOption[] = [
  {
    id: "cant_talk",
    labelKey: "options.giveUp.cantTalk",
    tooltipKey: "tooltips.giveUp.cantTalk",
  },
  {
    id: "cant_bowel",
    labelKey: "options.giveUp.cantBowel",
    tooltipKey: "tooltips.giveUp.cantBowel",
  },
  {
    id: "cant_feed",
    labelKey: "options.giveUp.cantFeed",
    tooltipKey: "tooltips.giveUp.cantFeed",
  },
  {
    id: "persistent_vegetative",
    labelKey: "options.giveUp.persistentVegetative",
    tooltipKey: "tooltips.giveUp.persistentVegetative",
  },
  {
    id: "terminal_illness",
    labelKey: "options.giveUp.terminalIllness",
    tooltipKey: "tooltips.giveUp.terminalIllness",
  },
  {
    id: "severe_pain",
    labelKey: "options.giveUp.severePain",
    tooltipKey: "tooltips.giveUp.severePain",
  },
  {
    id: "other",
    labelKey: "options.other",
    tooltipKey: "tooltips.other",
  },
];

export const AFTER_DEATH_OPTIONS: FormOption[] = [
  {
    id: "cremation_urn",
    labelKey: "options.afterDeath.cremationUrn",
    tooltipKey: "tooltips.afterDeath.cremationUrn",
  },
  {
    id: "buried_tree",
    labelKey: "options.afterDeath.buriedTree",
    tooltipKey: "tooltips.afterDeath.buriedTree",
  },
  {
    id: "medical_donation",
    labelKey: "options.afterDeath.medicalDonation",
    tooltipKey: "tooltips.afterDeath.medicalDonation",
  },
  {
    id: "natural_burial",
    labelKey: "options.afterDeath.naturalBurial",
    tooltipKey: "tooltips.afterDeath.naturalBurial",
  },
  {
    id: "sea_burial",
    labelKey: "options.afterDeath.seaBurial",
    tooltipKey: "tooltips.afterDeath.seaBurial",
  },
  {
    id: "other",
    labelKey: "options.other",
    tooltipKey: "tooltips.other",
  },
];

export const BELONGINGS_OPTIONS: FormOption[] = [
  {
    id: "children",
    labelKey: "options.belongings.children",
    tooltipKey: "tooltips.belongings.children",
  },
  {
    id: "church",
    labelKey: "options.belongings.church",
    tooltipKey: "tooltips.belongings.church",
  },
  {
    id: "charity",
    labelKey: "options.belongings.charity",
    tooltipKey: "tooltips.belongings.charity",
  },
  {
    id: "friends",
    labelKey: "options.belongings.friends",
    tooltipKey: "tooltips.belongings.friends",
  },
  {
    id: "other",
    labelKey: "options.other",
    tooltipKey: "tooltips.other",
  },
];

export const MONEY_OPTIONS: FormOption[] = [
  {
    id: "children",
    labelKey: "options.money.children",
    tooltipKey: "tooltips.money.children",
  },
  {
    id: "spouse",
    labelKey: "options.money.spouse",
    tooltipKey: "tooltips.money.spouse",
  },
  {
    id: "charity",
    labelKey: "options.money.charity",
    tooltipKey: "tooltips.money.charity",
  },
  {
    id: "trust",
    labelKey: "options.money.trust",
    tooltipKey: "tooltips.money.trust",
  },
  {
    id: "other",
    labelKey: "options.money.other",
    tooltipKey: "tooltips.money.other",
  },
];

export const LEGACY_OPTIONS: FormOption[] = [
  {
    id: "notes",
    labelKey: "options.legacy.notes",
    tooltipKey: "tooltips.legacy.notes",
  },
  {
    id: "unfinished_wishes",
    labelKey: "options.legacy.unfinishedWishes",
    tooltipKey: "tooltips.legacy.unfinishedWishes",
  },
  {
    id: "letters",
    labelKey: "options.legacy.letters",
    tooltipKey: "tooltips.legacy.letters",
  },
  {
    id: "photos",
    labelKey: "options.legacy.photos",
    tooltipKey: "tooltips.legacy.photos",
  },
  {
    id: "other",
    labelKey: "options.other",
    tooltipKey: "tooltips.other",
  },
];
