/** WhatsApp business line (China) */
export const WHATSAPP_NUMBER = "8617826813944";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_QUOTE_URL = whatsappUrl(
  "Hi SunnyAxis Global, I'd like a quote.",
);

export type InquiryPayload = {
  name: string;
  email: string;
  inquiryType: string;
  details: string;
};

export function whatsappInquiryUrl({
  name,
  email,
  inquiryType,
  details,
}: InquiryPayload) {
  const lines = [
    "Hi SunnyAxis Global — new inquiry from the website:",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Inquiry: ${inquiryType}`,
  ];

  if (details.trim()) {
    lines.push(`Details: ${details.trim()}`);
  }

  return whatsappUrl(lines.join("\n"));
}
