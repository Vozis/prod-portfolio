export const siteUrl = (process.env.NEXT_PUBLIC_APP_URL || 'https://prod-portfolio.vercel.app').replace(/\/+$/, '');
export const localizedUrl = (path: string, locale: string) => `${siteUrl}${locale === 'en' ? '/en' : ''}${path === '/' ? '/' : path}`;
