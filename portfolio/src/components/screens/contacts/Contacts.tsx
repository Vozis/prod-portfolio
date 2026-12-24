import { FaEnvelope } from '@react-icons/all-files/fa/FaEnvelope';
import { FaGithub } from '@react-icons/all-files/fa/FaGithub';
import { FaPhone } from '@react-icons/all-files/fa/FaPhone';
import { FaTelegramPlane } from '@react-icons/all-files/fa/FaTelegramPlane';
import { FaWhatsapp } from '@react-icons/all-files/fa/FaWhatsapp';
import { useRouter } from 'next/router';
import { FC, useState } from 'react';

import ArrowIcon from '@/components/ui/ArrowIcon';
import Meta from '@/utils/meta/Meta';

import styles from './Contacts.module.scss';

const EMAIL = 'sizov.ilya1996@gmail.com';

const Contacts: FC = () => {
  const en = useRouter().locale === 'en';
  const [copied, setCopied] = useState(false);

  const channels = [
    {
      name: 'Telegram',
      value: '@IlyaaSizov',
      note: en ? 'Fastest way to reach me' : 'Самый быстрый способ связи',
      href: 'https://tlgg.ru/IlyaaSizov',
      external: true,
      icon: <FaTelegramPlane aria-hidden="true" />,
    },
    {
      name: 'Email',
      value: EMAIL,
      note: en ? 'For briefs, documents and offers' : 'Для деталей, ТЗ и предложений',
      href: `mailto:${EMAIL}`,
      external: false,
      icon: <FaEnvelope aria-hidden="true" />,
    },
    {
      name: en ? 'Phone' : 'Телефон',
      value: '+7 (999) 464-37-19',
      note: en ? 'Calls and direct contact' : 'Звонки и прямая связь',
      href: 'tel:+79994643719',
      external: false,
      icon: <FaPhone aria-hidden="true" />,
    },
    {
      name: 'WhatsApp',
      value: '+7 (999) 464-37-19',
      note: en ? 'Messages and quick questions' : 'Сообщения и быстрые вопросы',
      href: 'https://wa.me/79994643719',
      external: true,
      icon: <FaWhatsapp aria-hidden="true" />,
    },
    {
      name: 'GitHub',
      value: 'github.com/Vozis',
      note: en ? 'Code and repositories' : 'Код и репозитории',
      href: 'https://github.com/Vozis',
      external: true,
      icon: <FaGithub aria-hidden="true" />,
    },
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
    }
  };

  return (
    <Meta
      title={en ? 'Contacts' : 'Контакты'}
      description={
        en
          ? 'Get in touch with Ilya Sizov: Telegram, Email, Phone, WhatsApp and GitHub.'
          : 'Контакты Ильи Сизова: Telegram, Email, телефон, WhatsApp и GitHub.'
      }
    >
      <div className={styles.page}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>{en ? 'Contacts' : 'Контакты'}</p>
          <h1>
            {en ? 'Open to new tasks' : 'Открыт к новым задачам'}
            <br />
            <span>{en ? 'and projects.' : 'и проектам.'}</span>
          </h1>
          <p className={styles.lead}>
            {en
              ? 'If you need to build a product end to end, strengthen a team, integrate AI or set up infrastructure - write in any convenient way.'
              : 'Если нужно разработать продукт с нуля, усилить команду, интегрировать AI или наладить инфраструктуру - напишите удобным способом.'}
          </p>
        </header>

        <section className={styles.grid} aria-label={en ? 'Contact channels' : 'Способы связи'}>
          <div className={styles.summary}>
            <div className={styles.status}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>{en ? 'Available for discussion' : 'На связи и открыт к диалогу'}</span>
            </div>

            <h2>{en ? 'Direct contact' : 'Прямая связь'}</h2>
            <p>
              {en
                ? 'Usually I reply fastest in Telegram. For detailed briefs or project materials, email works best.'
                : 'Быстрее всего отвечаю в Telegram. Для подробных вводных, документов и предложений удобно писать на почту.'}
            </p>

            <div className={styles.actions}>
              <a
                href="https://tlgg.ru/IlyaaSizov"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryAction}
              >
                <span>{en ? 'Message on Telegram' : 'Написать в Telegram'}</span>
                <span className={styles.actionIcon} aria-hidden="true">
                  <ArrowIcon />
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={styles.copyAction}
              >
                {copied
                  ? en
                    ? 'Email copied'
                    : 'Почта скопирована'
                  : en
                    ? 'Copy email'
                    : 'Скопировать email'}
              </button>
            </div>

            <div className={styles.topics}>
              <span>Full-stack</span>
              <span>Architecture &amp; DevOps</span>
              <span>AI Integrations</span>
            </div>
          </div>

          <ul className={styles.channelList}>
            {channels.map(channel => (
              <li key={channel.name}>
                <a
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  aria-label={`${channel.name}: ${channel.value}`}
                >
                  <span className={styles.channelIcon}>{channel.icon}</span>
                  <span className={styles.channelInfo}>
                    <span className={styles.channelMeta}>
                      <strong>{channel.name}</strong>
                      <span className={styles.channelNote}>{channel.note}</span>
                    </span>
                    <span className={styles.channelValue}>{channel.value}</span>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Meta>
  );
};

export default Contacts;
