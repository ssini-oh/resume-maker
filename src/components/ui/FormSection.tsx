import { ChevronDown, X } from 'lucide-react';
import React from 'react';

interface FormSectionProps {
  title: string;
  icon?: React.ReactNode;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  className?: string;
  dragHandle?: React.ReactNode;
  onRemove?: () => void;
}

export default function FormSection({
  title,
  icon,
  isExpanded,
  onToggle,
  children,
  className = '',
  dragHandle,
  onRemove,
}: FormSectionProps) {
  return (
    <section
      className={`bg-white rounded-xl shadow-sm border border-slate-200 transition-all duration-200 ${
        isExpanded
          ? 'ring-2 ring-blue-50/50 border-blue-100'
          : 'hover:border-slate-300'
      } ${className}`}
    >
      <div className='flex items-center'>
        {dragHandle && (
          <div className='pl-4 text-slate-400 hover:text-slate-600 cursor-grab active:cursor-grabbing'>
            {dragHandle}
          </div>
        )}
        <div
          className='flex-1 flex justify-between items-center p-6 cursor-pointer group select-none'
          onClick={onToggle}
        >
          <h2 className='text-lg font-bold text-slate-800 flex items-center gap-3 transition-colors group-hover:text-blue-600'>
            {icon && (
              <span className='text-slate-500 group-hover:text-blue-500 transition-colors'>
                {icon}
              </span>
            )}
            {title}
          </h2>
          <ChevronDown
            className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
              isExpanded
                ? 'rotate-180 text-blue-500'
                : 'group-hover:text-slate-600'
            }`}
          />
        </div>
        {onRemove && (
          <button
            onClick={(e) => {
              e.stopPropagation(); // 섹션 토글 방지
              if (
                confirm(
                  '이 섹션을 비활성화하시겠습니까? 입력된 데이터는 유지됩니다.',
                )
              ) {
                onRemove();
              }
            }}
            className='p-2 mr-4 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all active:scale-95'
            title='섹션 비활성화'
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isExpanded
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className='overflow-hidden'>
          <div className='p-6 pt-0 border-t border-transparent'>
            {/* Divider only visible when expanded, maybe add explicit border if needed, 
                 but standard spacing usually looks cleaner without hard lines */}
            <div className='pt-2'>{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
