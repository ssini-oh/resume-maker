import React, { InputHTMLAttributes } from 'react';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
  helperText?: string;
  icon?: React.ReactNode;
  rightAction?: React.ReactNode;
}

export default function FormInput({
  label,
  required,
  helperText,
  icon,
  rightAction,
  className = '',
  ...props
}: FormInputProps) {
  return (
    <div className='space-y-1.5 w-full'>
      {label && (
        <label className='block text-xs font-bold text-slate-500 uppercase tracking-wide'>
          {label}
          {required && <span className='text-red-500 ml-1'>*</span>}
        </label>
      )}
      <div className='relative flex items-center'>
        {icon && <div className='absolute left-3 text-slate-400'>{icon}</div>}
        <input
          className={`w-full ${icon ? 'pl-9' : 'p-2.5'} ${rightAction ? 'pr-10' : 'p-2.5'} p-2.5 text-sm border border-slate-200 rounded-lg bg-white 
            focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all 
            placeholder:text-slate-300 ${className}`}
          {...props}
        />
        {rightAction && <div className='absolute right-2'>{rightAction}</div>}
      </div>
      {helperText && <p className='text-[11px] text-slate-400'>{helperText}</p>}
    </div>
  );
}
