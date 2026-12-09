import React from 'react';
import { useLang, useRoute } from '../lang';
import { ROUTES, hasLang, type Lang } from '../routes';

const NAMES: Record<Lang, { short: string; name: string }> = {
  en: { short: 'EN', name: 'English' },
  es: { short: 'ES', name: 'Español' },
};

/** Enlaces normales (sin JS): cada idioma lleva a la misma página en el otro idioma, o a su home si no existe. */
const LanguageSwitch = ({ className = '' }: { className?: string }) => {
  const lang = useLang();
  const route = useRoute();
  return (
    <nav aria-label="Language / Idioma" className={`inline-flex items-center gap-1 text-sm ${className}`}>
      {(['en', 'es'] as Lang[]).map((l, i) => {
        const target = hasLang(route, l) ? ROUTES[route][l]! : ROUTES.home[l];
        const current = l === lang;
        return (
          <React.Fragment key={l}>
            {i > 0 && <span aria-hidden="true" className="text-fg-faint">/</span>}
            <a
              href={target}
              hrefLang={l}
              lang={l}
              aria-current={current ? 'true' : undefined}
              title={NAMES[l].name}
              className={current ? 'font-semibold text-fg' : 'text-fg-muted transition-colors hover:text-fg'}
            >
              {NAMES[l].short}
            </a>
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default LanguageSwitch;
