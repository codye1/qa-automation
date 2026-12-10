export function parseMoneyToCents(text: string | null): number {
  const match = text?.match(/\$([\d,]+)\.(\d{2})/);
  if (!match) {
    throw new Error(`Could not parse a dollar amount from: ${String(text)}`);
  }

  return Number(match[1].replace(/,/g, '')) * 100 + Number(match[2]);
}
