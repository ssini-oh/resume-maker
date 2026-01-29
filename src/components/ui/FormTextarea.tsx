import React, { TextareaHTMLAttributes } from 'react';

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: React.ReactNode;
  required?: boolean;
  helperText?: string;
  icon?: React.ReactNode;
  rightAction?: React.ReactNode;
}

export default function FormTextarea({
  label,
  required,
  helperText,
  icon,
  rightAction,
  className = '',
  rows = 3,
  ...props
}: FormTextareaProps) {
  return (
    <div className='space-y-1.5 w-full'>
      {label && (
        <div className='flex items-center justify-between'>
          <label className='flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wide'>
            {icon && <span className='text-slate-400'>{icon}</span>}
            {label}
            {required && <span className='text-red-500 ml-1'>*</span>}
          </label>
          {rightAction}
        </div>
      )}
      <div className='relative w-full inline-block'>
        <textarea
          rows={rows}
          className={`w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white 
            focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all 
            placeholder:text-slate-300 resize-y leading-relaxed block ${className}`}
          {...props}
        />
      </div>
      {helperText && <p className='text-[11px] text-slate-400'>{helperText}</p>}
    </div>
  );
}
