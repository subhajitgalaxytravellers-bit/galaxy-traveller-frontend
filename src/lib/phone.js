// Phone helpers. Numbers in site settings are stored as plain 10-digit Indian
// numbers (e.g. "7001698836"); links need the country code to work from abroad
// and on WhatsApp.

export function phoneDigits(raw, defaultCountry = '91') {
  const digits = String(raw || '').replace(/\D/g, '').replace(/^0+/, '');
  if (!digits) return '';
  return digits.length === 10 ? `${defaultCountry}${digits}` : digits;
}

export function telHref(raw) {
  const d = phoneDigits(raw);
  return d ? `tel:+${d}` : undefined;
}

export function whatsappHref(raw, message = '') {
  const d = phoneDigits(raw);
  if (!d) return undefined;
  return `https://wa.me/${d}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}
