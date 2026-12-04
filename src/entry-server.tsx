import { renderToString } from 'react-dom/server';
import App from './App';
import type { Language } from './types/i18n';

export function render(lang: Language = 'uk'): string {
  return renderToString(<App initialLang={lang} />);
}
