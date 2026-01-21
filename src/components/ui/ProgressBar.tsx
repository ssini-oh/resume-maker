'use client';

import React from 'react';

interface ProgressBarProps {
  progress: number;
  label?: string;
  helperText?: string;
  compact?: boolean;
}

const ProgressBar = ({
  progress,
  label,
  helperText,
  compact,
}: ProgressBarProps) => {
  if (compact) {
    return (
      <div className='flex items-center gap-3 w-full'>
        <div className='flex-1 h-1.5 bg-[var(--bg-subtle)] rounded-full overflow-hidden'>
          <div
            className='h-full bg-[var(--brand-default)] transition-all duration-500 ease-out'
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className='text-xs font-bold text-[var(--brand-default)] min-w-[32px] text-right'>
          {progress}%
        </span>
      </div>
    );
  }

  return (
    <div className='w-full space-y-2'>
      <div className='flex justify-between items-center'>
        {label && (
          <span className='text-sm font-semibold text-[var(--text-primary)]'>
            {label}
          </span>
        )}
        <span className='text-sm font-bold text-[var(--brand-default)]'>
          {progress}%
        </span>
      </div>
      <div className='h-2 w-full bg-[var(--bg-subtle)] rounded-full overflow-hidden'>
        <div
          className='h-full bg-[var(--brand-default)] transition-all duration-500 ease-out'
          style={{ width: `${progress}%` }}
        />
      </div>
      {helperText && (
        <p className='text-xs text-[var(--text-tertiary)]'>{helperText}</p>
      )}
    </div>
  );
};

export default ProgressBar;
