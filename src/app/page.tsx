'use client';

import { ResumeForm } from '@/components/ResumeForm';
import { ResumePreview } from '@/components/ResumePreview';
import { useResumeStore } from '@/store/useResumeStore';
import { Download, LayoutPanelLeft } from 'lucide-react';

export default function Home() {
  const { templateType, setTemplateType } = useResumeStore();

  return (
    <main className='flex h-screen overflow-hidden'>
      {/* Navigation / Header */}
      <div className='absolute top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-white/80 backdrop-blur-md px-6 py-2 rounded-full shadow-lg border border-slate-200 no-print'>
        <div className='flex items-center gap-2 mr-4 border-r pr-4'>
          <LayoutPanelLeft className='text-blue-600' size={20} />
          <span className='font-bold text-slate-800'>이력서 메이커</span>
        </div>

        <div className='flex items-center gap-2'>
          <span className='text-sm font-medium text-slate-500'>템플릿:</span>
          <select
            value={templateType}
            onChange={(e) => setTemplateType(e.target.value as 'A' | 'B')}
            className='bg-transparent text-sm font-bold text-slate-800 focus:outline-none cursor-pointer'
          >
            <option value='A'>Type A (Modern Blue)</option>
            <option value='B'>Type B (Preparing...)</option>
          </select>
        </div>

        <button
          onClick={() => window.print()}
          className='flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-full text-sm font-bold transition-all shadow-md ml-4'
        >
          <Download size={16} />
          PDF로 저장
        </button>
      </div>

      {/* Main Layout */}
      <div className='flex w-full pt-16'>
        {/* Left: Input Form */}
        <div className='w-1/2 h-full overflow-hidden border-r bg-slate-50'>
          <ResumeForm />
        </div>

        {/* Right: Live Preview */}
        <div className='w-1/2 h-full overflow-hidden'>
          <ResumePreview />
        </div>
      </div>
    </main>
  );
}
