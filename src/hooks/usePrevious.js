import { useEffect, useRef } from 'react';

// Custom hook demonstrating useRef for previous values
export const usePrevious = (value) => {
  const ref = useRef();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
};
