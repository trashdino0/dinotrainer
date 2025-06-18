
import React from 'react';
import { useTheme } from '../pages/Index';

interface AnimatedCursorProps {
  position: number;
  isActive: boolean;
}

const AnimatedCursor: React.FC<AnimatedCursorProps> = ({ position, isActive }) => {
  const { theme } = useTheme();

  const getCursorColor = () => {
    switch (theme) {
      case 'navy':
        return 'border-blue-400';
      case 'danger':
        return 'border-orange-400';
      default:
        return 'border-emerald-400';
    }
  };

  if (!isActive) return null;

  return (
    <span 
      className={`inline-block w-0.5 h-6 ${getCursorColor()} animate-pulse`}
      style={{
        animation: 'blink 1s infinite',
        marginLeft: '2px'
      }}
    />
  );
};

export default AnimatedCursor;
