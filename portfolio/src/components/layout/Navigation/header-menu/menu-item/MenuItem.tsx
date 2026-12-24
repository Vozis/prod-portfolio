import cn from 'clsx';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC } from 'react';

import { IMenuItem } from '@/layout/Navigation/header-menu/menu-item/menu-item.interface';

import styles from '../../Navigation.module.scss';

const MenuItem: FC<{ item: IMenuItem; clickHandler: () => void }> = ({
  item: { title, link, icon },
  clickHandler,
}) => {
  const { asPath } = useRouter();
  return (
    <li>
      <Link
        href={link}
        aria-current={link === asPath ? 'page' : undefined}
        className={cn(styles.menuItem, {
          'border-current border-b':
            link === asPath || asPath.startsWith(link + '/'),
        })}
        onClick={clickHandler}
      >
        <span>{title}</span>
      </Link>
    </li>
  );
};

export default MenuItem;
