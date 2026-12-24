import { FaDesktop } from '@react-icons/all-files/fa/FaDesktop';
import { FaMoon } from '@react-icons/all-files/fa/FaMoon';
import { FaSun } from '@react-icons/all-files/fa/FaSun';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/router';
import { useSyncExternalStore } from 'react';

import styles from './Navigation.module.scss';

export default function Preferences() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const t = useTranslations('settings');
  const changeLanguage = (locale: string) => {
    if (locale === router.locale) return;
    void router.push(
      { pathname: router.pathname, query: router.query },
      router.asPath,
      { locale },
    );
  };
  return (
    <div className={styles.preferences}>
      <div
        className={styles.languageSwitch}
        role="group"
        aria-label={t('language')}
      >
        {['ru', 'en'].map(locale => (
          <button
            key={locale}
            type="button"
            aria-pressed={router.locale === locale}
            onClick={() => changeLanguage(locale)}
          >
            {locale.toUpperCase()}
          </button>
        ))}
      </div>
      <div className={styles.themeSwitch} role="group" aria-label={t('theme')}>
        {(
          [
            { value: 'light', Icon: FaSun },
            { value: 'dark', Icon: FaMoon },
            { value: 'system', Icon: FaDesktop },
          ] as const
        ).map(({ value, Icon }) => (
          <button
            key={value}
            type="button"
            title={t(value)}
            aria-label={t(value)}
            aria-pressed={mounted && theme === value}
            onClick={() => setTheme(value)}
          >
            <Icon aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
