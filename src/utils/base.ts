import { DEFAULT_LOCALE } from '../i18n';

/**
 * Prefixes a root-relative public path with the Astro base (e.g. "/_dev/").
 * Files in `public/` are copied as they are, so unlike imported assets and
 * CSS urls they do not pick the base up on their own.
 */
export function withBase(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

/**
 * Removes both the Astro base and the locale prefix. Both have to go: the
 * base is dev/deploy-only and `getRelativeLocaleUrl` re-adds it, while the
 * locale is exactly what the caller wants to replace.
 */
export function stripBaseAndLocale(pathname: string, locale: string): string {
  const basePath = import.meta.env.BASE_URL;
  const withoutBase = pathname.startsWith(basePath)
    ? pathname.slice(basePath.length - 1) || '/'
    : pathname;
  return locale === DEFAULT_LOCALE
    ? withoutBase
    : withoutBase.replace(`/${locale}`, '') || '/';
}
