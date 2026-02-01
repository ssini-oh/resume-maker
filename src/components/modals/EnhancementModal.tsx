import React, { useState } from 'react';
import { ResumeData } from '@/store/useResumeStore';
import { X, ArrowRight, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface EnhancementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (newData: ResumeData) => void;
  originalData: ResumeData;
  enhancedData: ResumeData;
  isLoading?: boolean;
}

export default function EnhancementModal({
  isOpen,
  onClose,
  onApply,
  originalData,
  enhancedData,
}: EnhancementModalProps) {
  const [activeTab, setActiveTab] = useState<
    'summary' | 'experience' | 'projects'
  >('summary');

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className='fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4'>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className='bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-[85vh] flex flex-col overflow-hidden border border-slate-200'
        >
          {/* Header */}
          <div className='px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50'>
            <div>
              <h2 className='text-xl font-bold text-slate-900 flex items-center gap-2'>
                <Sparkles className='text-purple-600' size={20} />
                AI 이력서 고도화 결과
              </h2>
              <p className='text-sm text-slate-500 mt-1'>
                2026 채용 트렌드에 맞춰 개선된 내용을 확인하세요.
              </p>
            </div>
            <button
              onClick={onClose}
              className='p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600'
            >
              <X size={20} />
            </button>
          </div>

          {/* Tabs */}
          <div className='flex items-center px-6 border-b border-slate-100 bg-white'>
            {[
              { id: 'summary', label: '자기소개' },
              { id: 'experience', label: '경력' },
              { id: 'projects', label: '프로젝트' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-4 text-sm font-bold border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-purple-600 text-purple-700'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className='flex-1 overflow-hidden grid grid-cols-2 divide-x divide-slate-100'>
            {/* Before (Left) */}
            <div className='flex flex-col h-full overflow-hidden bg-slate-50/30'>
              <div className='px-6 py-3 bg-slate-100/50 text-xs font-bold text-slate-500 uppercase tracking-wide border-b border-slate-100'>
                Before (원본)
              </div>
              <div className='flex-1 overflow-y-auto p-6'>
                <ContentRenderer
                  tab={activeTab}
                  data={originalData}
                  isEnhanced={false}
                />
              </div>
            </div>

            {/* After (Right) */}
            <div className='flex flex-col h-full overflow-hidden bg-purple-50/10'>
              <div className='px-6 py-3 bg-purple-100/30 text-xs font-bold text-purple-600 uppercase tracking-wide border-b border-purple-100 flex items-center justify-between'>
                <span>After (고도화됨)</span>
                <span className='bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-[10px]'>
                  AI Enhanced
                </span>
              </div>
              <div className='flex-1 overflow-y-auto p-6'>
                <ContentRenderer
                  tab={activeTab}
                  data={enhancedData}
                  isEnhanced={true}
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className='px-6 py-4 border-t border-slate-100 bg-white flex items-center justify-end gap-3'>
            <button
              onClick={onClose}
              className='px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors'
            >
              취소
            </button>
            <button
              onClick={() => onApply(enhancedData)}
              className='px-6 py-2.5 text-sm font-bold bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 rounded-xl shadow-lg shadow-purple-500/20 active:scale-95 transition-all flex items-center gap-2'
            >
              <Check size={16} />
              변경 사항 적용하기
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function ContentRenderer({
  tab,
  data,
  isEnhanced,
}: {
  tab: 'summary' | 'experience' | 'projects';
  data: ResumeData;
  isEnhanced: boolean;
}) {
  const textClass = isEnhanced ? 'text-slate-800' : 'text-slate-500';

  if (tab === 'summary') {
    return (
      <div className='prose prose-sm max-w-none'>
        <p className={`whitespace-pre-line leading-relaxed ${textClass}`}>
          {data.personalInfo.summary || '(작성된 내용 없음)'}
        </p>
      </div>
    );
  }

  if (tab === 'experience') {
    return (
      <div className='space-y-6'>
        {data.workExperiences.map((exp, idx) => (
          <div
            key={idx}
            className='border border-slate-100 rounded-lg p-4 bg-white shadow-sm'
          >
            <h3 className='font-bold text-slate-900'>{exp.company}</h3>
            <p className='text-xs text-slate-400 mb-2'>
              {exp.position} | {exp.period}
            </p>
            <div
              className={`text-sm whitespace-pre-line space-y-2 ${textClass}`}
            >
              {exp.roles.map((role, rIdx) => (
                <div key={rIdx}>
                  <span className='font-semibold'>• {role.title}</span>
                  <p className='pl-3 text-xs opacity-90'>{role.description}</p>
                </div>
              ))}
              {exp.achievements && (
                <div className='mt-2 pt-2 border-t border-slate-100'>
                  <p className='font-semibold text-xs text-blue-600 mb-1'>
                    주요 성과
                  </p>
                  <p className='text-xs leading-relaxed'>{exp.achievements}</p>
                </div>
              )}
            </div>
          </div>
        ))}
        {data.workExperiences.length === 0 && (
          <p className='text-sm text-slate-400 italic'>
            입력된 경력이 없습니다.
          </p>
        )}
      </div>
    );
  }

  if (tab === 'projects') {
    return (
      <div className='space-y-8'>
        {data.projects.map((proj, idx) => (
          <div
            key={idx}
            className='border border-slate-100 rounded-lg p-5 bg-white shadow-sm'
          >
            <h3 className='font-bold text-slate-900 text-lg'>{proj.title}</h3>
            <p className='text-xs text-slate-400 mb-3'>{proj.period}</p>

            <div className='space-y-4'>
              <div>
                <h4 className='text-xs font-bold text-slate-500 uppercase mb-1'>
                  요약
                </h4>
                <p className={`text-sm ${textClass}`}>{proj.summary}</p>
              </div>

              <div>
                <h4 className='text-xs font-bold text-slate-500 uppercase mb-1'>
                  담당 역할
                </h4>
                {proj.roles.map((role, rIdx) => (
                  <div key={rIdx} className='mb-2 last:mb-0'>
                    <span className={`text-sm font-semibold ${textClass}`}>
                      • {role.title}
                    </span>
                    <p className={`text-xs pl-3 ${textClass} opacity-80`}>
                      {role.description}
                    </p>
                  </div>
                ))}
              </div>

              {proj.troubleshooting && proj.troubleshooting.length > 0 && (
                <div className='bg-slate-50 p-3 rounded-lg'>
                  <h4 className='text-xs font-bold text-blue-600 uppercase mb-2'>
                    Troubleshooting (STAR)
                  </h4>
                  {proj.troubleshooting.map((ts, tIdx) => (
                    <div
                      key={tIdx}
                      className='text-xs space-y-1 mb-2 last:mb-0'
                    >
                      <p className='font-bold text-slate-700'>{ts.title}</p>
                      <div className='grid grid-cols-[60px_1fr] gap-1'>
                        <span className='text-slate-400'>Situation</span>
                        <span className={textClass}>{ts.situation}</span>
                        <span className='text-slate-400'>Task</span>
                        <span className={textClass}>{ts.task}</span>
                        <span className='text-slate-400'>Action</span>
                        <span className={textClass}>{ts.action}</span>
                        <span className='text-slate-400'>Result</span>
                        <span className={textClass}>{ts.result}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {data.projects.length === 0 && (
          <p className='text-sm text-slate-400 italic'>
            입력된 프로젝트가 없습니다.
          </p>
        )}
      </div>
    );
  }

  return null;
}
