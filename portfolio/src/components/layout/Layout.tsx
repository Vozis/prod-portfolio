import React, { FC, PropsWithChildren } from 'react';

import Navigation from '@/layout/Navigation/Navigation';
import Footer from '@/layout/footer/Footer';

import styles from './Layout.module.scss';

const Layout: FC<PropsWithChildren<unknown>> = ({ children }) => {
  return (
    <div className={styles.layout}>
      <Navigation />
      <main
        className={
          'grid-in-main mx-auto pt-24 max-md:pt-16 animate-fade max-w-[1200px]'
        }
      >
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
