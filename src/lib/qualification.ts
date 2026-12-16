// Valeurs communes au questionnaire, à la validation serveur et au CRM.
export const HOUSEHOLD_INCOMES = [
  "moins_50000", "50000_74999", "75000_99999", "100000_149999", "150000_plus",
] as const;

export const DOWN_PAYMENT_AMOUNTS = [
  "moins_15000", "15000_29999", "30000_59999", "60000_99999", "100000_plus",
] as const;

export type HouseholdIncome = typeof HOUSEHOLD_INCOMES[number];
export type DownPaymentAmount = typeof DOWN_PAYMENT_AMOUNTS[number];

export const HOUSEHOLD_INCOME_LABELS: Record<HouseholdIncome, string> = {
  moins_50000: "Moins de 50 000 $",
  "50000_74999": "50 000 $ à 74 999 $",
  "75000_99999": "75 000 $ à 99 999 $",
  "100000_149999": "100 000 $ à 149 999 $",
  "150000_plus": "150 000 $ et plus",
};

export const DOWN_PAYMENT_AMOUNT_LABELS: Record<DownPaymentAmount, string> = {
  moins_15000: "Moins de 15 000 $",
  "15000_29999": "15 000 $ à 29 999 $",
  "30000_59999": "30 000 $ à 59 999 $",
  "60000_99999": "60 000 $ à 99 999 $",
  "100000_plus": "100 000 $ et plus",
};

// Les données de qualification ne sont pas nécessaires au calcul du profil.
export interface Qualification {
  alreadyHasBroker: false;
  householdIncome: HouseholdIncome;
  downPaymentAmount: DownPaymentAmount;
}
