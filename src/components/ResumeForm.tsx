'use client';

import { useResumeStore, calculateCompletion } from '@/store/useResumeStore';
import {
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  User,
  Sparkles,
  Code2,
  FolderGit2,
  Briefcase,
  GraduationCap,
} from 'lucide-react';
import { useState, useMemo } from 'react';
import ProgressBar from './ui/ProgressBar';
import PeriodInput from './ui/PeriodInput';

export function ResumeForm() {
  const {
    data,
    updatePersonalInfo,
    updateProjects,
    updateTechStacks,
    updateWorkExperiences,
    updateEducations,
  } = useResumeStore();
  const [expandedSection, setExpandedSection] = useState<string | null>(
    'personal',
  );

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const completion = useMemo(() => calculateCompletion(data), [data]);

  const completionMessage = useMemo(() => {
    if (completion < 30) return '기본 정보를 입력해 보세요! ✨';
    if (completion < 60) return '좋아요! 프로젝트 경험도 적어볼까요? 💪';
    if (completion < 90) return '거의 다 왔어요! 조금만 더 힘내세요! 🔥';
    return '완벽합니다! 최고의 이력서예요! 🥳';
  }, [completion]);

  return (
    <div className='w-full space-y-4 bg-transparent outline-none'>
      {/* Completion Progress - Compact version */}
      <div className='bg-white p-3 px-4 rounded-xl shadow-sm border border-[var(--border-default)] mb-2'>
        <div className='flex items-center justify-between gap-4'>
          <div className='flex items-center gap-2 min-w-fit'>
            <Sparkles className='w-4 h-4 text-[var(--brand-default)]' />
            <span className='text-xs font-bold text-[var(--text-primary)] whitespace-nowrap'>
              완성도
            </span>
          </div>
          <div className='flex-1'>
            <ProgressBar progress={completion} compact />
          </div>
        </div>
      </div>

      {/* Personal Info */}
      <section className='bg-white p-6 rounded-xl shadow-sm border border-slate-100'>
        <div
          className='flex justify-between items-center mb-6 cursor-pointer group'
          onClick={() => toggleSection('personal')}
        >
          <h2 className='text-lg font-bold text-slate-800 flex items-center gap-2'>
            <User className='w-5 h-5 text-blue-600' />
            기본 정보
          </h2>
          <ChevronDown
            className={`w-5 h-5 text-slate-400 transition-transform ${
              expandedSection === 'personal' ? 'rotate-180' : ''
            }`}
          />
        </div>

        {expandedSection === 'personal' && (
          <div className='space-y-4'>
            {/* Profile Image Upload */}
            <div className='flex flex-col items-center gap-4 py-4 border-2 border-dashed border-slate-200 rounded-xl mb-4 bg-slate-50'>
              {data.personalInfo.profileImage ? (
                <div className='relative group'>
                  <img
                    src={data.personalInfo.profileImage}
                    alt='Profile Preview'
                    className='w-32 h-32 object-cover rounded-xl border-4 border-white shadow-md'
                  />
                  <button
                    onClick={() => updatePersonalInfo({ profileImage: '' })}
                    className='absolute -top-2 -right-2 p-1.5 bg-red-500 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity'
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ) : (
                <div className='text-center'>
                  <input
                    type='file'
                    id='profile-upload'
                    className='hidden'
                    accept='image/*'
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          updatePersonalInfo({
                            profileImage: reader.result as string,
                          });
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                  <label
                    htmlFor='profile-upload'
                    className='cursor-pointer flex flex-col items-center gap-2 hover:text-blue-600 transition-colors'
                  >
                    <div className='w-16 h-16 bg-white rounded-full flex items-center justify-center border-2 border-slate-100 shadow-sm'>
                      <Plus className='w-6 h-6 text-slate-400' />
                    </div>
                    <span className='text-sm font-medium text-slate-500'>
                      프로필 사진 추가 (선택)
                    </span>
                  </label>
                </div>
              )}
            </div>

            <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-1'>
                <label className='text-xs font-bold text-[var(--text-secondary)]'>
                  이름 <span className='text-[var(--error)]'>*</span>
                </label>
                <input
                  className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all'
                  value={data.personalInfo.name}
                  onChange={(e) => updatePersonalInfo({ name: e.target.value })}
                />
              </div>
              <div className='space-y-1'>
                <label className='text-xs font-bold text-[var(--text-secondary)]'>
                  직무 <span className='text-[var(--error)]'>*</span>
                </label>
                <input
                  className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all'
                  value={data.personalInfo.role}
                  onChange={(e) => updatePersonalInfo({ role: e.target.value })}
                />
              </div>
            </div>
            <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-1'>
                <label className='text-xs font-bold text-[var(--text-secondary)]'>
                  이메일 <span className='text-[var(--error)]'>*</span>
                </label>
                <input
                  className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all'
                  value={data.personalInfo.email}
                  onChange={(e) =>
                    updatePersonalInfo({ email: e.target.value })
                  }
                />
              </div>
              <div className='space-y-1'>
                <label className='text-xs font-bold text-[var(--text-secondary)]'>
                  연락처 <span className='text-[var(--error)]'>*</span>
                </label>
                <input
                  className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all'
                  value={data.personalInfo.phone}
                  onChange={(e) =>
                    updatePersonalInfo({ phone: e.target.value })
                  }
                />
              </div>
            </div>
            <div className='grid grid-cols-1 gap-4'>
              {data.personalInfo.github !== undefined && (
                <div className='space-y-1 relative group'>
                  <label className='text-xs font-bold text-[var(--text-secondary)]'>
                    GitHub
                  </label>
                  <div className='flex gap-2'>
                    <input
                      className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all'
                      placeholder='github.com/username'
                      value={data.personalInfo.github || ''}
                      onChange={(e) =>
                        updatePersonalInfo({ github: e.target.value })
                      }
                    />
                    <button
                      onClick={() => updatePersonalInfo({ github: undefined })}
                      className='p-2 text-slate-400 hover:text-red-500 transition-colors'
                      title='필드 숨기기'
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              )}

              {data.personalInfo.portfolio !== undefined && (
                <div className='space-y-1 relative group'>
                  <label className='text-xs font-bold text-[var(--text-secondary)]'>
                    Portfolio
                  </label>
                  <div className='flex gap-2'>
                    <input
                      className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all'
                      placeholder='my-portfolio.com'
                      value={data.personalInfo.portfolio || ''}
                      onChange={(e) =>
                        updatePersonalInfo({ portfolio: e.target.value })
                      }
                    />
                    <button
                      onClick={() =>
                        updatePersonalInfo({ portfolio: undefined })
                      }
                      className='p-2 text-slate-400 hover:text-red-500 transition-colors'
                      title='필드 숨기기'
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className='flex flex-wrap gap-2 pt-2'>
              {data.personalInfo.github === undefined && (
                <button
                  onClick={() => updatePersonalInfo({ github: '' })}
                  className='flex items-center gap-1.5 px-3 py-1.5 bg-[var(--bg-subtle)] hover:bg-[var(--neutral-20)] text-[var(--text-secondary)] text-xs font-bold rounded-lg transition-colors'
                >
                  <Plus size={14} /> GitHub 추가하기
                </button>
              )}
              {data.personalInfo.portfolio === undefined && (
                <button
                  onClick={() => updatePersonalInfo({ portfolio: '' })}
                  className='flex items-center gap-1.5 px-3 py-1.5 bg-[var(--bg-subtle)] hover:bg-[var(--neutral-20)] text-[var(--text-secondary)] text-xs font-bold rounded-lg transition-colors'
                >
                  <Plus size={14} /> 포트폴리오 추가하기
                </button>
              )}
            </div>
            <div className='space-y-1'>
              <label className='text-xs font-bold text-[var(--text-secondary)]'>
                자기소개 <span className='text-[var(--error)]'>*</span>
              </label>
              <textarea
                className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all h-24'
                placeholder='나를 가장 잘 나타내는 한 줄 요약 혹은 자기소개를 입력하세요.'
                value={data.personalInfo.summary}
                onChange={(e) =>
                  updatePersonalInfo({ summary: e.target.value })
                }
              />
              <p className='text-[10px] text-[var(--text-tertiary)]'>
                Tip: 직무와 관련된 핵심 역량을 포함하면 좋아요!
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Tech Stack */}
      <section className='bg-white p-6 rounded-xl shadow-sm border border-slate-100'>
        <div
          className='flex justify-between items-center mb-6 cursor-pointer group'
          onClick={() => toggleSection('tech')}
        >
          <h2 className='text-lg font-bold text-slate-800 flex items-center gap-2'>
            <Code2 className='w-5 h-5 text-purple-600' />
            기술 스택
          </h2>
          <ChevronDown
            className={`w-5 h-5 text-slate-400 transition-transform ${
              expandedSection === 'tech' ? 'rotate-180' : ''
            }`}
          />
        </div>
        {expandedSection === 'tech' && (
          <div className='space-y-4'>
            {data.techStacks.map((stack, idx) => (
              <div
                key={idx}
                className='space-y-2 border-b border-slate-50 pb-4 last:border-0 last:pb-0'
              >
                <div className='flex justify-between items-center'>
                  <input
                    className='font-bold text-[var(--text-primary)] border-none bg-transparent focus:ring-0 outline-none'
                    value={stack.category}
                    onChange={(e) => {
                      const newStacks = [...data.techStacks];
                      newStacks[idx].category = e.target.value;
                      updateTechStacks(newStacks);
                    }}
                  />
                  <button
                    onClick={() => {
                      updateTechStacks(
                        data.techStacks.filter((_, i) => i !== idx),
                      );
                    }}
                    className='text-red-500'
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <input
                  className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all text-sm'
                  placeholder='쉼표로 구분하여 입력 (예: Java, Spring Boot, MySQL)'
                  value={stack.items.join(', ')}
                  onChange={(e) => {
                    const newStacks = [...data.techStacks];
                    newStacks[idx].items = e.target.value
                      .split(',')
                      .map((i) => i.trim());
                    updateTechStacks(newStacks);
                  }}
                />
              </div>
            ))}
            <button
              onClick={() =>
                updateTechStacks([
                  ...data.techStacks,
                  { category: '새로운 카테고리', items: [] },
                ])
              }
              className='w-full py-2 flex items-center justify-center gap-2 border-2 border-dashed rounded-md text-slate-500 hover:bg-slate-50'
            >
              <Plus size={16} /> 카테고리 추가
            </button>
          </div>
        )}
      </section>

      {/* Project Section */}
      <section className='bg-white p-6 rounded-xl shadow-sm border border-slate-100'>
        <div
          className='flex justify-between items-center mb-6 cursor-pointer group'
          onClick={() => toggleSection('project')}
        >
          <h2 className='text-lg font-bold text-slate-800 flex items-center gap-2'>
            <FolderGit2 className='w-5 h-5 text-orange-600' />
            프로젝트
          </h2>
          <ChevronDown
            className={`w-5 h-5 text-slate-400 transition-transform ${
              expandedSection === 'project' ? 'rotate-180' : ''
            }`}
          />
        </div>
        {expandedSection === 'project' && (
          <div className='space-y-6'>
            {data.projects.map((project, idx) => (
              <div
                key={project.id}
                className='p-4 border rounded-lg bg-slate-50/50 space-y-4 relative group'
              >
                <button
                  onClick={() => {
                    updateProjects(
                      data.projects.filter((p) => p.id !== project.id),
                    );
                  }}
                  className='absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors'
                  title='프로젝트 삭제'
                >
                  <Trash2 size={18} />
                </button>

                <div className='grid grid-cols-2 gap-4'>
                  <div className='space-y-1'>
                    <label className='text-xs font-bold text-[var(--text-secondary)]'>
                      프로젝트명 <span className='text-[var(--error)]'>*</span>
                    </label>
                    <input
                      className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all bg-white'
                      value={project.title}
                      onChange={(e) => {
                        const newProjects = [...data.projects];
                        newProjects[idx].title = e.target.value;
                        updateProjects(newProjects);
                      }}
                    />
                  </div>
                  <div className='space-y-1'>
                    <label className='text-xs font-bold text-slate-500'>
                      역할 (Role)
                    </label>
                    <input
                      className='w-full p-2 border rounded-md bg-white'
                      value={project.role}
                      onChange={(e) => {
                        const newProjects = [...data.projects];
                        newProjects[idx].role = e.target.value;
                        updateProjects(newProjects);
                      }}
                    />
                  </div>
                </div>

                <div className='grid grid-cols-2 gap-4'>
                  <div className='space-y-1'>
                    <label className='text-xs font-bold text-slate-500'>
                      진행 기간
                    </label>
                    <PeriodInput
                      value={project.period}
                      onChange={(val) => {
                        const newProjects = [...data.projects];
                        newProjects[idx].period = val;
                        updateProjects(newProjects);
                      }}
                      isCurrent={project.isCurrent}
                      onCurrentChange={(checked) => {
                        const newProjects = [...data.projects];
                        newProjects[idx].isCurrent = checked;
                        updateProjects(newProjects);
                      }}
                      label=''
                      currentText='진행 중'
                      checkboxLabel='현재 진행중'
                    />
                  </div>
                  <div className='space-y-1'>
                    <label className='text-xs font-bold text-slate-500'>
                      프로젝트 유형
                    </label>
                    <div className='flex gap-2'>
                      <select
                        className='flex-1 p-2 border rounded-md bg-white text-sm'
                        value={project.type || '개인'}
                        onChange={(e) => {
                          const newProjects = [...data.projects];
                          newProjects[idx].type = e.target.value as
                            | '개인'
                            | '팀';
                          updateProjects(newProjects);
                        }}
                      >
                        <option value='개인'>개인 프로젝트</option>
                        <option value='팀'>팀 프로젝트</option>
                      </select>
                      {project.type === '팀' && (
                        <div className='flex items-center gap-1 w-1/3'>
                          <input
                            type='number'
                            className='w-full p-2 border rounded-md bg-white text-sm'
                            placeholder='인원'
                            value={project.teamSize || ''}
                            onChange={(e) => {
                              const newProjects = [...data.projects];
                              newProjects[idx].teamSize =
                                parseInt(e.target.value) || 0;
                              updateProjects(newProjects);
                            }}
                          />
                          <span className='text-xs text-slate-500 whitespace-nowrap'>
                            명
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className='space-y-1'>
                  <label className='text-xs font-bold text-slate-500'>
                    사용 기술 (Tech Stack)
                  </label>
                  <input
                    className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all bg-white'
                    placeholder='React, Next.js, Tailwind CSS'
                    value={project.techStack}
                    onChange={(e) => {
                      const newProjects = [...data.projects];
                      newProjects[idx].techStack = e.target.value;
                      updateProjects(newProjects);
                    }}
                  />
                </div>

                <div className='space-y-1'>
                  <label className='text-xs font-bold text-slate-500'>
                    프로젝트 설명 (간략 요약)
                  </label>
                  <textarea
                    className='w-full p-2 border rounded-md bg-white text-sm min-h-[60px]'
                    placeholder='프로젝트의 목적과 주요 기능을 한눈에 알 수 있게 요약해 주세요.'
                    value={project.summary || ''}
                    onChange={(e) => {
                      const newProjects = [...data.projects];
                      newProjects[idx].summary = e.target.value;
                      updateProjects(newProjects);
                    }}
                  />
                </div>

                {/* Project Links */}
                <div className='space-y-2'>
                  <label className='text-xs font-bold text-slate-500 flex justify-between items-center'>
                    관련 링크
                    <button
                      onClick={() => {
                        const newProjects = [...data.projects];
                        const links = project.links || [];
                        newProjects[idx].links = [
                          ...links,
                          { label: 'GitHub', url: '' },
                        ];
                        updateProjects(newProjects);
                      }}
                      className='text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1'
                    >
                      <Plus size={12} /> 추가
                    </button>
                  </label>
                  <div className='space-y-2'>
                    {(project.links || []).map((link, lIdx) => (
                      <div key={lIdx} className='flex gap-2 items-center'>
                        <select
                          className='w-1/3 p-2 border rounded-md bg-white text-sm'
                          value={
                            ['GitHub', 'Portfolio', 'Demo'].includes(link.label)
                              ? link.label
                              : 'custom'
                          }
                          onChange={(e) => {
                            const newProjects = [...data.projects];
                            const links = [...(newProjects[idx].links || [])];
                            links[lIdx].label =
                              e.target.value === 'custom' ? '' : e.target.value;
                            newProjects[idx].links = links;
                            updateProjects(newProjects);
                          }}
                        >
                          <option value='GitHub'>GitHub</option>
                          <option value='Portfolio'>Portfolio</option>
                          <option value='Demo'>Demo</option>
                          <option value='custom'>직접 입력</option>
                        </select>
                        {!['GitHub', 'Portfolio', 'Demo'].includes(
                          link.label,
                        ) && (
                          <input
                            className='w-1/4 p-2 border rounded-md bg-white text-sm'
                            placeholder='레이블명'
                            value={link.label}
                            onChange={(e) => {
                              const newProjects = [...data.projects];
                              const links = [...(newProjects[idx].links || [])];
                              links[lIdx].label = e.target.value;
                              newProjects[idx].links = links;
                              updateProjects(newProjects);
                            }}
                          />
                        )}
                        <input
                          className='flex-1 p-2 border rounded-md bg-white text-sm'
                          placeholder='URL (https://...)'
                          value={link.url}
                          onChange={(e) => {
                            const newProjects = [...data.projects];
                            const links = [...(newProjects[idx].links || [])];
                            links[lIdx].url = e.target.value;
                            newProjects[idx].links = links;
                            updateProjects(newProjects);
                          }}
                        />
                        <button
                          onClick={() => {
                            const newProjects = [...data.projects];
                            newProjects[idx].links = (
                              newProjects[idx].links || []
                            ).filter((_, i) => i !== lIdx);
                            updateProjects(newProjects);
                          }}
                          className='p-2 text-slate-400 hover:text-red-500'
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 1. Roles (주요 업무 및 역할) */}
                <div className='space-y-3'>
                  <label className='text-xs font-bold text-slate-500 flex justify-between items-center'>
                    주요 업무 및 역할 (Roles)
                    <button
                      onClick={() => {
                        const newProjects = [...data.projects];
                        newProjects[idx].roles = [
                          ...(project.roles || []),
                          { title: '', description: '' },
                        ];
                        updateProjects(newProjects);
                      }}
                      className='text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1'
                    >
                      <Plus size={12} /> 추가
                    </button>
                  </label>
                  <div className='space-y-3'>
                    {(project.roles || []).map((role, rIdx) => (
                      <div
                        key={rIdx}
                        className='p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2'
                      >
                        <div className='flex justify-between items-center'>
                          <input
                            className='w-[90%] p-2 border border-slate-200 rounded text-sm font-bold bg-white focus:border-[var(--border-focus)] outline-none'
                            placeholder='업무 제목 (예: 실시간 채팅 시스템 구현)'
                            value={role.title}
                            onChange={(e) => {
                              const newProjects = [...data.projects];
                              const roles = [...newProjects[idx].roles];
                              roles[rIdx].title = e.target.value;
                              newProjects[idx].roles = roles;
                              updateProjects(newProjects);
                            }}
                          />
                          <button
                            onClick={() => {
                              const newProjects = [...data.projects];
                              newProjects[idx].roles = newProjects[
                                idx
                              ].roles.filter((_, i) => i !== rIdx);
                              updateProjects(newProjects);
                            }}
                            className='text-slate-400 hover:text-red-500'
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <textarea
                          className='w-full p-2 border border-slate-200 rounded focus:border-[var(--border-focus)] outline-none transition-all bg-white text-sm min-h-[60px] leading-relaxed resize-y'
                          placeholder='- 상세 내용을 입력하세요.&#13;&#10;- 줄바꿈 시 자동으로 글머리 기호가 적용됩니다.'
                          value={role.description}
                          onChange={(e) => {
                            const newProjects = [...data.projects];
                            const roles = [...newProjects[idx].roles];
                            roles[rIdx].description = e.target.value;
                            newProjects[idx].roles = roles;
                            updateProjects(newProjects);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Achievements (주요 성과) */}
                <div className='space-y-1'>
                  <label className='text-xs font-bold text-slate-500'>
                    주요 성과 (Achievements)
                  </label>
                  <textarea
                    className='w-full p-2 border rounded-md bg-white text-sm min-h-[80px]'
                    placeholder='프로젝트를 통해 달성한 주요 성과를 입력하세요. (줄바꿈하면 자동으로 리스트로 변환됩니다)'
                    value={project.achievements || ''}
                    onChange={(e) => {
                      const newProjects = [...data.projects];
                      newProjects[idx].achievements = e.target.value;
                      updateProjects(newProjects);
                    }}
                  />
                </div>

                {/* 3. Troubleshooting (트러블슈팅) */}
                <div className='space-y-3'>
                  <label className='text-xs font-bold text-slate-500 flex justify-between items-center'>
                    트러블슈팅 (Troubleshooting)
                    <button
                      onClick={() => {
                        const newProjects = [...data.projects];
                        newProjects[idx].troubleshooting = [
                          ...(project.troubleshooting || []),
                          { title: '', process: '', result: '' },
                        ];
                        updateProjects(newProjects);
                      }}
                      className='text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1'
                    >
                      <Plus size={12} /> 추가
                    </button>
                  </label>
                  <div className='space-y-3'>
                    {(project.troubleshooting || []).map((ts, tIdx) => (
                      <div
                        key={tIdx}
                        className='p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2'
                      >
                        <div className='flex justify-between items-center'>
                          <input
                            className='w-[90%] p-2 border border-slate-200 rounded text-sm font-bold bg-white focus:border-[var(--border-focus)] outline-none'
                            placeholder='이슈 제목 (예: 재고 차감 시 동시성 이슈)'
                            value={ts.title}
                            onChange={(e) => {
                              const newProjects = [...data.projects];
                              const troubleshooting = [
                                ...newProjects[idx].troubleshooting,
                              ];
                              troubleshooting[tIdx].title = e.target.value;
                              newProjects[idx].troubleshooting =
                                troubleshooting;
                              updateProjects(newProjects);
                            }}
                          />
                          <button
                            onClick={() => {
                              const newProjects = [...data.projects];
                              newProjects[idx].troubleshooting = newProjects[
                                idx
                              ].troubleshooting.filter((_, i) => i !== tIdx);
                              updateProjects(newProjects);
                            }}
                            className='text-slate-400 hover:text-red-500'
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <div className='grid grid-cols-1 gap-2'>
                          <textarea
                            className='w-full p-2 border border-slate-200 rounded focus:border-[var(--border-focus)] outline-none transition-all bg-white text-sm min-h-[60px] leading-relaxed resize-y'
                            placeholder='해결 과정 (분석 및 시도한 방법)'
                            value={ts.process}
                            onChange={(e) => {
                              const newProjects = [...data.projects];
                              const troubleshooting = [
                                ...newProjects[idx].troubleshooting,
                              ];
                              troubleshooting[tIdx].process = e.target.value;
                              newProjects[idx].troubleshooting =
                                troubleshooting;
                              updateProjects(newProjects);
                            }}
                          />
                          <textarea
                            className='w-full p-2 border border-slate-200 rounded focus:border-[var(--border-focus)] outline-none transition-all bg-white text-sm min-h-[60px] leading-relaxed resize-y'
                            placeholder='해결 결과 (최종 결과 및 성과)'
                            value={ts.result}
                            onChange={(e) => {
                              const newProjects = [...data.projects];
                              const troubleshooting = [
                                ...newProjects[idx].troubleshooting,
                              ];
                              troubleshooting[tIdx].result = e.target.value;
                              newProjects[idx].troubleshooting =
                                troubleshooting;
                              updateProjects(newProjects);
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={() => {
                const newProject = {
                  id: Date.now().toString(),
                  title: '새로운 프로젝트',
                  role: '',
                  techStack: '',
                  period: '',
                  type: '개인' as const,
                  teamSize: 1,
                  roles: [],
                  achievements: '',
                  troubleshooting: [],
                  links: [],
                };
                updateProjects([...data.projects, newProject]);
              }}
              className='w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed rounded-md text-slate-500 hover:bg-slate-50 transition-colors'
            >
              <Plus size={18} /> 새로운 프로젝트 추가
            </button>
          </div>
        )}
      </section>

      {/* Experience Section */}
      {/* Experience Section */}
      <section className='bg-white p-6 rounded-xl shadow-sm border border-slate-100'>
        <div
          className='flex justify-between items-center mb-6 cursor-pointer group'
          onClick={() => toggleSection('experience')}
        >
          <h2 className='text-lg font-bold text-slate-800 flex items-center gap-2'>
            <Briefcase className='w-5 h-5 text-cyan-600' />
            경력
          </h2>
          <ChevronDown
            className={`w-5 h-5 text-slate-400 transition-transform ${
              expandedSection === 'experience' ? 'rotate-180' : ''
            }`}
          />
        </div>
        {expandedSection === 'experience' && (
          <div className='space-y-6'>
            {data.workExperiences.map((exp, idx) => (
              <div
                key={exp.id}
                className='p-4 border rounded-lg bg-slate-50/50 space-y-4 relative group'
              >
                <button
                  onClick={() => {
                    updateWorkExperiences(
                      data.workExperiences.filter((e) => e.id !== exp.id),
                    );
                  }}
                  className='absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors'
                  title='경력 삭제'
                >
                  <Trash2 size={18} />
                </button>

                <div className='grid grid-cols-2 gap-4'>
                  <div className='space-y-1'>
                    <label className='text-xs font-bold text-[var(--text-secondary)]'>
                      회사명 <span className='text-[var(--error)]'>*</span>
                    </label>
                    <input
                      className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all bg-white'
                      value={exp.company}
                      onChange={(e) => {
                        const newExps = [...data.workExperiences];
                        newExps[idx].company = e.target.value;
                        updateWorkExperiences(newExps);
                      }}
                    />
                  </div>
                  <div className='space-y-1'>
                    <label className='text-xs font-bold text-slate-500'>
                      직무 (Position)
                    </label>
                    <input
                      className='w-full p-2 border rounded-md bg-white'
                      value={exp.position}
                      onChange={(e) => {
                        const newExps = [...data.workExperiences];
                        newExps[idx].position = e.target.value;
                        updateWorkExperiences(newExps);
                      }}
                    />
                  </div>
                </div>

                <div className='space-y-1'>
                  <label className='text-xs font-bold text-slate-500'>
                    재직 기간
                  </label>
                  <PeriodInput
                    value={exp.period}
                    onChange={(val) => {
                      const newExps = [...data.workExperiences];
                      newExps[idx].period = val;
                      updateWorkExperiences(newExps);
                    }}
                    isCurrent={exp.isCurrent}
                    onCurrentChange={(checked) => {
                      const newExps = [...data.workExperiences];
                      newExps[idx].isCurrent = checked;
                      updateWorkExperiences(newExps);
                    }}
                    label=''
                    currentText='재직 중'
                    checkboxLabel='현재 재직중'
                  />
                </div>

                <div className='space-y-1'>
                  <label className='text-xs font-bold text-slate-500'>
                    사용 기술 (Tech Stack)
                  </label>
                  <input
                    className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all bg-white'
                    placeholder='Node.js, Express, PostgreSQL'
                    value={exp.techStack || ''}
                    onChange={(e) => {
                      const newExps = [...data.workExperiences];
                      newExps[idx].techStack = e.target.value;
                      updateWorkExperiences(newExps);
                    }}
                  />
                </div>

                <div className='space-y-1'>
                  <label className='text-xs font-bold text-slate-500'>
                    간단 소개 (Sub Description)
                  </label>
                  <textarea
                    className='w-full p-2 border rounded-md bg-white text-sm min-h-[60px]'
                    placeholder='해당 경력에 대한 한 줄 요약 혹은 핵심 기여를 입력하세요.'
                    value={exp.subDescription || ''}
                    onChange={(e) => {
                      const newExps = [...data.workExperiences];
                      newExps[idx].subDescription = e.target.value;
                      updateWorkExperiences(newExps);
                    }}
                  />
                </div>

                {/* Roles */}
                <div className='space-y-3'>
                  <label className='text-xs font-bold text-slate-500 flex justify-between items-center'>
                    주요 업무 (Roles)
                    <button
                      onClick={() => {
                        const newExps = [...data.workExperiences];
                        newExps[idx].roles = [
                          ...(exp.roles || []),
                          { title: '', description: '' },
                        ];
                        updateWorkExperiences(newExps);
                      }}
                      className='text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1'
                    >
                      <Plus size={12} /> 추가
                    </button>
                  </label>
                  <div className='space-y-3'>
                    {(exp.roles || []).map((role, rIdx) => (
                      <div
                        key={rIdx}
                        className='p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2'
                      >
                        <div className='flex justify-between items-center'>
                          <input
                            className='w-[90%] p-2 border border-slate-200 rounded text-sm font-bold bg-white focus:border-[var(--border-focus)] outline-none'
                            placeholder='업무 제목'
                            value={role.title}
                            onChange={(e) => {
                              const newExps = [...data.workExperiences];
                              const roles = [...newExps[idx].roles];
                              roles[rIdx].title = e.target.value;
                              newExps[idx].roles = roles;
                              updateWorkExperiences(newExps);
                            }}
                          />
                          <button
                            onClick={() => {
                              const newExps = [...data.workExperiences];
                              newExps[idx].roles = newExps[idx].roles.filter(
                                (_, i) => i !== rIdx,
                              );
                              updateWorkExperiences(newExps);
                            }}
                            className='text-slate-400 hover:text-red-500'
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <textarea
                          className='w-full p-2 border border-slate-200 rounded focus:border-[var(--border-focus)] outline-none transition-all bg-white text-sm min-h-[60px] leading-relaxed resize-y'
                          placeholder='- 상세 업무 내용을 입력하세요.'
                          value={role.description}
                          onChange={(e) => {
                            const newExps = [...data.workExperiences];
                            const roles = [...newExps[idx].roles];
                            roles[rIdx].description = e.target.value;
                            newExps[idx].roles = roles;
                            updateWorkExperiences(newExps);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div className='space-y-1'>
                  <label className='text-xs font-bold text-slate-500'>
                    주요 성과 (Achievements)
                  </label>
                  <textarea
                    className='w-full p-2 border rounded-md bg-white text-sm min-h-[80px]'
                    placeholder='주요 성과를 입력하세요.'
                    value={exp.achievements || ''}
                    onChange={(e) => {
                      const newExps = [...data.workExperiences];
                      newExps[idx].achievements = e.target.value;
                      updateWorkExperiences(newExps);
                    }}
                  />
                </div>
              </div>
            ))}

            <button
              onClick={() => {
                const newExp = {
                  id: Date.now().toString(),
                  company: '새로운 회사',
                  position: '',
                  period: '',
                  isCurrent: false,
                  subDescription: '',
                  techStack: '',
                  roles: [],
                  achievements: '',
                };
                updateWorkExperiences([...data.workExperiences, newExp]);
              }}
              className='w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed rounded-md text-slate-500 hover:bg-slate-50 transition-colors'
            >
              <Plus size={18} /> 경력 추가
            </button>
          </div>
        )}
      </section>

      {/* Education Section */}
      <section className='bg-white p-6 rounded-xl shadow-sm border border-slate-100'>
        <div
          className='flex justify-between items-center mb-6 cursor-pointer group'
          onClick={() => toggleSection('education')}
        >
          <h2 className='text-lg font-bold text-slate-800 flex items-center gap-2'>
            <GraduationCap className='w-5 h-5 text-indigo-600' />
            학력 및 활동
          </h2>
          <ChevronDown
            className={`w-5 h-5 text-slate-400 transition-transform ${
              expandedSection === 'education' ? 'rotate-180' : ''
            }`}
          />
        </div>
        {expandedSection === 'education' && (
          <div className='space-y-6'>
            {data.educations.map((edu, idx) => (
              <div
                key={edu.id}
                className='p-4 border rounded-lg bg-slate-50/50 space-y-4 relative group'
              >
                <button
                  onClick={() => {
                    updateEducations(
                      data.educations.filter((e) => e.id !== edu.id),
                    );
                  }}
                  className='absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors'
                  title='항목 삭제'
                >
                  <Trash2 size={18} />
                </button>

                <div className='space-y-1'>
                  <label className='text-xs font-bold text-[var(--text-secondary)]'>
                    학교/기관명 (Organization){' '}
                    <span className='text-[var(--error)]'>*</span>
                  </label>
                  <input
                    className='w-full p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--border-focus)] focus:ring-1 focus:ring-[var(--border-focus)] outline-none transition-all bg-white'
                    placeholder='예: OO대학교, 스파르타 코딩클럽'
                    value={edu.organization}
                    onChange={(e) => {
                      const newEdus = [...data.educations];
                      newEdus[idx].organization = e.target.value;
                      updateEducations(newEdus);
                    }}
                  />
                </div>

                <div className='grid grid-cols-2 gap-4'>
                  <div className='space-y-1'>
                    <label className='text-xs font-bold text-slate-500'>
                      전공/과정 (Major/Track)
                    </label>
                    <input
                      className='w-full p-2 border rounded-md bg-white'
                      placeholder='예: 컴퓨터공학과, Node.js 트랙'
                      value={edu.major}
                      onChange={(e) => {
                        const newEdus = [...data.educations];
                        newEdus[idx].major = e.target.value;
                        updateEducations(newEdus);
                      }}
                    />
                  </div>
                  <div className='space-y-1'>
                    <label className='text-xs font-bold text-slate-500'>
                      기간 (Period)
                    </label>
                    <PeriodInput
                      value={edu.period}
                      onChange={(val) => {
                        const newEdus = [...data.educations];
                        newEdus[idx].period = val;
                        updateEducations(newEdus);
                      }}
                      isCurrent={edu.isCurrent}
                      onCurrentChange={(checked) => {
                        const newEdus = [...data.educations];
                        newEdus[idx].isCurrent = checked;
                        updateEducations(newEdus);
                      }}
                      label=''
                      currentText='진행 중'
                      checkboxLabel='현재 진행중'
                    />
                  </div>
                </div>

                <div className='space-y-1'>
                  <label className='text-xs font-bold text-slate-500'>
                    상세 내용 (활동 및 성과)
                  </label>
                  <textarea
                    className='w-full p-2 border rounded-md bg-white text-sm min-h-[80px]'
                    placeholder='주요 수강 과목, 수상 내역, 동아리 활동 등을 입력하세요.'
                    value={edu.description || ''}
                    onChange={(e) => {
                      const newEdus = [...data.educations];
                      newEdus[idx].description = e.target.value;
                      updateEducations(newEdus);
                    }}
                  />
                </div>
              </div>
            ))}

            <button
              onClick={() => {
                const newEdu = {
                  id: Date.now().toString(),
                  organization: '새로운 항목',
                  major: '',
                  period: '',
                  description: '',
                };
                updateEducations([...data.educations, newEdu]);
              }}
              className='w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed rounded-md text-slate-500 hover:bg-slate-50 transition-colors'
            >
              <Plus size={18} /> 항목 추가
            </button>
          </div>
        )}
      </section>

      <p className='text-center text-xs text-slate-400 pb-4'>
        모든 데이터는 실시간으로 미리보기에 반영됩니다.
      </p>
    </div>
  );
}
