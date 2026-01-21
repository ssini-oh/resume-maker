'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { TemplateA } from './templates/TemplateA';

interface ResumePreviewProps {
  showBackground?: boolean;
}

export function ResumePreview({ showBackground = true }: ResumePreviewProps) {
  const { templateType } = useResumeStore();

  return (
    <div
      className={`w-full ${
        showBackground
          ? 'bg-slate-100 p-8 h-full overflow-y-auto custom-scrollbar'
          : 'bg-transparent'
      } print-preview-container`}
    >
      <div
        className={`${showBackground ? 'max-w-[800px] my-4 scale-[0.85] lg:scale-100' : 'w-full'} mx-auto origin-top shadow-2xl print-content-wrapper`}
      >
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
