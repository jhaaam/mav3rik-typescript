export function generateUniqueValue(prefix: string): string {
  return `${prefix}${Date.now()}`;
}

export function generateEmail(prefix: string): string {
  return `${generateUniqueValue(prefix)}@getnada.com`;
}