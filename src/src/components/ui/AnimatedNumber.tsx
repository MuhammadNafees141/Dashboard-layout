import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
interface AnimatedNumberProps {
  value: number;
  format?: 'currency' | 'number' | 'percentage';
  className?: string;
}
export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  format = 'number',
  className
}) => {
  const [isMounted, setIsMounted] = useState(false);
  const spring = useSpring(0, {
    mass: 1,
    stiffness: 50,
    damping: 15
  });
  useEffect(() => {
    setIsMounted(true);
    spring.set(value);
  }, [value, spring]);
  const display = useTransform(spring, (current) => {
    if (!isMounted) return formatValue(0, format);
    return formatValue(current, format);
  });
  return <motion.span className={className}>{display}</motion.span>;
};
function formatValue(
val: number,
format: 'currency' | 'number' | 'percentage')
: string {
  if (format === 'currency') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  }
  if (format === 'percentage') {
    return `${val.toFixed(2)}%`;
  }
  return new Intl.NumberFormat('en-US').format(Math.round(val));
}