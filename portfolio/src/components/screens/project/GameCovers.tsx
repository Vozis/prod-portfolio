import Image from 'next/image';

import styles from './GameCovers.module.scss';

export default function GameCovers() {
  return (
    <>
      {['first', 'second'].map(game => (
        <span key={game} className={styles[game]} aria-hidden="true">
          <Image
            src="/images/projects/igaming/igaming-screen-03.webp"
            alt=""
            width={1200}
            height={793}
            sizes="(max-width: 600px) 750px, 1080px"
          />
        </span>
      ))}
    </>
  );
}
