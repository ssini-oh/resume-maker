import { useEffect, useState } from 'react';

interface PeriodInputProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  isCurrent?: boolean; // For "Present" toggle
  onCurrentChange?: (checked: boolean) => void;
  currentText?: string;
  checkboxLabel?: string;
}

export default function PeriodInput({
  value,
  onChange,
  label = '기간 (Period)',
  isCurrent,
  onCurrentChange,
  currentText = 'Present',
  checkboxLabel = '현재 진행중',
}: PeriodInputProps) {
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');

  // value parse logic: "YYYY.MM - YYYY.MM"
  useEffect(() => {
    if (!value) {
      setStart('');
      setEnd('');
      return;
    }
    const parts = value.split(' - ');
    if (parts.length > 0) setStart(parts[0].replace('.', '-')); // YYYY.MM -> YYYY-MM for input
    if (parts.length > 1 && parts[1] !== currentText)
      setEnd(parts[1].replace('.', '-'));
  }, [value, currentText]);

  const updateValue = (newStart: string, newEnd: string, current: boolean) => {
    const formattedStart = newStart.replace('-', '.'); // YYYY-MM -> YYYY.MM
    let formattedEnd = newEnd.replace('-', '.');

    if (current) {
      formattedEnd = currentText;
    }

    if (!newStart && !newEnd) {
      onChange('');
      return;
    }

    if (current) {
      onChange(`${formattedStart} - ${currentText}`);
    } else {
      onChange(`${formattedStart} - ${formattedEnd}`);
    }
  };

  const handleStartChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setStart(val);
    updateValue(val, end, isCurrent || false);
  };

  const handleEndChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEnd(val);
    updateValue(start, val, isCurrent || false);
  };

  const handleCurrentToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    if (onCurrentChange) {
      onCurrentChange(checked);
    }
    // Also update the string value immediately
    updateValue(start, end, checked);
  };

  return (
    <div className='space-y-1.5 w-full'>
      <label className='block text-xs font-bold text-slate-500 uppercase tracking-wide'>
        {label}
      </label>
      <div className='flex items-center gap-2'>
        <input
          type='month'
          className='w-1/2 p-2.5 text-sm border border-slate-200 rounded-lg bg-white 
          focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all'
          value={start}
          onChange={handleStartChange}
        />
        <span className='text-slate-400'>~</span>
        <input
          type='month'
          className='w-1/2 p-2.5 text-sm border border-slate-200 rounded-lg bg-white 
          focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all 
          disabled:bg-slate-50 disabled:text-slate-400'
          value={isCurrent ? '' : end}
          onChange={handleEndChange}
          disabled={isCurrent}
        />
      </div>
      {onCurrentChange !== undefined && (
        <div className='flex justify-end mt-1'>
          <label className='flex items-center gap-2 cursor-pointer group'>
            <input
              type='checkbox'
              className='w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500'
              checked={isCurrent}
              onChange={handleCurrentToggle}
            />
            <span className='text-xs text-slate-600 font-medium group-hover:text-blue-600 transition-colors'>
              {checkboxLabel}
            </span>
          </label>
        </div>
      )}
    </div>
  );
}
