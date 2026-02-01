'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { TemplateA } from './templates/TemplateA';
import { TemplateB } from './templates/TemplateB';

interface ResumePreviewProps {
  showBackground?: boolean;
  contentId?: string;
  disableScale?: boolean;
}

export function ResumePreview({
  showBackground = true,
  contentId = 'resume-content',
  disableScale = false,
}: ResumePreviewProps) {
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
        className={`${showBackground && !disableScale ? 'max-w-[800px] my-4 scale-[0.85] lg:scale-100' : 'w-full'} mx-auto origin-top shadow-2xl print-content-wrapper`}
      >
        {templateType === 'A' ? (
          <TemplateA id={contentId} />
        ) : (
          <TemplateB id={contentId} />
        )}
      </div>
    </div>
  );
}
