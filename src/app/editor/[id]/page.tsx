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
  LogOut,
  Loader2,
  Trash2,
  Pencil,
  Sparkles,
  Wand2,
  TrendingUp, // For Enhancement
} from 'lucide-react';
import { analyzeResumeWithAI, enhanceResumeWithAI } from './ai-actions';
import EnhancementModal from '@/components/modals/EnhancementModal';
import { exportElementToPdf } from '@/utils/pdfUtils';
import { signOut } from '../../login/actions';
import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function EditorPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const {
    templateType,
    setTemplateType,
    data,
    saveResume,
    isLoading,
    fetchResumeById,
    resumes,
    fetchAllResumes,
    updateResumeTitle,
    updateResumeData,
    fillWithDummyData,
  } = useResumeStore();
  const [isSaved, setIsSaved] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState('');

  // Enhancement States
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhancementModalOpen, setEnhancementModalOpen] = useState(false);
  const [enhancedData, setEnhancedData] = useState<any>(null); // Using any temporarily for ResumeData compatibility

  // Fetch metadata and specific resume on mount/id change
  useEffect(() => {
    fetchAllResumes();
    if (id) {
      fetchResumeById(id);
    }
  }, [id, fetchResumeById, fetchAllResumes]);

  const currentResume = resumes.find((r) => r.id === id);

  // Handle Manual Save
  const handleSave = async () => {
    try {
      await saveResume();
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    } catch (error) {
      console.error('Save failed:', error);
      alert('저장에 실패했습니다.');
    }
  };

  // Debounced Auto-save (Simple implementation to avoid lodash)
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const debouncedSave = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      setIsAutoSaving(true);
      try {
        await saveResume();
      } catch (error) {
        console.error('Auto-save failed:', error);
      } finally {
        setIsAutoSaving(false);
      }
    }, 3000);
  }, [saveResume]);

  // Trigger auto-save when data changes
  useEffect(() => {
    if (data) {
      debouncedSave();
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [data, debouncedSave]);

  const handleDownload = async () => {
    const fileName = `이력서_${data.personalInfo.name || 'resume'}`;
    await exportElementToPdf('resume-print', fileName);
  };

  const handleEnhanceResume = async () => {
    if (!id || !data) return;

    // Minimum content check
    const hasContent =
      data.personalInfo.summary ||
      data.workExperiences.length > 0 ||
      data.projects.length > 0;
    if (!hasContent) {
      alert('분석할 내용이 부족합니다. 기본 정보를 먼저 입력해주세요.');
      return;
    }

    if (
      !confirm(
        '이력서를 2026년 채용 트렌드에 맞춰 분석하고 고도화하시겠습니까?\n(약 10-20초 소요됩니다)',
      )
    ) {
      return;
    }

    setIsEnhancing(true);
    try {
      const result = await enhanceResumeWithAI(data);
      if (result) {
        setEnhancedData(result);
        setEnhancementModalOpen(true);
      }
    } catch (error) {
      console.error(error);
      alert('이력서 고도화 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsEnhancing(false);
    }
  };

  const applyEnhancement = async (newData: any) => {
    if (!id) return;
    updateResumeData(id, newData);
    await saveResume(); // Save immediately
    setEnhancementModalOpen(false);
    setEnhancedData(null);
    alert('이력서가 성공적으로 고도화되었습니다!');
  };

  return (
    <main className='h-screen flex flex-col bg-white overflow-hidden'>
      {/* Enhancement Modal */}
      {enhancedData && (
        <EnhancementModal
          isOpen={enhancementModalOpen}
          onClose={() => setEnhancementModalOpen(false)}
          onApply={applyEnhancement}
          originalData={data}
          enhancedData={enhancedData}
        />
      )}
      {/* Header Bar */}
      <header className='h-16 bg-white border-b border-slate-100 z-50 px-8 flex items-center justify-between no-print flex-shrink-0'>
        <div className='flex items-center gap-4'>
          <Link
            href='/'
            className='flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold text-sm transition-colors mr-2'
          >
            <ArrowLeft size={18} />
            목록
          </Link>
          <div className='h-6 w-px bg-slate-100 mr-2' />
          {/* Inline Title Editor */}
          <div className='flex items-center gap-2 group min-w-0'>
            {isEditingTitle ? (
              <input
                type='text'
                value={tempTitle}
                onChange={(e) => setTempTitle(e.target.value)}
                onBlur={async () => {
                  setIsEditingTitle(false);
                  if (tempTitle && tempTitle !== currentResume?.title && id) {
                    await updateResumeTitle(id, tempTitle);
                  }
                }}
                onKeyDown={async (e) => {
                  if (e.key === 'Enter') {
                    setIsEditingTitle(false);
                    if (tempTitle && tempTitle !== currentResume?.title && id) {
                      await updateResumeTitle(id, tempTitle);
                    }
                  }
                  if (e.key === 'Escape') {
                    setIsEditingTitle(false);
                  }
                }}
                autoFocus
                className='text-lg font-bold text-slate-900 bg-slate-50 border-b-2 border-blue-500 outline-none px-1 py-0.5 max-w-[300px]'
              />
            ) : (
              <div
                className='flex items-center gap-2 cursor-pointer hover:bg-slate-50 px-2 py-1 rounded-lg transition-all'
                onClick={() => {
                  setIsEditingTitle(true);
                  setTempTitle(currentResume?.title || '');
                }}
              >
                <h2 className='text-lg font-bold text-slate-900 truncate max-w-[300px]'>
                  {currentResume?.title || '로딩 중...'}
                </h2>
                <Pencil
                  size={14}
                  className='text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity'
                />
              </div>
            )}
          </div>

          {/* Fill Dummy Data Button (Only if data is mostly empty) */}
          <button
            onClick={() => {
              if (
                confirm(
                  '현재 작성 중인 내용이 모두 사라지고 예시 데이터로 대체됩니다. 진행하시겠습니까?',
                )
              ) {
                fillWithDummyData();
              }
            }}
            className='flex items-center gap-2 text-slate-400 hover:text-slate-600 px-3 py-2 rounded-lg text-xs font-bold transition-all hover:bg-slate-50 mr-2 ml-4'
            title='예시 데이터로 채우기'
          >
            <Wand2 size={14} />
            예시 데이터 채우기
          </button>

          {/* Enhancement Button */}
          <button
            onClick={handleEnhanceResume}
            disabled={isEnhancing}
            className='flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-500/20 active:scale-95 disabled:opacity-50 ml-2'
          >
            {isEnhancing ? (
              <Loader2 size={14} className='animate-spin' />
            ) : (
              <TrendingUp size={14} />
            )}
            {isEnhancing ? '분석 중...' : '이력서 고도화'}
          </button>
        </div>

        <div className='flex items-center gap-4'>
          <div className='h-6 w-px bg-slate-100 mr-2' />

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
            disabled={isAutoSaving}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all border ${
              isSaved
                ? 'bg-green-50 border-green-200 text-green-600'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 active:scale-95 disabled:opacity-50'
            }`}
          >
            {isAutoSaving ? (
              <Loader2 className='animate-spin' size={18} />
            ) : isSaved ? (
              <Check size={18} />
            ) : (
              <Save size={18} />
            )}
            {isAutoSaving
              ? '자동 저장 중...'
              : isSaved
                ? '저장 완료'
                : '저장하기'}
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
        <div className='fixed left-[-9999px] top-0 print-container' style={{ width: '800px' }}>
          <ResumePreview showBackground={false} contentId='resume-print' />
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

      {/* Loading Overlay */}
      {isLoading && (
        <div className='fixed inset-0 z-[200] bg-white/80 backdrop-blur-sm flex items-center justify-center'>
          <div className='flex flex-col items-center gap-4'>
            <Loader2 className='w-12 h-12 text-blue-600 animate-spin' />
            <p className='text-slate-600 font-bold animate-pulse'>
              데이터를 불러오는 중...
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
