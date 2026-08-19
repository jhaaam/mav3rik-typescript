export function generateUniqueValue(prefix: string): string {
  return `${prefix}${Date.now()}`;
}

export function generateEmail(prefix: string): string {
  return `${generateUniqueValue(prefix)}@getnada.com`;
}

export function generatePhoneNumber(): string {
  return `09${Date.now().toString().slice(-9)}`;
}