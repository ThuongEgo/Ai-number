import React from 'react';
import { cn } from '../../lib/utils';

interface NumberBallProps {
  key?: React.Key;
  number: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  isHot?: boolean;
  isCold?: boolean;
}

export function NumberBall({ number, className, size = 'md', isHot, isCold }: NumberBallProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full font-bold shadow-sm border-2',
        {
          'w-8 h-8 text-xs': size === 'sm',
          'w-10 h-10 text-sm': size === 'md',
          'w-14 h-14 text-xl': size === 'lg',
          'bg-orange-500 text-white border-orange-600': isHot,
          'bg-blue-600 text-white border-blue-700': isCold,
          'bg-red-600 text-white border-red-700': !isHot && !isCold,
        },
        className
      )}
    >
      {number.toString().padStart(2, '0')}
    </div>
  );
}
