export interface CountryItem {
  code: string;
  name: string;
  flag: string;
}

export const COUNTRIES: CountryItem[] = [
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪' },
  { code: 'TR', name: 'Turkey', flag: '🇹🇷' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷' },
  { code: 'CN', name: 'China', flag: '🇨🇳' },
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'EG', name: 'Egypt', flag: '🇪🇬' },
  { code: 'ID', name: 'Indonesia', flag: '🇮🇩' },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾' },
  { code: 'RU', name: 'Russia', flag: '🇷🇺' },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦' },
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬' },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷' },
  { code: 'CO', name: 'Colombia', flag: '🇨🇴' },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭' },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳' },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱' },
  { code: 'SE', name: 'Sweden', flag: '🇸🇪' },
];

export function normalizeCountryCode(val?: string | null): string | null {
  if (!val || typeof val !== 'string') return null;
  const clean = val.trim();
  if (!clean) return null;

  // If already a 2-letter alpha code
  if (clean.length === 2 && /^[a-zA-Z]{2}$/.test(clean)) {
    return clean.toUpperCase();
  }

  // Check by country name
  const found = COUNTRIES.find(c => c.name.toLowerCase() === clean.toLowerCase());
  if (found) return found.code;

  return null;
}

export function getCountryFlag(codeOrName?: string | null): string | null {
  if (!codeOrName || typeof codeOrName !== 'string') return null;
  const code = normalizeCountryCode(codeOrName);
  if (!code) return null;

  // Direct lookup from COUNTRIES
  const match = COUNTRIES.find(c => c.code === code);
  if (match) return match.flag;

  // Generate ISO 3166-1 regional indicator symbols for any valid 2-letter code
  try {
    return String.fromCodePoint(...code.split('').map(c => 127397 + c.charCodeAt(0)));
  } catch {
    return null;
  }
}

export function getCountryByCode(codeOrName?: string | null): CountryItem | null {
  if (!codeOrName) return null;
  const code = normalizeCountryCode(codeOrName);
  if (!code) return null;

  const found = COUNTRIES.find(c => c.code === code);
  if (found) return found;

  const flag = getCountryFlag(code);
  if (flag) {
    return { code, name: code, flag };
  }
  return null;
}
