'use client';

import { ResumeForm } from '@/components/ResumeForm';
import { ResumePreview } from '@/components/ResumePreview';
import { useResumeStore } from '@/store/useResumeStore';
import { Download, LayoutPanelLeft, Save, Check } from 'lucide-react';
import { exportElementToPdf } from '@/utils/pdfUtils';
import { useState } from 'react';

export default function Home() {
  const { templateType, setTemplateType, data } = useResumeStore();
  const [isSaved, setIsSaved] = useState(false);

  const handleDownload = async () => {
    const fileName = `이력서_${data.personalInfo.name || 'resume'}`;
    await exportElementToPdf('resume-content', fileName);
  };

  const handleSave = () => {
    // 로컬 스토리지에 데이터 저장 (추후 백엔드 연동 가능)
    localStorage.setItem('resume-data', JSON.stringify(data));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <main className='flex h-screen overflow-hidden'>
      {/* Header Bar */}
      <header className='fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-50 px-8 flex items-center justify-between no-print shadow-sm'>
        <div className='flex items-center gap-6'>
          <div className='flex items-center gap-2 pr-6 border-r border-slate-100'>
            <LayoutPanelLeft className='text-blue-600' size={24} />
            <span className='font-extrabold text-xl text-slate-900 tracking-tight'>
              이력서 메이커
            </span>
          </div>

          <div className='flex items-center gap-3'>
            <span className='text-sm font-semibold text-slate-500'>템플릿</span>
            <div className='relative'>
              <select
                value={templateType}
                onChange={(e) => setTemplateType(e.target.value as 'A' | 'B')}
                className='appearance-none bg-slate-50 border border-slate-200 text-sm font-bold text-slate-800 py-2 pl-4 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition-all'
              >
                <option value='A'>Type A (Modern Blue)</option>
                <option value='B'>Type B (Preparing...)</option>
              </select>
              <div className='absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none'>
                <LayoutPanelLeft size={14} className='text-slate-400' />
              </div>
            </div>
          </div>
        </div>

        <div className='flex items-center gap-3'>
          <button
            onClick={handleDownload}
            className='flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md active:scale-95'
          >
            <Download size={18} />
            PDF 다운로드
          </button>

          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all border ${
              isSaved
                ? 'bg-green-50 border-green-200 text-green-600'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 active:scale-95'
            }`}
          >
            {isSaved ? <Check size={18} /> : <Save size={18} />}
            {isSaved ? '저장 완료' : '저장하기'}
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className='flex w-full pt-16 min-h-screen bg-slate-50'>
        {/* Left: Input Form (65%) */}
        <div className='w-[65%] p-8 no-print'>
          <div className='max-w-3xl mx-auto'>
            <ResumeForm />
          </div>
        </div>

        {/* Right: Live Preview (35%) - Sticky */}
        <div className='w-[35%] no-print bg-slate-100/50 border-l border-slate-200 relative'>
          <div className='sticky top-20 p-6 flex flex-col items-center justify-start h-[calc(100vh-80px)]'>
            <div className='text-xs font-bold text-slate-400 mb-4 uppercase tracking-widest'>
              Live Preview
            </div>
            <div
              className='origin-top transform transition-transform duration-300 shadow-2xl rounded-lg'
              style={{ transform: 'scale(0.35)' }}
            >
              <ResumePreview />
            </div>
          </div>
        </div>

        {/* Hidden Preview for PDF Export (Uses original scale) */}
        <div className='fixed left-[-9999px] top-0 print-container'>
          <ResumePreview />
        </div>
      </div>
    </main>
  );
}
