import { useEffect, useState } from 'react';

interface UseMediaQueryOptions {
  initialValue?: boolean;
}

export function useMediaQuery(
  query: string | string[],
  options: UseMediaQueryOptions = {}
): boolean {
  const { initialValue = false } = options;

  const getInitial = (): boolean => {
    if (typeof window === 'undefined') return initialValue;
    const queries = Array.isArray(query) ? query : [query];
    return queries.some((q) => window.matchMedia(q).matches);
  };

  const [matches, setMatches] = useState<boolean>(getInitial);

  useEffect(() => {
    const queries = Array.isArray(query) ? query : [query];
    const mediaQueryLists: MediaQueryList[] = queries.map((q) => window.matchMedia(q));

    const handler = () => {
      const anyMatch = mediaQueryLists.some((mq) => mq.matches);
      setMatches(anyMatch);
    };

    mediaQueryLists.forEach((mq) => {
      mq.addEventListener('change', handler);
    });

    return () => {
      mediaQueryLists.forEach((mq) => {
        mq.removeEventListener('change', handler);
      });
    };
  }, [query]);

  return matches;
}