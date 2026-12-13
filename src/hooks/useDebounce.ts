import { useEffect, useRef, useState } from 'react';

// Gives back `input` only after it has stayed unchanged for `waitMs`.
// Every new value restarts the countdown.
export function useDebounce<T>(input: T, waitMs: number = 500): T {
  const [output, setOutput] = useState<T>(input);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    timer.current = window.setTimeout(() => setOutput(input), waitMs);

    // Runs before the next effect (and on unmount): stop the old countdown.
    return () => window.clearTimeout(timer.current);
  }, [input, waitMs]);

  return output;
}
