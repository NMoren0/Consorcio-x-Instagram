
import { useState, useEffect, useRef } from 'react';

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const useAnimatedNumber = (value: number, duration: number = 700) => {
  const [displayValue, setDisplayValue] = useState(value);
  const frameRef = useRef<number>();
  const startTimeRef = useRef<number>();
  const startValueRef = useRef<number>(value);

  useEffect(() => {
    startValueRef.current = displayValue;
    startTimeRef.current = performance.now();

    const animate = (currentTime: number) => {
      const elapsedTime = currentTime - (startTimeRef.current ?? 0);
      
      if (elapsedTime >= duration) {
        setDisplayValue(value);
        return;
      }
      
      const progress = easeOutCubic(elapsedTime / duration);
      const currentVal = startValueRef.current + (value - startValueRef.current) * progress;
      setDisplayValue(currentVal);

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if(frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [value, duration]);

  return displayValue;
};

export default useAnimatedNumber;
