export function normalizePhone(raw) {
  return String(raw || '').replace(/[^\d]/g, '');
}

export function buildWhatsAppUrl(phoneRaw, message) {
  const digits = normalizePhone(phoneRaw);
  const base = digits ? `https://wa.me/${digits}` : 'https://wa.me/';
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getShareUrl() {
  if (typeof window === 'undefined') return '';
  return window.location.origin + window.location.pathname;
}

export async function copyTextSafely(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below for iframe permissions
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
