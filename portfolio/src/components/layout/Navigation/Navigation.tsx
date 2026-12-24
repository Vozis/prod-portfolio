import { FaGoogle } from '@react-icons/all-files/fa/FaGoogle';
import { FaTelegram } from '@react-icons/all-files/fa/FaTelegram';
import { FaWhatsapp } from '@react-icons/all-files/fa/FaWhatsapp';
import cn from 'clsx';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import React, { FC, useEffect, useRef, useState } from 'react';

import Menu from '@/layout/Navigation/header-menu/Menu';
import { headerMenu } from '@/layout/Navigation/header-menu/menu.data';

import BurgerMenu from '@/ui/burger-menu/BurgerMenu';

import { useMediaQuery } from '@/hooks/useMediaQueries';

import styles from './Navigation.module.scss';
import Preferences from './Preferences';

const Navigation: FC = () => {
  const t = useTranslations('nav');
  const localizedMenu = {
    ...headerMenu,
    items: headerMenu.items.map(item => ({
      ...item,
      title:
        item.link === '/design'
          ? t('design')
          : item.link === '/projects'
            ? t('projects')
            : item.link === '/about'
              ? t('about')
              : item.link === '/contacts'
                ? t('contacts')
                : item.title,
    })),
  };
  const isMobile = useMediaQuery('(max-width:900px)');
  const navRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    if (!isMobile || !isMenuOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', onEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen, isMobile]);

  return (
    <header className={cn(styles.navigation, 'grid-in-header')}>
      {isMobile && (
        <Link
          href="/"
          className={styles.mobileLogo}
          onClick={() => setIsMenuOpen(false)}
        >
          IlyaSizov
        </Link>
      )}
      {isMobile && (
        <BurgerMenu
          aria-label={t('menu')}
          className={styles.mobileMenuButton}
          isOpen={isMenuOpen}
          onClick={toggleMenu}
        />
      )}
      <nav>
        {isMobile && (
          <div
            onClick={() => setIsMenuOpen(false)}
            className={cn(styles.cover, {
              [styles.coverShow]: isMenuOpen,
            })}
          />
        )}
        <div
          className={cn(styles.menuContainer, {
            [styles.menuOpen]: isMenuOpen,
          })}
          ref={navRef}
        >
          {!isMobile && (
            <Link href={'/'} className={styles.logo}>
              IlyaSizov
            </Link>
          )}
          <Menu
            clickHandler={() => setIsMenuOpen(false)}
            menu={localizedMenu}
          />
          <Preferences />
          {isMobile && (
            <div className={styles.socials}>
              <a
                aria-label="Email"
                href={'mailto:sizov.ilya1996@gmail.com'}
                target={'_blank'}
              >
                <FaGoogle />
              </a>
              <a
                aria-label="WhatsApp"
                href={'https://wa.me/79994643719'}
                target={'_blank'}
              >
                <FaWhatsapp />
              </a>
              <a
                aria-label="Telegram"
                href={'https://t.me/IlyaaSizov'}
                target={'_blank'}
              >
                <FaTelegram />
              </a>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navigation;
