'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { useEffect, useState } from 'react';
import {
  Plus,
  FileText,
  Clock,
  LogOut,
  LayoutGrid,
  Loader2,
  Trash2,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { signOut } from './login/actions';
import { useRouter } from 'next/navigation';
import AIImportModal from '@/components/modals/AIImportModal'; // Import Modal

export default function Dashboard() {
  const {
    resumes,
    fetchAllResumes,
    createResume,
    deleteResume,
    updateResumeData,
    setCurrentResumeId,
    saveResume,
    isLoading,
  } = useResumeStore();
  const [isCreating, setIsCreating] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchAllResumes();
  }, [fetchAllResumes]);

  const handleCreateResume = async () => {
    setIsCreating(true);
    try {
      const newId = await createResume('새 이력서');
      if (newId) {
        router.push(`/editor/${newId}`);
      }
    } finally {
      setIsCreating(false);
    }
  };

  const handleAIUpload = async (file: File) => {
    try {
      // 1. Analyze Resume
      const formData = new FormData();
      formData.append('file', file);

      // Import dynamically to avoid server-side issues
      const { analyzeResumeWithAI } =
        await import('@/app/editor/[id]/ai-actions');
      const analyzedData = await analyzeResumeWithAI(formData);

      // 2. Create New Resume
      const title = `AI 자동 생성 이력서 (${new Date().toLocaleDateString()})`;
      const newId = await createResume(title);

      if (newId && analyzedData) {
        // 3. Update Store & Save to Supabase IMMEDIATELY
        setCurrentResumeId(newId); // Set Current ID
        updateResumeData(newId, analyzedData); // Update Local State
        await saveResume(); // Sync Local State to Supabase

        // 4. Redirect
        router.push(`/editor/${newId}`);
      }
    } catch (error) {
      console.error('AI Import Error:', error);
      alert(
        error instanceof Error
          ? error.message
          : '이력서 생성 중 오류가 발생했습니다.',
      );
    }
  };

  return (
    <div className='min-h-screen bg-slate-50'>
      {/* Navigation */}
      <nav className='bg-white border-b border-slate-200'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between h-16 items-center'>
            <div className='flex items-center gap-2'>
              <div className='bg-blue-600 p-1.5 rounded-lg'>
                <LayoutGrid className='text-white' size={20} />
              </div>
              <span className='font-extrabold text-xl text-slate-900 tracking-tight'>
                이력서 메이커
              </span>
            </div>
            <button
              onClick={() => signOut()}
              className='flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold text-sm transition-colors'
            >
              <LogOut size={18} />
              로그아웃
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className='bg-white border-b border-slate-100'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10'>
          <div className='flex flex-col md:flex-row md:items-end justify-between gap-4'>
            <div>
              <h1 className='text-3xl font-extrabold text-slate-900 tracking-tight'>
                내 이력서 대시보드
              </h1>
              <p className='mt-2 text-slate-500 font-medium'>
                관리하고 있는 이력서 {resumes.length}개를 확인해보세요.
              </p>
            </div>
            <div className='flex items-center gap-3'>
              <button
                onClick={() => setIsAIModalOpen(true)}
                className='flex items-center justify-center gap-2 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 px-5 py-3 rounded-2xl font-bold transition-all active:scale-95'
              >
                <Sparkles size={18} />
                기존 이력서로 시작하기
              </button>
              <button
                onClick={handleCreateResume}
                disabled={isCreating}
                className='flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-blue-500/20 active:scale-95 disabled:opacity-50'
              >
                {isCreating ? (
                  <Loader2 className='animate-spin' size={20} />
                ) : (
                  <Plus size={20} />
                )}
                새 이력서 만들기
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        {resumes.length === 0 && !isLoading ? (
          <div className='flex flex-col items-center justify-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-200'>
            <div className='bg-slate-50 p-6 rounded-full mb-4'>
              <FileText className='text-slate-300' size={48} />
            </div>
            <h3 className='text-xl font-bold text-slate-900'>
              작성된 이력서가 없습니다.
            </h3>
            <p className='text-slate-500 mt-2 mb-8'>
              첫 번째 이력서를 만들어 커리어를 관리해보세요!
            </p>
            <div className='flex gap-4'>
              <button
                onClick={() => setIsAIModalOpen(true)}
                className='flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-6 py-4 rounded-2xl font-bold transition-all shadow-sm active:scale-95'
              >
                <Sparkles size={20} className='text-purple-600' />
                AI로 시작하기
              </button>
              <button
                onClick={handleCreateResume}
                className='flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-blue-500/20 active:scale-95'
              >
                <Plus size={20} />빈 이력서 생성
              </button>
            </div>
          </div>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
            {resumes.map((resume) => (
              <div
                key={resume.id}
                className='group relative bg-white rounded-3xl border border-slate-100 p-6 transition-all hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-1'
              >
                <Link href={`/editor/${resume.id}`} className='block'>
                  <div className='bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors duration-300'>
                    <FileText
                      className='text-blue-600 group-hover:text-white transition-colors duration-300'
                      size={24}
                    />
                  </div>
                  <h3 className='text-lg font-bold text-slate-900 truncate mb-1 pr-14'>
                    {resume.title}
                  </h3>
                  <div className='flex items-center gap-1.5 text-slate-400 text-xs font-medium'>
                    <Clock size={14} />
                    <span>
                      최종 수정:{' '}
                      {new Date(resume.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                </Link>

                {/* Card Actions */}
                <div className='absolute top-6 right-6 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity'>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      if (
                        confirm(
                          '정말로 이 이력서를 삭제하시겠습니까? 데이터는 복구할 수 없습니다.',
                        )
                      ) {
                        deleteResume(resume.id);
                      }
                    }}
                    className='p-1 px-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors'
                    title='이력서 삭제'
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Loading Overlay */}
      {isLoading && resumes.length === 0 && (
        <div className='fixed inset-0 z-50 bg-white/80 backdrop-blur-sm flex items-center justify-center'>
          <div className='flex flex-col items-center gap-4'>
            <Loader2 className='w-12 h-12 text-blue-600 animate-spin' />
            <p className='text-slate-600 font-bold animate-pulse'>
              상태를 불러오는 중...
            </p>
          </div>
        </div>
      )}

      {/* AI Import Modal */}
      <AIImportModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        onUpload={handleAIUpload}
      />
    </div>
  );
}
