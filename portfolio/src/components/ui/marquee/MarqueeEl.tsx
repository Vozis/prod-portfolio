import Image from 'next/image';
import { FC } from 'react';
import Marquee from 'react-fast-marquee';

import { IMarquee } from '@/ui/marquee/marquee.data';

const MarqueeEl: FC<{ items: IMarquee[] }> = ({ items }) => {
  return (
    <div
      className="w-full overflow-hidden"
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
      }}
    >
      <Marquee
        autoFill
        loop={0}
        gradient={false}
        className="w-full flex items-center py-2"
      >
        {items.length > 0 &&
          items.map(item => (
            <Image
              key={item.url}
              src={item.url}
              alt={item.name}
              width={44}
              height={44}
              style={{
                margin: '0 28px',
              }}
            />
          ))}
      </Marquee>
    </div>
  );
};

export default MarqueeEl;
