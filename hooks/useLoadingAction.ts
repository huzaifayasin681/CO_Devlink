import { useLoading } from '@/contexts/LoadingContext';
import { useCallback } from 'react';

export function useLoadingAction() {
  const { startLoading, stopLoading } = useLoading();

  const withLoading = useCallback(
    async <T,>(action: () => Promise<T>): Promise<T> => {
      startLoading();
      try {
        const result = await action();
        return result;
      } finally {
        stopLoading();
      }
    },
    [startLoading, stopLoading]
  );

  return { withLoading };
}
