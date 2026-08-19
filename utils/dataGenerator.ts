export function generateUniqueValue(prefix: string): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);

  return `${prefix}-${timestamp}-${random}`;
}

export function generateEmail(prefix: string): string {
  return `${generateUniqueValue(prefix)}@getnada.com`;
}

export function generatePhoneNumber(): string {
  return `9${Math.floor(100000000 + Math.random() * 900000000)}`;
}