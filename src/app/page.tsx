'use client';

import ResumeForm from '@/components/ResumeForm';
import { ResumePreview } from '@/components/ResumePreview';
import { useResumeStore } from '@/store/useResumeStore';
import {
  Download,
  LayoutPanelLeft,
  Save,
  Check,
  Maximize2,
  X,
} from 'lucide-react';
import { exportElementToPdf } from '@/utils/pdfUtils';
import { useState } from 'react';

export default function Home() {
  const { templateType, setTemplateType, data } = useResumeStore();
  const [isSaved, setIsSaved] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDownload = async () => {
    const fileName = `이력서_${data.personalInfo.name || 'resume'}`;
    await exportElementToPdf('pdf-export-content', fileName);
  };

  const handleSave = () => {
    // 로컬 스토리지에 데이터 저장 (추후 백엔드 연동 가능)
    localStorage.setItem('resume-data', JSON.stringify(data));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <main className='h-screen flex flex-col bg-white overflow-hidden'>
      {/* Header Bar */}
      <header className='h-16 bg-white border-b border-slate-100 z-50 px-8 flex items-center justify-between no-print flex-shrink-0'>
        <div className='flex items-center gap-2'>
          <LayoutPanelLeft className='text-blue-600' size={24} />
          <span className='font-extrabold text-xl text-slate-900 tracking-tight'>
            이력서 메이커
          </span>
        </div>

        <div className='flex items-center gap-4'>
          <div className='flex items-center gap-3 mr-2 pr-4 border-r border-slate-100'>
            <span className='text-xs font-bold text-slate-400 uppercase tracking-tight'>
              템플릿
            </span>
            <div className='relative'>
              <select
                value={templateType}
                onChange={(e) => setTemplateType(e.target.value as 'A' | 'B')}
                className='appearance-none bg-slate-50 border border-slate-200 text-sm font-bold text-slate-800 py-1.5 pl-3 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition-all'
              >
                <option value='A'>Type A (Modern Blue)</option>
                <option value='B'>Type B (Professional Clean)</option>
              </select>
              <div className='absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none'>
                <LayoutPanelLeft size={12} className='text-slate-400' />
              </div>
            </div>
          </div>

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
      <div className='flex-1 flex overflow-hidden'>
        <div className='w-[60%] h-full overflow-y-auto no-print p-6 custom-scrollbar bg-white'>
          <ResumeForm />
          <div className='h-20' />
        </div>

        {/* Right: Live Preview (40%) - Independent Scroll */}
        <div className='w-[40%] h-full overflow-y-auto no-print bg-slate-50 border-l border-slate-200 custom-scrollbar'>
          <div className='p-8 flex flex-col items-center min-h-full'>
            <div className='w-full mb-6 flex items-center justify-between border-b border-slate-200 pb-2'>
              <div className='flex items-center gap-2'>
                <span className='text-[10px] font-bold text-slate-400 uppercase tracking-widest'>
                  Live Preview
                </span>
                <span className='text-[10px] font-medium text-slate-300 px-1.5 py-0.5 bg-slate-100 rounded text-center'>
                  0.65x
                </span>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className='flex items-center gap-1.5 text-[10px] font-bold text-blue-600 hover:text-blue-700 transition-colors bg-blue-50 px-2 py-1 rounded-md active:scale-95'
              >
                <Maximize2 size={12} />
                크게보기
              </button>
            </div>

            <div
              className='origin-top shadow-2xl bg-white transition-all duration-300 rounded-sm overflow-hidden'
              style={{
                width: '800px',
                transform: 'scale(0.65)',
                marginBottom: '-40%',
              }}
            >
              <ResumePreview showBackground={false} />
            </div>
          </div>
        </div>

        {/* Hidden Preview for PDF Export (Uses original scale) */}
        <div
          className='fixed left-[-9999px] top-0 print-container'
          style={{ width: '800px' }}
        >
          <ResumePreview
            showBackground={false}
            contentId='pdf-export-content'
            disableScale={true}
          />
        </div>
      </div>

      {/* Full Preview Modal */}
      {isModalOpen && (
        <div className='fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10'>
          {/* Backdrop */}
          <div
            className='absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300'
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Content */}
          <div className='relative w-full max-w-5xl h-full flex flex-col items-center animate-in zoom-in-95 fade-in duration-300 overflow-hidden'>
            {/* Modal Header */}
            <div className='w-full flex justify-between items-center mb-6 no-print'>
              <div className='flex items-center gap-3'>
                <div className='bg-white/10 p-2 rounded-lg backdrop-blur-md border border-white/20'>
                  <Maximize2 className='text-white w-5 h-5' />
                </div>
                <div>
                  <h3 className='text-xl font-bold text-white'>
                    전체 화면 미리보기
                  </h3>
                  <p className='text-sm text-slate-300 font-medium'>
                    실제 출력되는 문서의 비율 그대로 확인해 보세요.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className='p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md border border-white/20 transition-all active:scale-95'
              >
                <X size={24} />
              </button>
            </div>

            {/* Resume Container - Frameless Direct View */}
            <div className='flex-1 w-full overflow-y-auto custom-scrollbar p-6 bg-slate-800/40 rounded-3xl border border-white/10 backdrop-blur-md'>
              <div className='mx-auto max-w-[800px] origin-top h-fit mb-10 transition-transform'>
                <ResumePreview showBackground={false} />
              </div>
            </div>

            {/* Bottom Actions */}
            <div className='mt-8 flex items-center gap-4 no-print'>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  handleDownload();
                }}
                className='flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-blue-500/20 active:scale-95'
              >
                <Download size={20} />
                이대로 PDF 다운로드
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
