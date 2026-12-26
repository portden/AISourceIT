import { Check, ChevronDown, Search, Send } from 'lucide-react';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { COURSES, UI_COPY, t } from '../data/translations';
import { EnrollmentFormData, Language, StudyFormat } from '../types/i18n';
import { validateEnrollmentForm } from '../utils/courses';
import {
  PHONE_COUNTRIES,
  formatFullPhone,
  getCountryByCode,
} from '../utils/phoneCountries';
import { CountryFlag } from './CountryFlag';

interface EnrollmentSectionProps {
  lang: Language;
  selectedCourseId: string;
  onChangeCourseId: (courseId: string) => void;
}

const FORMATS: StudyFormat[] = ['group', 'corporate'];

interface SubmittedSnapshot extends EnrollmentFormData {
  fullPhone: string;
}

export function EnrollmentSection({
  lang,
  selectedCourseId,
  onChangeCourseId,
}: EnrollmentSectionProps) {
  const [form, setForm] = useState<EnrollmentFormData>({
    name: '',
    phoneCountryCode: 'UA',
    phone: '',
    email: '',
    courseId: selectedCourseId,
    format: 'group',
    comment: '',
  });

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<
    Partial<Record<keyof EnrollmentFormData, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<SubmittedSnapshot | null>(
    null
  );

  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const countryMenuRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setForm((prev) => ({ ...prev, courseId: selectedCourseId }));
  }, [selectedCourseId]);

  useEffect(() => {
    if (!countryDropdownOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        countryMenuRef.current &&
        !countryMenuRef.current.contains(event.target as Node)
      ) {
        setCountryDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCountryDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [countryDropdownOpen]);

  useEffect(() => {
    if (countryDropdownOpen) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    } else {
      setCountrySearch('');
    }
  }, [countryDropdownOpen]);

  const selectedCountry = getCountryByCode(form.phoneCountryCode);

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return PHONE_COUNTRIES;
    return PHONE_COUNTRIES.filter(
      (c) =>
        c.name.uk.toLowerCase().includes(q) ||
        c.name.ru.toLowerCase().includes(q) ||
        c.dialCode.includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [countrySearch]);

  const selectedCourseObj =
    COURSES.find((c) => c.id === (submittedData?.courseId ?? form.courseId)) ??
    COURSES[0];

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateEnrollmentForm(form, lang);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const fullPhone = formatFullPhone(form.phoneCountryCode, form.phone);
    const courseObj =
      COURSES.find((c) => c.id === form.courseId) ?? COURSES[0];

    try {
      const response = await fetch('/api/enroll.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phoneCountryCode: form.phoneCountryCode,
          phone: fullPhone,
          rawPhone: form.phone.trim(),
          courseId: form.courseId,
          courseTitle: t(courseObj.title, lang),
          format: form.format,
          comment: form.comment.trim(),
          lang,
          website: honeypot,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !payload?.ok) {
        setSubmitError(t(UI_COPY.enrollmentSection.form.submitError, lang));
        return;
      }

      setSubmittedData({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        fullPhone,
      });
    } catch {
      setSubmitError(t(UI_COPY.enrollmentSection.form.submitError, lang));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setSubmitError(null);
    setForm((prev) => ({
      ...prev,
      name: '',
      phone: '',
      email: '',
      comment: '',
    }));
    setErrors({});
  };

  return (
    <section
      id="enroll"
      className="bg-atmospheric below-fold-section relative scroll-mt-20 overflow-hidden border-t border-slate-100 py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-16 h-80 w-80 rounded-full bg-[#00AEEF]/16 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] bottom-10 h-80 w-80 rounded-full bg-[#F58220]/14 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-white/90 bg-gradient-to-br from-[#EAF6FF]/78 via-white/68 to-[#FFF3E8]/72 p-6 shadow-[inset_0_1px_0_#fff,0_22px_56px_-22px_rgba(0,95,155,0.16)] backdrop-blur-2xl sm:p-10 lg:p-12">
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <p className="text-sm font-bold text-[#0082C8]">
                {t(UI_COPY.enrollmentSection.eyebrow, lang)}
              </p>
              <h2
                className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t(UI_COPY.enrollmentSection.title, lang)}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {t(UI_COPY.enrollmentSection.subtitle, lang)}
              </p>

              <ul className="mt-8 space-y-4 text-sm font-semibold text-slate-700">
                {UI_COPY.enrollmentSection.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-orange-200/80 bg-white/85 text-[#E06A05] shadow-xs backdrop-blur-sm">
                      <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed">{t(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Luminous White Glass Form */}
            <div className="rounded-[26px] border border-white/95 bg-white/82 p-6 text-slate-900 shadow-[inset_0_1px_0_#fff,0_14px_38px_-14px_rgba(15,45,80,0.1)] backdrop-blur-xl sm:p-8 lg:col-span-7">
              {submittedData ? (
                <div
                  role="status"
                  className="py-4 text-left"
                  data-testid="enrollment-success"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-50 text-[#0082C8] ring-1 ring-sky-200/70">
                    <Check className="h-6 w-6 stroke-[2.5]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-extrabold text-slate-900">
                    {t(UI_COPY.enrollmentSection.form.successTitle, lang)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {t(UI_COPY.enrollmentSection.form.successText, lang)}
                  </p>

                  <dl className="well-recessed-light mt-6 space-y-2.5 rounded-[20px] p-5 text-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="font-medium text-slate-500">
                        {t(UI_COPY.enrollmentSection.form.summaryName, lang)}
                      </dt>
                      <dd className="font-bold text-slate-900">
                        {submittedData.name}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="font-medium text-slate-500">
                        {t(UI_COPY.enrollmentSection.form.summaryPhone, lang)}
                      </dt>
                      <dd className="font-bold tabular-nums text-slate-900">
                        {submittedData.fullPhone}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="font-medium text-slate-500">
                        {t(UI_COPY.enrollmentSection.form.summaryEmail, lang)}
                      </dt>
                      <dd className="font-bold text-slate-900">
                        {submittedData.email}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="font-medium text-slate-500">
                        {t(UI_COPY.enrollmentSection.form.summaryCourse, lang)}
                      </dt>
                      <dd className="font-bold text-[#0082C8]">
                        {t(selectedCourseObj.title, lang)}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="font-medium text-slate-500">
                        {t(UI_COPY.enrollmentSection.form.summaryFormat, lang)}
                      </dt>
                      <dd className="font-bold text-slate-900">
                        {t(
                          UI_COPY.enrollmentSection.form.formats[
                            submittedData.format
                          ],
                          lang
                        )}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-3d-white mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-2.5 text-sm font-bold text-slate-800 cursor-pointer"
                  >
                    {t(UI_COPY.enrollmentSection.form.anotherRequestBtn, lang)}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="enroll-website">Website</label>
                    <input
                      id="enroll-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enroll-name"
                        className="block text-sm font-bold text-slate-800"
                      >
                        {t(UI_COPY.enrollmentSection.form.nameLabel, lang)}{' '}
                        <span className="text-[#E06A05]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="enroll-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder={t(
                          UI_COPY.enrollmentSection.form.namePlaceholder,
                          lang
                        )}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'enroll-name-error' : undefined
                        }
                        className={`input-3d mt-1.5 w-full min-h-[48px] px-4 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none ${
                          errors.name ? 'border-[#F58220]' : ''
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="enroll-name-error"
                          className="mt-1.5 text-xs font-bold text-[#C95702]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enroll-email"
                        className="block text-sm font-bold text-slate-800"
                      >
                        {t(UI_COPY.enrollmentSection.form.emailLabel, lang)}{' '}
                        <span className="text-[#E06A05]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="enroll-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder={t(
                          UI_COPY.enrollmentSection.form.emailPlaceholder,
                          lang
                        )}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'enroll-email-error' : undefined
                        }
                        className={`input-3d mt-1.5 w-full min-h-[48px] px-4 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none ${
                          errors.email ? 'border-[#F58220]' : ''
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="enroll-email-error"
                          className="mt-1.5 text-xs font-bold text-[#C95702]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enroll-phone"
                      className="block text-sm font-bold text-slate-800"
                    >
                      {t(UI_COPY.enrollmentSection.form.phoneLabel, lang)}{' '}
                      <span className="text-[#E06A05]" aria-hidden="true">
                        *
                      </span>
                    </label>

                    <div ref={countryMenuRef} className="relative mt-1.5">
                      <div
                        className={`input-3d flex min-h-[48px] w-full items-stretch ${
                          errors.phone ? 'border-[#F58220]' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setCountryDropdownOpen((prev) => !prev)
                          }
                          aria-haspopup="listbox"
                          aria-expanded={countryDropdownOpen}
                          aria-label={`${t(
                            UI_COPY.enrollmentSection.form.phoneCountryLabel,
                            lang
                          )}: ${t(selectedCountry.name, lang)} (${selectedCountry.dialCode})`}
                          className="flex shrink-0 items-center gap-2 rounded-l-[13px] border-r border-slate-200/80 bg-white/55 px-3.5 text-sm font-bold text-slate-800 transition-colors hover:bg-sky-50/70 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEEF]"
                        >
                          <CountryFlag code={selectedCountry.code} />
                          <span className="tabular-nums">
                            {selectedCountry.dialCode}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-slate-500 transition-transform duration-150 ${
                              countryDropdownOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <input
                          id="enroll-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          required
                          autoComplete="tel-national"
                          value={form.phone}
                          onChange={(e) => {
                            setForm((prev) => ({
                              ...prev,
                              phone: e.target.value,
                            }));
                            if (errors.phone) {
                              setErrors((prev) => ({
                                ...prev,
                                phone: undefined,
                              }));
                            }
                          }}
                          placeholder={selectedCountry.placeholder}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? 'enroll-phone-error' : undefined
                          }
                          className="min-w-0 flex-1 rounded-r-[13px] bg-transparent px-4 py-2.5 text-sm tabular-nums text-slate-900 placeholder:text-slate-400 focus:outline-none"
                        />
                      </div>

                      {countryDropdownOpen && (
                        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-[20px] border border-sky-100 bg-white/95 shadow-[0_14px_38px_-10px_rgba(15,45,80,0.18)] backdrop-blur-xl">
                          <div className="border-b border-slate-100 p-2.5">
                            <div className="relative flex items-center">
                              <Search
                                className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
                                aria-hidden="true"
                              />
                              <input
                                ref={searchInputRef}
                                type="text"
                                value={countrySearch}
                                onChange={(e) => setCountrySearch(e.target.value)}
                                placeholder={t(
                                  UI_COPY.enrollmentSection.form
                                    .phoneSearchPlaceholder,
                                  lang
                                )}
                                className="w-full rounded-full border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0099DF] focus:bg-white focus:outline-none"
                              />
                            </div>
                          </div>

                          <ul
                            role="listbox"
                            aria-label={t(
                              UI_COPY.enrollmentSection.form.phoneCountryLabel,
                              lang
                            )}
                            className="max-h-56 overflow-y-auto py-1"
                          >
                            {filteredCountries.length === 0 ? (
                              <li className="px-4 py-3 text-center text-xs font-semibold text-slate-500">
                                {t(
                                  UI_COPY.enrollmentSection.form.phoneEmptySearch,
                                  lang
                                )}
                              </li>
                            ) : (
                              filteredCountries.map((country) => {
                                const isSelected =
                                  country.code === selectedCountry.code;
                                return (
                                  <li key={country.code}>
                                    <button
                                      type="button"
                                      role="option"
                                      aria-selected={isSelected}
                                      onClick={() => {
                                        setForm((prev) => ({
                                          ...prev,
                                          phoneCountryCode: country.code,
                                        }));
                                        setCountryDropdownOpen(false);
                                        if (errors.phone) {
                                          setErrors((prev) => ({
                                            ...prev,
                                            phone: undefined,
                                          }));
                                        }
                                      }}
                                      className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                                        isSelected
                                          ? 'bg-sky-50/90 font-bold text-[#0077C2]'
                                          : 'font-medium text-slate-700 hover:bg-slate-50'
                                      }`}
                                    >
                                      <span className="flex min-w-0 items-center gap-2.5">
                                        <CountryFlag code={country.code} />
                                        <span className="truncate">
                                          {t(country.name, lang)}
                                        </span>
                                      </span>
                                      <span className="flex shrink-0 items-center gap-2 tabular-nums text-xs font-bold text-slate-500">
                                        <span>{country.dialCode}</span>
                                        {isSelected && (
                                          <Check
                                            className="h-4 w-4 text-[#0082C8]"
                                            aria-hidden="true"
                                          />
                                        )}
                                      </span>
                                    </button>
                                  </li>
                                );
                              })
                            )}
                          </ul>
                        </div>
                      )}
                    </div>

                    {errors.phone && (
                      <p
                        id="enroll-phone-error"
                        className="mt-1.5 text-xs font-bold text-[#C95702]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enroll-course"
                      className="block text-sm font-bold text-slate-800"
                    >
                      {t(UI_COPY.enrollmentSection.form.courseLabel, lang)}
                    </label>
                    <select
                      id="enroll-course"
                      name="courseId"
                      value={form.courseId}
                      onChange={(e) => {
                        const nextId = e.target.value;
                        setForm((prev) => ({ ...prev, courseId: nextId }));
                        onChangeCourseId(nextId);
                      }}
                      className="input-3d mt-1.5 w-full min-h-[48px] px-4 py-2.5 text-sm font-semibold focus:outline-none"
                    >
                      {COURSES.map((course) => (
                        <option key={course.id} value={course.id}>
                          {t(course.title, lang)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-sm font-bold text-slate-800">
                      {t(UI_COPY.enrollmentSection.form.formatLabel, lang)}
                    </span>
                    <div
                      role="group"
                      aria-label={t(
                        UI_COPY.enrollmentSection.form.formatLabel,
                        lang
                      )}
                      className="mt-1.5 flex flex-wrap gap-2.5"
                    >
                      {FORMATS.map((fmt) => {
                        const active = form.format === fmt;
                        return (
                          <button
                            key={fmt}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, format: fmt }))
                            }
                            aria-pressed={active}
                            className={`inline-flex min-h-[46px] grow basis-[175px] items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-center text-xs font-bold leading-tight backdrop-blur-md transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF] sm:text-sm ${
                              active
                                ? 'border-[#9CD6F7] bg-[#E6F5FE]/90 text-[#0068A3] shadow-[inset_0_1px_0_#fff]'
                                : 'border-slate-200/80 bg-white/65 text-slate-700 hover:bg-white'
                            }`}
                          >
                            {active && (
                              <Check className="h-4 w-4 shrink-0 stroke-[2.5]" aria-hidden="true" />
                            )}
                            <span>
                              {t(UI_COPY.enrollmentSection.form.formats[fmt], lang)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enroll-comment"
                      className="block text-sm font-bold text-slate-800"
                    >
                      {t(UI_COPY.enrollmentSection.form.commentLabel, lang)}
                    </label>
                    <textarea
                      id="enroll-comment"
                      name="comment"
                      rows={2}
                      value={form.comment}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, comment: e.target.value }))
                      }
                      placeholder={t(
                        UI_COPY.enrollmentSection.form.commentPlaceholder,
                        lang
                      )}
                      className="input-3d mt-1.5 w-full px-4 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-orange-200 bg-orange-50/90 px-4 py-3 text-xs font-semibold leading-relaxed text-[#9A3412]"
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-3d-orange inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold text-white whitespace-nowrap cursor-pointer disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58220]"
                  >
                    <span>
                      {isSubmitting
                        ? t(UI_COPY.enrollmentSection.form.sendingBtn, lang)
                        : t(UI_COPY.enrollmentSection.form.submitBtn, lang)}
                    </span>
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
