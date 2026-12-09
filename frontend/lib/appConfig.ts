/**
 * App-level configuration sourced from public env vars (baked at build time by
 * Next). Keeps the escalation contact out of the component tree so it can be
 * set per deployment. An empty value hides that contact option.
 */
export const escalation = {
  whatsapp: process.env.NEXT_PUBLIC_ESCALATION_WHATSAPP || "",
  email: process.env.NEXT_PUBLIC_ESCALATION_EMAIL || "",
};
