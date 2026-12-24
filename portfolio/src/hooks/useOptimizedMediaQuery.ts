import { useMediaQuery } from './useMediaQueries';

export const useOptimizedMediaQuery = (query: string): boolean => useMediaQuery(query);
