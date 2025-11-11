import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'cn', 'ja'],

  // Used when no locale matches
  defaultLocale: 'en',

  // Only show locale prefix for non-default locales
  localePrefix: 'as-needed'
}); 