// Single source of truth for contact channels so every CTA stays in sync.
export const WHATSAPP_NUMBER = '2349130436032';
export const EMAIL = 'hello@francisnaga.site';
// Second line, used for calls (WhatsApp uses the number above).
export const PHONE_NUMBER = '2349077478061';
export const PHONE_DISPLAY = '+234 907 747 8061';

/**
 * WhatsApp deep link with a prefilled opener, so a visitor lands in the chat
 * with context instead of a blank box (fewer abandoned conversations).
 */
export function whatsappLink(topic) {
  const text = topic
    ? `Hi Naga, I found you through your portfolio. I’m interested in ${topic}.`
    : 'Hi Naga, I found you through your portfolio and want to discuss a project.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** mailto link with a subject line that tells you which service the lead came from. */
export function emailLink(topic) {
  const subject = topic ? `Project enquiry: ${topic}` : 'Project enquiry';
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
}

/** WhatsApp deep link for Builditt enquiries (same number, company-specific opener). */
export function buildittLink() {
  const text = 'Hi Naga, I found Builditt through your portfolio and want to discuss a project.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const telLink = () => `tel:+${PHONE_NUMBER}`;
