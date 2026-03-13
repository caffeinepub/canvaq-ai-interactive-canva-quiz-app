import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Question } from '../backend';

export function useGetQuestions() {
  const { actor, isFetching } = useActor();

  return useQuery<Question[]>({
    queryKey: ['questions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuestions();
    },
    enabled: !!actor && !isFetching,
  });
}
