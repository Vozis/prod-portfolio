import { useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';

import { IProjectItems } from '@/shared/types/projects.interface';

import { ProjectService } from '@/services/project.service';

export const useCards = () => {
  const { data: projects, isLoading } = useQuery<
    AxiosResponse<IProjectItems>,
    Error
  >({
    queryKey: ['get-project-data-items'],
    queryFn: () => ProjectService.getAll(),
  });

  return {
    projects,
    isLoading,
  };
};
