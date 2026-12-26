export type MobileOperatorId = "orange" | "mtn" | "eu";

export const MOBILE_OPERATORS = [
  {
    id: "orange" as const,
    apiCode: "ORANGE",
    label: "Orange Money",
    logo: "/payments/orange-money.svg",
    accent: "#FF7900",
    placeholder: "690 12 34 56",
    treasuryNumber: "+237 690 00 00 00",
    ussdPrefix: "#150*1*1",
  },
  {
    id: "mtn" as const,
    apiCode: "MTN",
    label: "MTN MoMo",
    logo: "/payments/mtn-momo.svg",
    accent: "#FFCC00",
    placeholder: "670 12 34 56",
    treasuryNumber: "+237 670 00 00 00",
    ussdPrefix: "*126*1*1",
  },
  {
    id: "eu" as const,
    apiCode: "EU",
    label: "EU Mobile Money",
    logo: "/payments/eu-mobile-money.svg",
    accent: "#1B3A7A",
    placeholder: "655 12 34 56",
    treasuryNumber: "+237 655 00 00 00",
    ussdPrefix: "*150*50*1",
  },
] as const;

export function getMobileOperator(id: MobileOperatorId) {
  return MOBILE_OPERATORS.find((item) => item.id === id) ?? MOBILE_OPERATORS[0];
}

export function parseMobileOperator(value: string | null | undefined): MobileOperatorId {
  const normalized = (value || "").trim().toLowerCase();
  if (normalized === "mtn" || normalized === "momo") return "mtn";
  if (normalized === "eu" || normalized === "express union" || normalized === "express-union") return "eu";
  return "orange";
}
