const ALLOWED_CHARS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // Removed confusing 0, O, 1, I

export function generateTestCode(length = 6): string {
  const safeLength = Math.max(1, Math.floor(length));
  let result = '';
  for (let i = 0; i < safeLength; i++) {
    result += ALLOWED_CHARS.charAt(Math.floor(Math.random() * ALLOWED_CHARS.length));
  }
  return result;
}

export function sanitizeTestCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function isValidTestCode(code: string): boolean {
  const cleaned = sanitizeTestCode(code);
  return cleaned.length >= 4 && cleaned.length <= 12;
}
