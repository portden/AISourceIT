import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSES } from '../data/translations';
import {
  buildEnrollmentEmails,
  calculateWeeklySavings,
  filterCourses,
  formatPriceUah,
  validateEnrollmentForm,
} from './courses';
import { formatFullPhone, isValidEmail, isValidPhone } from './phoneCountries';

test('filterCourses returns all courses for "all" and filters by category', () => {
  const all = filterCourses(COURSES, 'all');
  assert.equal(all.length, COURSES.length);

  const dev = filterCourses(COURSES, 'developers');
  assert.equal(dev.length, 1);
  assert.equal(dev[0].id, 'ai-engineering');

  const business = filterCourses(COURSES, 'business');
  assert.equal(business.length, 2);
  assert.ok(business.every((c) => c.category === 'business'));
});

test('calculateWeeklySavings computes monthly hours, annual workdays, and recommended course', () => {
  const basic = calculateWeeklySavings(10, 1, 'basic');
  assert.equal(basic.savedHoursPerWeek, 4);
  assert.equal(basic.savedHoursPerMonth, 17);
  assert.equal(basic.recommendedCourseId, 'prompt-creative');
  assert.ok(basic.paybackWeeks >= 1);

  const workflows = calculateWeeklySavings(10, 4, 'workflows');
  assert.equal(workflows.savedHoursPerWeek, 22);
  assert.equal(workflows.recommendedCourseId, 'ai-automation');

  const agents = calculateWeeklySavings(12, 2, 'agents');
  assert.equal(agents.savedHoursPerWeek, 18);
  assert.equal(agents.recommendedCourseId, 'ai-engineering');
});

test('formatPriceUah formats thousands with spaces cleanly', () => {
  assert.equal(formatPriceUah(14900), '14 900');
  assert.equal(formatPriceUah(950), '950');
});

test('phone & email validators normalize international numbers and validate both fields', () => {
  assert.equal(formatFullPhone('UA', '066 553 22 22'), '+380665532222');
  assert.equal(formatFullPhone('UA', '66 553 22 22'), '+380665532222');
  assert.equal(formatFullPhone('PL', '501 234 567'), '+48501234567');

  assert.equal(isValidPhone('UA', '066 553 22 22'), true);
  assert.equal(isValidPhone('UA', '12345'), false);
  assert.equal(isValidEmail('student@example.com'), true);
  assert.equal(isValidEmail('bad-email'), false);
  assert.equal(isValidEmail('bad@host\r\nBcc:evil@x.com'), false);
});

test('validateEnrollmentForm enforces mandatory phone and email with localized errors', () => {
  const emptyUk = validateEnrollmentForm(
    {
      name: '',
      phoneCountryCode: 'UA',
      phone: '12',
      email: 'bad',
      courseId: '',
      format: 'group',
      comment: '',
    },
    'uk'
  );
  assert.equal(emptyUk.valid, false);
  assert.ok(emptyUk.errors.name?.includes('2 символи'));
  assert.ok(emptyUk.errors.phone?.includes('номер телефону'));
  assert.ok(emptyUk.errors.email?.includes('Email'));
  assert.ok(emptyUk.errors.courseId);

  const missingEmailRu = validateEnrollmentForm(
    {
      name: 'Мария',
      phoneCountryCode: 'PL',
      phone: '501 234 567',
      email: '',
      courseId: 'ai-leadership',
      format: 'corporate',
      comment: '',
    },
    'ru'
  );
  assert.equal(missingEmailRu.valid, false);
  assert.equal(missingEmailRu.errors.phone, undefined);
  assert.ok(missingEmailRu.errors.email?.includes('Email'));

  const validUk = validateEnrollmentForm(
    {
      name: 'Іван',
      phoneCountryCode: 'UA',
      phone: '66 553 22 22',
      email: 'ivan@company.ua',
      courseId: 'prompt-creative',
      format: 'corporate',
      comment: 'Команда 6 людей',
    },
    'uk'
  );
  assert.equal(validUk.valid, true);
});

test('buildEnrollmentEmails formats exact admin and client email templates cleanly', () => {
  const ruEmails = buildEnrollmentEmails({
    name: 'Иван\r\nПетров',
    email: 'ivan@example.com',
    phoneCountryCode: 'UA',
    phone: '066 553 22 22',
    courseTitle: 'AI-автоматизация процессов: n8n и No-Code',
    comment: '   ',
    lang: 'ru',
  });

  assert.equal(
    ruEmails.adminBody,
    'Name: Иван Петров\nEmail: ivan@example.com\nPhone: +380665532222\nКурс: AI-автоматизация процессов: n8n и No-Code\n'
  );
  assert.equal(
    ruEmails.clientBody,
    'Добрый день, Иван Петров!\nВы оставили заявку на курс "AI-автоматизация процессов: n8n и No-Code"\nЕсли вы правильно ввели свой номер телефона, то свяжемся с вами очень скоро!\n'
  );

  const ukWithComment = buildEnrollmentEmails({
    name: 'Олена Коваль',
    email: 'olena@example.com',
    phoneCountryCode: 'UA',
    phone: '050 111 22 33',
    courseTitle: 'Prompt Engineering та AI-креатив',
    comment: 'Хочу корпоративний формат\nдля команди',
    lang: 'uk',
  });

  assert.equal(
    ukWithComment.adminBody,
    'Name: Олена Коваль\nEmail: olena@example.com\nPhone: +380501112233\nКурс: Prompt Engineering та AI-креатив\nКоментар: Хочу корпоративний формат для команди\n'
  );
});
