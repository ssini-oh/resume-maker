'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { TemplateA } from './templates/TemplateA';

export function ResumePreview() {
  const { templateType } = useResumeStore();

  return (
    <div className='h-full w-full bg-slate-100 p-8 overflow-y-auto print-preview-container'>
      <div className='max-w-[800px] mx-auto origin-top scale-[0.85] lg:scale-100 shadow-2xl print-content-wrapper'>
        {templateType === 'A' ? (
          <TemplateA />
        ) : (
          <div className='p-20 bg-white rounded-2xl text-center'>
            Type B 준비 중...
          </div>
        )}
      </div>
    </div>
  );
}
