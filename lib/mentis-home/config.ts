/**
 * Mentis-at-home enquiry handoff. Framework-independent.
 *
 * No booking system exists. Every call to action therefore leads to an
 * "early access" enquiry: a WhatsApp message if an approved number is
 * configured, otherwise the on-page enquiry section (which says plainly that
 * the channel is not open yet). Nothing here ever renders a fake live link.
 */

/** Accepts only a plausible international number (11–15 digits, no leading 0), rejecting placeholders. */
export function normalizeWhatsappNumber(raw: string | undefined): string | null {
  if (!raw) return null;
  if (/[a-z]/i.test(raw)) return null;
  const digits = raw.replace(/[\s+()-]/g, "");
  if (!/^[1-9]\d{10,14}$/.test(digits)) return null;
  if (/^(\d)\1+$/.test(digits)) return null;
  if ("01234567890123456789".includes(digits.slice(-10))) return null;
  return digits;
}

export function getWhatsappNumber(): string | null {
  return normalizeWhatsappNumber(process.env.NEXT_PUBLIC_MENTIS_HOME_WHATSAPP);
}

export type EnquiryTopic = "area" | "kit" | "guided" | "academic" | "guide-job";

const MESSAGES: Record<EnquiryTopic, string> = {
  area: "Hi Mentis, I'd like to know when Mentis at home could come to my area. My area is ____.",
  kit: "Hi Mentis, I'm interested in Kit on Demand. My area is ____.",
  guided: "Hi Mentis, I'm interested in guided creative sessions at home. My area is ____ and my child's age is ____.",
  academic: "Hi Mentis, I'd like help with a school project or topic. The subject is ____ and my child's age is ____.",
  "guide-job": "Hi Mentis, I'm interested in becoming a Mentis guide. About me: ____.",
};

export function enquiryUrl(number: string | null, topic: EnquiryTopic): string | null {
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(MESSAGES[topic])}`;
}
