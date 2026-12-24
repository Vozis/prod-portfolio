import { FaGoogle } from '@react-icons/all-files/fa/FaGoogle';
import { FaLongArrowAltRight } from '@react-icons/all-files/fa/FaLongArrowAltRight';
import { FaTelegram } from '@react-icons/all-files/fa/FaTelegram';
import { FaWhatsapp } from '@react-icons/all-files/fa/FaWhatsapp';
import { useRouter } from 'next/router';
import React, { FC } from 'react';

import styles from './Footer.module.scss';

const Footer: FC = () => {
  const en = useRouter().locale === 'en';
  return (
    <footer className={'py-3 grid-in-footer'}>
      <div className={styles.content}>
        <p
          className={
            'flex items-center gap-3 text-lg transition-all duration-150 ease-in-out hover:translate-x-4'
          }
        >
          {en ? 'Get in touch' : 'До встречи'}
          <FaLongArrowAltRight className={'mt-0.5'} />
        </p>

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
      </div>
    </footer>
  );
};

export default Footer;
