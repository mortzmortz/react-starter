import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import { useRouter, type ErrorComponentProps } from '@tanstack/react-router';
import { useEffect } from 'react';
import { Button } from '~/components/button';

export function DefaultError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  const queryErrorResetBoundary = useQueryErrorResetBoundary();

  useEffect(() => {
    queryErrorResetBoundary.reset();
  }, [queryErrorResetBoundary]);

  const message = error instanceof Error ? error.message : String(error);

  return (
    <div className="p-2">
      <h1 className="text-lg font-medium">Something went wrong</h1>
      <p className="mt-2">{message}</p>
      <Button
        className="mt-4"
        onClick={() => {
          queryErrorResetBoundary.reset();
          reset();
          void router.invalidate();
        }}
      >
        Retry
      </Button>
    </div>
  );
}
