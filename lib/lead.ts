// Shared lead validation, used by the browser form and re-checked on the server.
import { CREDIT_SCORES, PROGRAMS, STATES } from "./data";

export type LeadFields = {
  name: string;
  email: string;
  phone: string;
  product: string;
  state: string;
  amount: string;
  credit: string;
};

export const LEAD_FIELD_ORDER: (keyof LeadFields)[] = ["name", "email", "phone", "product", "state", "amount", "credit"];

export const EMPTY_LEAD: LeadFields = { name: "", email: "", phone: "", product: "", state: "", amount: "", credit: "" };

const RULES: Record<keyof LeadFields, (v: string) => string> = {
  name: (v) =>
    v.trim().length < 2 ? "Enter your full name." : v.trim().split(/\s+/).length < 2 ? "Enter both first and last name." : "",
  email: (v) =>
    !v.trim() ? "Enter your email address." : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "Enter an email like name@example.com." : "",
  phone: (v) => (!/^[2-9]\d{9}$/.test(v.replace(/\D/g, "")) ? "Enter a 10-digit phone number." : ""),
  product: (v) => (!PROGRAMS.some((p) => p.id === v) ? "Choose a loan product." : ""),
  state: (v) => (!STATES.some((s) => s[0] === v) ? "Choose the state where the property is located." : ""),
  amount: (v) => (!Number(v.replace(/\D/g, "")) ? "Enter an estimated loan amount in dollars." : ""),
  credit: (v) => (!CREDIT_SCORES.includes(v) ? "Choose an estimated credit score." : ""),
};

export function validateLead(fields: LeadFields): Record<keyof LeadFields, string> {
  const out = {} as Record<keyof LeadFields, string>;
  LEAD_FIELD_ORDER.forEach((k) => (out[k] = RULES[k](String(fields[k] ?? ""))));
  return out;
}
