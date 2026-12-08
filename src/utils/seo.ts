import { COURSES, FAQ_ITEMS, UI_COPY, t } from '../data/translations';
import { Language } from '../types/i18n';

const PRODUCTION_ORIGIN = 'https://ai.sourceit.com.ua';

export function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'uk';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang === 'ru') return 'ru';
  if (urlLang === 'uk' || urlLang === 'ua') return 'uk';
  return 'uk';
}

export function syncLanguageUrl(lang: Language): void {
  if (typeof window === 'undefined') return;
  try {
    const url = new URL(window.location.href);
    if (lang === 'ru') {
      url.searchParams.set('lang', 'ru');
    } else {
      url.searchParams.delete('lang');
    }
    const nextRelative = `${url.pathname}${url.search}${url.hash}`;
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextRelative) {
      window.history.replaceState(null, '', nextRelative);
    }
  } catch {
    // Ignore history API restrictions in sandboxed environments
  }
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function buildStructuredDataGraph(lang: Language, origin = PRODUCTION_ORIGIN) {
  const pageUrl = lang === 'ru' ? `${origin}/?lang=ru` : `${origin}/`;
  const orgId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;
  const webpageId = `${pageUrl}#webpage`;

  const courseEntries = COURSES.map((course, idx) => {
    const courseUrl = `${pageUrl}#course-${course.id}`;
    return {
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Course',
        '@id': courseUrl,
        name: t(course.title, lang),
        description: `${t(course.subtitle, lang)} ${t(course.outcome, lang)}`,
        url: courseUrl,
        courseCode: course.id.toUpperCase(),
        inLanguage: ['uk', 'ru'],
        availableLanguage: ['uk', 'ru'],
        educationalLevel: t(course.level, lang),
        teaches: course.tools.join(', '),
        provider: { '@id': orgId },
        offers: {
          '@type': 'Offer',
          category: 'Paid',
          priceCurrency: 'UAH',
          price: course.priceUah,
          availability: 'https://schema.org/InStock',
          url: courseUrl,
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Online',
          courseWorkload: course.workloadIso,
          startDate: course.cohortStartIso,
          endDate: course.cohortEndIso,
          inLanguage: lang === 'ru' ? 'ru-UA' : 'uk-UA',
          courseSchedule: {
            '@type': 'Schedule',
            repeatFrequency: 'P1W',
            repeatCount: idx === 0 ? 6 : idx === 1 ? 8 : idx === 2 ? 10 : 5,
            byDay: ['https://schema.org/Tuesday', 'https://schema.org/Thursday'],
            startTime: '19:00',
            endTime: '21:00',
            scheduleTimezone: 'Europe/Kyiv',
          },
          location: {
            '@type': 'VirtualLocation',
            url: courseUrl,
          },
          instructor: {
            '@type': 'Person',
            name: t(course.instructor.name, lang),
            jobTitle: t(course.instructor.role, lang),
            description: t(course.instructor.experience, lang),
            image: `${origin}${course.instructor.avatarFullSrc}`,
            worksFor: { '@id': orgId },
          },
        },
      },
    };
  });

  const faqEntries = FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: t(item.question, lang),
    acceptedAnswer: {
      '@type': 'Answer',
      text: t(item.answer, lang),
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': orgId,
        name: 'SOURCE iT',
        alternateName: ['SOURCE iT AI', 'Курси ШІ SOURCE iT', 'Курсы ИИ SOURCE iT'],
        description: t(UI_COPY.footer.tagline, lang),
        url: `${origin}/`,
        sameAs: ['https://sourceit.com.ua/'],
        logo: {
          '@type': 'ImageObject',
          url: `${origin}/favicon.png`,
          width: 48,
          height: 48,
        },
        image: `${origin}/og-image.jpg`,
        telephone: '+380665532222',
        email: 'info@sourceit.com.ua',
        foundingDate: '2013',
        knowsAbout: [
          'Artificial Intelligence',
          'Prompt Engineering',
          'ChatGPT',
          'Claude',
          'Gemini',
          'n8n Automation',
          'RAG Systems',
          'Cursor AI',
          'AI Agents',
          'Corporate AI Adoption',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+380665532222',
          email: 'info@sourceit.com.ua',
          contactType: 'admissions',
          availableLanguage: ['Ukrainian', 'Russian'],
          areaServed: ['UA', 'EU'],
        },
        areaServed: [
          { '@type': 'Country', name: 'Ukraine' },
          { '@type': 'Place', name: 'Europe' },
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'пров. Театральний, 4 (БЦ «Поема»)',
          addressLocality: 'Харків',
          addressRegion: 'Харківська область',
          addressCountry: 'UA',
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${origin}/`,
        name:
          lang === 'ru'
            ? 'SOURCE iT AI — Онлайн-курсы искусственного интеллекта ИИ(AI) в Украине'
            : 'SOURCE iT AI — Онлайн-курси штучного інтелекту ШІ(AI) в Україні',
        inLanguage: ['uk-UA', 'ru-UA'],
        publisher: { '@id': orgId },
      },
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: pageUrl,
        name: t(UI_COPY.metaTitle, lang),
        description: t(UI_COPY.metaDescription, lang),
        inLanguage: lang === 'ru' ? 'ru-UA' : 'uk-UA',
        isPartOf: { '@id': websiteId },
        about: { '@id': orgId },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${origin}/og-image.jpg`,
        },
        breadcrumb: { '@id': `${origin}/#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${origin}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'SOURCE iT',
            item: 'https://sourceit.com.ua/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: lang === 'ru' ? 'Онлайн-курсы ИИ(AI)' : 'Онлайн-курси ШІ(AI)',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${origin}/#courses`,
        name:
          lang === 'ru'
            ? 'Онлайн-курсы искусственного интеллекта SOURCE iT'
            : 'Онлайн-курси штучного інтелекту SOURCE iT',
        numberOfItems: COURSES.length,
        itemListElement: courseEntries,
      },
      {
        '@type': 'WebApplication',
        '@id': `${origin}/#calculator-app`,
        name: t(UI_COPY.calculatorSection.title, lang),
        url: `${pageUrl}#calculator`,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        inLanguage: lang === 'ru' ? 'ru-UA' : 'uk-UA',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'UAH',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${origin}/#faq-schema`,
        mainEntity: faqEntries,
      },
    ],
  };
}

export function syncSeoHead(lang: Language): void {
  if (typeof document === 'undefined') return;

  const title = t(UI_COPY.metaTitle, lang);
  const description = t(UI_COPY.metaDescription, lang);
  const canonicalUrl =
    lang === 'ru' ? `${PRODUCTION_ORIGIN}/?lang=ru` : `${PRODUCTION_ORIGIN}/`;

  document.documentElement.lang = lang;
  document.title = title;

  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[property="og:locale"]', lang === 'ru' ? 'ru_UA' : 'uk_UA');
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);

  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.href = canonicalUrl;
  }

  const ldScript = document.getElementById('structured-data-graph');
  if (ldScript) {
    ldScript.textContent = JSON.stringify(buildStructuredDataGraph(lang));
  }
}
