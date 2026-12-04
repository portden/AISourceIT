import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { getInitialLanguage } from './utils/seo';

const rootEl = document.getElementById('root')!;
const initialLang = getInitialLanguage();
const hasPrerenderedDom =
  rootEl.firstElementChild !== null &&
  rootEl.innerHTML.trim() !== '<!--app-html-->';

if (hasPrerenderedDom && initialLang === 'uk') {
  hydrateRoot(rootEl, <App initialLang="uk" />);
} else {
  createRoot(rootEl).render(<App initialLang={initialLang} />);
}
