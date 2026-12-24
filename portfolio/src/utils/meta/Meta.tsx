import Head from 'next/head';
import { useRouter } from 'next/router';
import { FC, PropsWithChildren } from 'react';
import { siteName, titleMerge } from '@/config/seo.comfig';
import { localizedUrl, siteUrl } from '@/config/site-url';
import { ISeo } from '@/utils/meta/meta.interface';
import { onlyText } from '@/utils/text/clearText';

const Meta: FC<PropsWithChildren<ISeo>> = ({ image, title, description, children }) => {
  const { asPath, locale = 'ru' } = useRouter();
  const path = asPath.split(/[?#]/)[0].replace(/\/$/, '') || '/';
  const currentUrl = localizedUrl(path, locale);
  const summary = description ? onlyText(description, 152) : '';
  const imagePath = typeof image === 'string' ? image : '/logo.webp';
  const imageUrl = new URL(imagePath, `${siteUrl}/`).href;
  return <>
    <Head>
      <title>{titleMerge(title)}</title>
      {summary ? <>
        <meta name="description" content={summary} />
        <link rel="canonical" href={currentUrl} />
        <link rel="alternate" hrefLang="ru" href={localizedUrl(path, 'ru')} />
        <link rel="alternate" hrefLang="en" href={localizedUrl(path, 'en')} />
        <link rel="alternate" hrefLang="x-default" href={localizedUrl(path, 'ru')} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={locale === 'en' ? 'en_US' : 'ru_RU'} />
        <meta property="og:title" content={titleMerge(title)} />
        <meta property="og:description" content={summary} />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:site_name" content={siteName} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={titleMerge(title)} />
        <meta name="twitter:description" content={summary} />
        <meta name="twitter:image" content={imageUrl} />
      </> : <meta name="robots" content="noindex, nofollow" />}
      {path === '/' && <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({ '@context':'https://schema.org', '@graph': [ { '@type':'WebSite', name:'Ilya Sizov - Portfolio', url:siteUrl }, { '@type':'Person', name:'Илья Сизов', alternateName:'Ilya Sizov', jobTitle:'Full-stack developer', url:siteUrl, sameAs:['https://github.com/Vozis'] } ] }).replace(/</g, '\\u003c')}} />}
    </Head>
    {children}
  </>;
};
export default Meta;
