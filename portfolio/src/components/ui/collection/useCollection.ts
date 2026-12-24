import { useInfiniteQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';

import { IDesignItems } from '@/shared/types/design-item.types';

import { DesignService } from '@/services/design.service';

export const useCollection = () => {
  const {
    data: items,
    fetchNextPage,
    fetchPreviousPage,
    isLoading,
    hasNextPage,
    isError,
    refetch,
    isFetchingNextPage,
  } = useInfiniteQuery<AxiosResponse<IDesignItems>, Error>({
    queryKey: ['get-design-items'],
    queryFn: ({ pageParam = 1 }) => DesignService.getAll(String(pageParam)),
    getNextPageParam: lastPage => lastPage.data.nextPage ?? undefined,
    initialPageParam: 1,
  });

  return {
    items,
    isLoading,
    fetchNextPage,
    fetchPreviousPage,
    hasNextPage,
    isError,
    refetch,
    isFetchingNextPage,
  };
};
