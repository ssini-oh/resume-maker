import { useEffect, useState } from 'react';

interface PeriodInputProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  isCurrent?: boolean; // For "Present" toggle
  onCurrentChange?: (checked: boolean) => void;
}

export default function PeriodInput({
  value,
  onChange,
  label = '기간 (Period)',
  isCurrent,
  onCurrentChange,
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
    if (parts.length > 1 && parts[1] !== 'Present')
      setEnd(parts[1].replace('.', '-'));
  }, [value]);

  const updateValue = (newStart: string, newEnd: string, current: boolean) => {
    const formattedStart = newStart.replace('-', '.'); // YYYY-MM -> YYYY.MM
    let formattedEnd = newEnd.replace('-', '.');

    if (current) {
      formattedEnd = 'Present'; // This will be handled by Template rendering logic if needed, or just displayed
      // Ideally, the parent component handles "Present" via isCurrent prop, but we can emit a formatted string too.
      // However, usually "Present" is display logic. The period string might just be "2024.01 - " or "2024.01 - Present"
      // Let's stick to the convention: if isCurrent is true, the string ends with " - Present" OR handled by parent.
      // Actually, relying on the parent's `isCurrent` state is safer for the data model.
      formattedEnd = ''; // If current, we might not store end date in period string?
      // Wait, let's look at existing data: "2024.03 - 2024.06"
      // If current: "2023.01 - Present" (based on my previous plan)
    }

    if (!newStart && !newEnd) {
      onChange('');
      return;
    }

    if (current) {
      onChange(`${formattedStart} - Present`);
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
    <div className='space-y-1'>
      <label className='text-xs font-bold text-slate-500'>{label}</label>
      <div className='flex items-center gap-2'>
        <input
          type='month'
          className='w-1/2 p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all bg-white text-sm'
          value={start}
          onChange={handleStartChange}
        />
        <span className='text-slate-400'>~</span>
        <input
          type='month'
          className='w-1/2 p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all bg-white text-sm disabled:bg-slate-50 disabled:text-slate-400'
          value={isCurrent ? '' : end}
          onChange={handleEndChange}
          disabled={isCurrent}
        />
      </div>
      {onCurrentChange !== undefined && (
        <div className='flex justify-end mt-1'>
          <label className='flex items-center gap-2 cursor-pointer'>
            <input
              type='checkbox'
              className='w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500'
              checked={isCurrent}
              onChange={handleCurrentToggle}
            />
            <span className='text-xs text-slate-600 font-medium'>
              현재진행중 (Present)
            </span>
          </label>
        </div>
      )}
    </div>
  );
}
