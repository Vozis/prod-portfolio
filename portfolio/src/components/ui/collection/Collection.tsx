import { useTranslations } from 'next-intl';
import React, { FC, Suspense } from 'react';

import { useCollection } from '@/ui/collection/useCollection';
import SkeletonLoader from '@/ui/skeleton/SkeletonLoader';

import styles from './Collection.module.scss';

const DynamicCollectionItem = React.lazy(
  () => import('@/ui/collection/collection-item/CollectionItem'),
);

const Collection: FC = () => {
  const t = useTranslations('design');
  const {
    items,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isError,
    refetch,
    isFetchingNextPage,
  } = useCollection();

  return (
    <>
      <div className={styles.collection}>
        {isLoading ? (
          <>
            <SkeletonLoader className={styles.skeletonCard} />
            <SkeletonLoader className={styles.skeletonCard} />
            <SkeletonLoader className={styles.skeletonCard} />
          </>
        ) : (
          items?.pages.map((page, pageIndex) => (
            <React.Fragment key={pageIndex}>
              {page.data.items.map(item => (
                <Suspense
                  key={item.id}
                  fallback={<SkeletonLoader className={styles.skeletonCard} />}
                >
                  <DynamicCollectionItem item={item} />
                </Suspense>
              ))}
            </React.Fragment>
          ))
        )}
      </div>
      {isError && (
        <button type="button" className={styles.more} onClick={() => refetch()}>
          {t('retry')}
        </button>
      )}
      {hasNextPage && !isError && (
        <>
          <button
            onClick={() => fetchNextPage()}
            className={styles.more}
            disabled={isFetchingNextPage}
          >
            {isFetchingNextPage ? t('loading') : t('more')}
          </button>
        </>
      )}
    </>
  );
};

export default Collection;
