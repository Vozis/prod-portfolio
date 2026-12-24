import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import { NextIntlClientProvider } from 'next-intl';
import ru from '@/messages/ru.json';
import en from '@/messages/en.json';

import MainProvider from '@/providers/MainProvider';

import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  const { locale = 'ru' } = useRouter();
  return (
    <NextIntlClientProvider locale={locale} messages={locale === 'en' ? en : ru} timeZone="UTC">
    <MainProvider>
      <Component {...pageProps} />
    </MainProvider>
    </NextIntlClientProvider>
  );
}
