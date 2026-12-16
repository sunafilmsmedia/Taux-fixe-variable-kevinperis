import { computeRiskScore } from "./decision";
import { computeScoreInfo } from "./score";
import type { DebtType, IncomeType, PaymentShock } from "@/types/buyer";

export interface LivePreview {
  score: number | null;
  label: string;
  hasEnoughInfo: boolean;
}

interface PartialProfile {
  income?: IncomeType;
  paymentShock?: PaymentShock;
  debts?: DebtType[];
}

// L’aperçu dépend du type de revenu, de la réaction à une hausse et des dettes.
export function computeLivePreview(answers: PartialProfile): LivePreview {
  if (!answers.income || !answers.paymentShock) {
    return { score: null, label: "", hasEnoughInfo: false };
  }

  const raw = computeRiskScore({
    income: answers.income,
    paymentShock: answers.paymentShock,
    debts: answers.debts ?? [],
  });
  const info = computeScoreInfo(raw);
  return { score: info.score, label: info.label, hasEnoughInfo: true };
}
