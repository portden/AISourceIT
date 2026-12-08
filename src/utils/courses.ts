import type {
  AutomationLevel,
  Course,
  CourseCategory,
  EnrollmentFormData,
  Language,
} from '../types/i18n.ts';
import { UI_COPY } from '../data/translations.ts';
import {
  formatFullPhone,
  isValidEmail,
  isValidPhone,
} from './phoneCountries.ts';

export function filterCourses(
  courses: Course[],
  category: CourseCategory
): Course[] {
  if (category === 'all') {
    return courses;
  }
  return courses.filter((course) => course.category === category);
}

const AUTOMATION_EFFICIENCY: Record<AutomationLevel, number> = {
  basic: 0.35,
  workflows: 0.55,
  agents: 0.75,
};

export interface SavingsCalculation {
  savedHoursPerWeek: number;
  savedHoursPerMonth: number;
  savedWorkdaysPerYear: number;
  paybackWeeks: number;
  recommendedCourseId: string;
}

export function calculateWeeklySavings(
  hoursPerWeek: number,
  teamSize: number,
  level: AutomationLevel
): SavingsCalculation {
  const clampedHours = Math.max(1, Math.min(60, hoursPerWeek));
  const clampedTeam = Math.max(1, Math.min(100, teamSize));
  const efficiency = AUTOMATION_EFFICIENCY[level];

  const savedHoursPerWeek = Math.round(clampedHours * clampedTeam * efficiency);
  const savedHoursPerMonth = Math.round(savedHoursPerWeek * 4.3);
  const savedWorkdaysPerYear = Math.round((savedHoursPerWeek * 50) / 8);

  // Typical blended specialist hourly value in Ukraine/EU (~450 UAH/h) vs avg course investment (14900 UAH)
  const hourlyValueUah = 450;
  const courseInvestmentUah =
    level === 'basic' ? 11800 : level === 'workflows' ? 14900 : 18500;
  const weeklyValueUah = Math.max(1, savedHoursPerWeek * hourlyValueUah);
  const paybackWeeks = Math.max(
    1,
    Math.ceil(courseInvestmentUah / weeklyValueUah)
  );

  const recommendedCourseId =
    level === 'basic'
      ? 'prompt-creative'
      : level === 'workflows'
      ? 'ai-automation'
      : 'ai-engineering';

  return {
    savedHoursPerWeek,
    savedHoursPerMonth,
    savedWorkdaysPerYear,
    paybackWeeks,
    recommendedCourseId,
  };
}

export function formatPriceUah(price: number): string {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function isValidContact(raw: string): boolean {
  const value = raw.trim();
  if (value.length < 4) return false;

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const isTelegram = /^@[a-zA-Z0-9_]{4,32}$/.test(value);
  const digits = value.replace(/[^\d]/g, '');
  const isPhone = digits.length >= 9 && digits.length <= 15 && /^[+\d\s()-]+$/.test(value);

  return isEmail || isTelegram || isPhone;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnrollmentFormData, string>>;
}

export function validateEnrollmentForm(
  data: EnrollmentFormData,
  lang: Language
): ValidationResult {
  const errors: Partial<Record<keyof EnrollmentFormData, string>> = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = UI_COPY.enrollmentSection.validation.nameRequired[lang];
  }

  if (!data.phone || !isValidPhone(data.phoneCountryCode, data.phone)) {
    errors.phone = UI_COPY.enrollmentSection.validation.phoneRequired[lang];
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.email = UI_COPY.enrollmentSection.validation.emailRequired[lang];
  }

  if (!data.courseId || data.courseId.trim().length === 0) {
    errors.courseId = UI_COPY.enrollmentSection.validation.courseRequired[lang];
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface EnrollmentEmailPair {
  adminSubject: string;
  adminBody: string;
  clientSubject: string;
  clientBody: string;
  formattedPhone: string;
}

function stripLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function buildEnrollmentEmails(params: {
  name: string;
  email: string;
  phoneCountryCode?: string;
  phone: string;
  courseTitle: string;
  comment?: string;
  lang: Language;
}): EnrollmentEmailPair {
  const cleanName = stripLineBreaks(params.name);
  const cleanEmail = stripLineBreaks(params.email);
  const formattedPhone = params.phoneCountryCode
    ? formatFullPhone(params.phoneCountryCode, params.phone)
    : stripLineBreaks(params.phone);
  const cleanCourse = stripLineBreaks(params.courseTitle);
  const cleanComment = params.comment ? stripLineBreaks(params.comment) : '';

  const adminSubject =
    params.lang === 'ru'
      ? `Заявка на курс "${cleanCourse}" — ${cleanName}`
      : `Заявка на курс «${cleanCourse}» — ${cleanName}`;

  const commentLine = cleanComment ? `Коментар: ${cleanComment}\n` : '';
  const adminBody = `Name: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${formattedPhone}\nКурс: ${cleanCourse}\n${commentLine}`;

  const clientSubject =
    params.lang === 'ru'
      ? `Вы оставили заявку на курс "${cleanCourse}" — SOURCE iT`
      : `Ви залишили заявку на курс «${cleanCourse}» — SOURCE iT`;

  const clientBody =
    params.lang === 'ru'
      ? `Добрый день, ${cleanName}!\nВы оставили заявку на курс "${cleanCourse}"\nЕсли вы правильно ввели свой номер телефона, то свяжемся с вами очень скоро!\n`
      : `Добрий день, ${cleanName}!\nВи залишили заявку на курс «${cleanCourse}»\nЯкщо ви правильно ввели свій номер телефону, то зв'яжемося з вами дуже скоро!\n`;

  return {
    adminSubject,
    adminBody,
    clientSubject,
    clientBody,
    formattedPhone,
  };
}
