import type { LocalizedText } from '../types/i18n.ts';

export interface PhoneCountry {
  code: string;
  dialCode: string;
  name: LocalizedText;
  placeholder: string;
  minDigits: number;
  maxDigits: number;
  stripLeadingZero?: boolean;
}

export const PHONE_COUNTRIES: PhoneCountry[] = [
  {
    code: 'UA',
    dialCode: '+380',
    name: { uk: 'Україна', ru: 'Украина' },
    placeholder: '66 553 22 22',
    minDigits: 9,
    maxDigits: 10,
    stripLeadingZero: true,
  },
  {
    code: 'PL',
    dialCode: '+48',
    name: { uk: 'Польща', ru: 'Польша' },
    placeholder: '501 234 567',
    minDigits: 9,
    maxDigits: 9,
  },
  {
    code: 'DE',
    dialCode: '+49',
    name: { uk: 'Німеччина', ru: 'Германия' },
    placeholder: '151 2345 6789',
    minDigits: 7,
    maxDigits: 12,
    stripLeadingZero: true,
  },
  {
    code: 'CZ',
    dialCode: '+420',
    name: { uk: 'Чехія', ru: 'Чехия' },
    placeholder: '601 234 567',
    minDigits: 9,
    maxDigits: 9,
  },
  {
    code: 'GB',
    dialCode: '+44',
    name: { uk: 'Велика Британія', ru: 'Великобритания' },
    placeholder: '7700 900123',
    minDigits: 9,
    maxDigits: 11,
    stripLeadingZero: true,
  },
  {
    code: 'US',
    dialCode: '+1',
    name: { uk: 'США / Канада', ru: 'США / Канада' },
    placeholder: '202 555 0143',
    minDigits: 10,
    maxDigits: 10,
  },
  {
    code: 'ES',
    dialCode: '+34',
    name: { uk: 'Іспанія', ru: 'Испания' },
    placeholder: '612 345 678',
    minDigits: 9,
    maxDigits: 9,
  },
  {
    code: 'IT',
    dialCode: '+39',
    name: { uk: 'Італія', ru: 'Италия' },
    placeholder: '312 345 6789',
    minDigits: 8,
    maxDigits: 11,
  },
  {
    code: 'FR',
    dialCode: '+33',
    name: { uk: 'Франція', ru: 'Франция' },
    placeholder: '6 12 34 56 78',
    minDigits: 9,
    maxDigits: 10,
    stripLeadingZero: true,
  },
  {
    code: 'NL',
    dialCode: '+31',
    name: { uk: 'Нідерланди', ru: 'Нидерланды' },
    placeholder: '6 12345678',
    minDigits: 9,
    maxDigits: 10,
    stripLeadingZero: true,
  },
  {
    code: 'AT',
    dialCode: '+43',
    name: { uk: 'Австрія', ru: 'Австрия' },
    placeholder: '664 1234567',
    minDigits: 7,
    maxDigits: 12,
    stripLeadingZero: true,
  },
  {
    code: 'CH',
    dialCode: '+41',
    name: { uk: 'Швейцарія', ru: 'Швейцария' },
    placeholder: '78 123 45 67',
    minDigits: 9,
    maxDigits: 10,
    stripLeadingZero: true,
  },
  {
    code: 'LT',
    dialCode: '+370',
    name: { uk: 'Литва', ru: 'Литва' },
    placeholder: '612 34567',
    minDigits: 8,
    maxDigits: 9,
    stripLeadingZero: true,
  },
  {
    code: 'LV',
    dialCode: '+371',
    name: { uk: 'Латвія', ru: 'Латвия' },
    placeholder: '21 234 567',
    minDigits: 8,
    maxDigits: 8,
  },
  {
    code: 'EE',
    dialCode: '+372',
    name: { uk: 'Естонія', ru: 'Эстония' },
    placeholder: '512 3456',
    minDigits: 7,
    maxDigits: 8,
  },
  {
    code: 'RO',
    dialCode: '+40',
    name: { uk: 'Румунія', ru: 'Румыния' },
    placeholder: '712 345 678',
    minDigits: 9,
    maxDigits: 10,
    stripLeadingZero: true,
  },
  {
    code: 'MD',
    dialCode: '+373',
    name: { uk: 'Молдова', ru: 'Молдова' },
    placeholder: '69 123 456',
    minDigits: 8,
    maxDigits: 9,
    stripLeadingZero: true,
  },
  {
    code: 'PT',
    dialCode: '+351',
    name: { uk: 'Португалія', ru: 'Португалия' },
    placeholder: '912 345 678',
    minDigits: 9,
    maxDigits: 9,
  },
  {
    code: 'TR',
    dialCode: '+90',
    name: { uk: 'Туреччина', ru: 'Турция' },
    placeholder: '532 123 45 67',
    minDigits: 10,
    maxDigits: 11,
    stripLeadingZero: true,
  },
  {
    code: 'IL',
    dialCode: '+972',
    name: { uk: 'Ізраїль', ru: 'Израиль' },
    placeholder: '50 123 4567',
    minDigits: 8,
    maxDigits: 10,
    stripLeadingZero: true,
  },
];

export function getCountryByCode(code: string): PhoneCountry {
  return (
    PHONE_COUNTRIES.find((c) => c.code === code) ?? PHONE_COUNTRIES[0]
  );
}

export function normalizeLocalPhoneDigits(
  countryCode: string,
  rawPhone: string
): string {
  const country = getCountryByCode(countryCode);
  const dialDigits = country.dialCode.replace(/\D/g, '');
  const trimmed = rawPhone.trim();
  let digits = trimmed.replace(/\D/g, '');

  // If user pasted full international number with country dial code, strip duplicate prefix
  if (
    trimmed.startsWith('+') &&
    digits.startsWith(dialDigits) &&
    digits.length > dialDigits.length + 5
  ) {
    digits = digits.slice(dialDigits.length);
  } else if (
    country.code === 'UA' &&
    digits.startsWith('380') &&
    digits.length === 12
  ) {
    digits = digits.slice(3);
  }

  if (country.stripLeadingZero && digits.startsWith('0') && digits.length >= country.minDigits) {
    digits = digits.slice(1);
  }

  return digits;
}

export function formatFullPhone(countryCode: string, rawPhone: string): string {
  const country = getCountryByCode(countryCode);
  const localDigits = normalizeLocalPhoneDigits(countryCode, rawPhone);
  return `${country.dialCode}${localDigits}`;
}

export function isValidPhone(countryCode: string, rawPhone: string): boolean {
  const trimmed = rawPhone.trim();
  if (!trimmed || !/^[+\d\s().-]+$/.test(trimmed)) {
    return false;
  }
  const country = getCountryByCode(countryCode);
  const rawDigits = trimmed.replace(/\D/g, '');
  const normalized = normalizeLocalPhoneDigits(countryCode, trimmed);
  return (
    normalized.length >= country.minDigits - (country.stripLeadingZero ? 0 : 0) &&
    rawDigits.length >= Math.min(country.minDigits, 7) &&
    normalized.length <= country.maxDigits
  );
}

export function isValidEmail(rawEmail: string): boolean {
  const value = rawEmail.trim();
  if (value.length < 5 || value.length > 254) {
    return false;
  }
  if (/[\r\n]/.test(value)) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}
