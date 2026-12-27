/**
 * Formats an official source URL as a compact, descriptive anchor label
 * (e.g. "aima.gov.pt", "cdc.gov", "iqair.com") so both human readers and
 * search/AI answer engines can see attribution without clicking through.
 */
export function sourceDisplayLabel(url: string, fallback: string): string {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return fallback;
  }
}
