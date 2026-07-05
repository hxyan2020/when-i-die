export interface User {
  id: string;
  email: string;
  passwordHash: string;
  language: string;
  createdAt: string;
}

export interface SelectedOption {
  id: string;
  customText?: string;
}

export interface DeathWish {
  id: string;
  userId: string;
  citizenship: string;
  countryOfDeath: string;
  giveUpCircumstances: SelectedOption[];
  afterDeathTreatment: SelectedOption[];
  belongingsDestination: SelectedOption[];
  moneyDestination: SelectedOption[];
  legacyItems: SelectedOption[];
  published: boolean;
  publicProfile?: {
    name?: string;
    selfie?: string;
    countryOfResidence?: string;
    age?: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface DataStore {
  users: User[];
  wishes: DeathWish[];
}

export interface AuthSession {
  userId: string;
  email: string;
  token: string;
}

export interface LegalGuidance {
  countryCode: string;
  countryName: string;
  advanceDirectives: string;
  bodyDisposition: string;
  estateAndWill: string;
  notarization: string;
  conflictRemedies: string;
  effectiveness: string;
  additionalNotes: string;
}
