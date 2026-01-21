'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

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

  return (
    <div className='max-w-2xl mx-auto space-y-6 p-6 bg-white shadow-sm rounded-xl overflow-y-auto max-h-[calc(100vh-100px)]'>
      {/* Personal Info */}
      <section className='border rounded-lg overflow-hidden'>
        <button
          onClick={() => toggleSection('personal')}
          className='w-full flex justify-between items-center p-4 bg-slate-50 font-bold text-slate-700'
        >
          기본 정보
          {expandedSection === 'personal' ? (
            <ChevronUp size={20} />
          ) : (
            <ChevronDown size={20} />
          )}
        </button>
        {expandedSection === 'personal' && (
          <div className='p-4 space-y-4'>
            <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-1'>
                <label className='text-xs font-bold text-slate-500'>이름</label>
                <input
                  className='w-full p-2 border rounded-md'
                  value={data.personalInfo.name}
                  onChange={(e) => updatePersonalInfo({ name: e.target.value })}
                />
              </div>
              <div className='space-y-1'>
                <label className='text-xs font-bold text-slate-500'>직무</label>
                <input
                  className='w-full p-2 border rounded-md'
                  value={data.personalInfo.role}
                  onChange={(e) => updatePersonalInfo({ role: e.target.value })}
                />
              </div>
            </div>
            <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-1'>
                <label className='text-xs font-bold text-slate-500'>
                  이메일
                </label>
                <input
                  className='w-full p-2 border rounded-md'
                  value={data.personalInfo.email}
                  onChange={(e) =>
                    updatePersonalInfo({ email: e.target.value })
                  }
                />
              </div>
              <div className='space-y-1'>
                <label className='text-xs font-bold text-slate-500'>
                  연락처
                </label>
                <input
                  className='w-full p-2 border rounded-md'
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
                  <label className='text-xs font-bold text-slate-500'>
                    GitHub
                  </label>
                  <div className='flex gap-2'>
                    <input
                      className='w-full p-2 border rounded-md'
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
                  <label className='text-xs font-bold text-slate-500'>
                    Portfolio
                  </label>
                  <div className='flex gap-2'>
                    <input
                      className='w-full p-2 border rounded-md'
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
                  className='flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-lg transition-colors'
                >
                  <Plus size={14} /> GitHub 추가하기
                </button>
              )}
              {data.personalInfo.portfolio === undefined && (
                <button
                  onClick={() => updatePersonalInfo({ portfolio: '' })}
                  className='flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-lg transition-colors'
                >
                  <Plus size={14} /> 포트폴리오 추가하기
                </button>
              )}
            </div>
            <div className='space-y-1'>
              <label className='text-xs font-bold text-slate-500'>
                자기소개
              </label>
              <textarea
                className='w-full p-2 border rounded-md h-24'
                value={data.personalInfo.summary}
                onChange={(e) =>
                  updatePersonalInfo({ summary: e.target.value })
                }
              />
            </div>
          </div>
        )}
      </section>

      {/* Tech Stack */}
      <section className='border rounded-lg overflow-hidden'>
        <button
          onClick={() => toggleSection('tech')}
          className='w-full flex justify-between items-center p-4 bg-slate-50 font-bold text-slate-700'
        >
          기술 스택
          {expandedSection === 'tech' ? (
            <ChevronUp size={20} />
          ) : (
            <ChevronDown size={20} />
          )}
        </button>
        {expandedSection === 'tech' && (
          <div className='p-4 space-y-4'>
            {data.techStacks.map((stack, idx) => (
              <div
                key={idx}
                className='space-y-2 border-b pb-4 last:border-0 last:pb-0'
              >
                <div className='flex justify-between items-center'>
                  <input
                    className='font-bold text-slate-700 border-none bg-transparent focus:ring-0'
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
                  className='w-full p-2 border rounded-md text-sm'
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
      <section className='border rounded-lg overflow-hidden'>
        <button
          onClick={() => toggleSection('project')}
          className='w-full flex justify-between items-center p-4 bg-slate-50 font-bold text-slate-700'
        >
          프로젝트
          {expandedSection === 'project' ? (
            <ChevronUp size={20} />
          ) : (
            <ChevronDown size={20} />
          )}
        </button>
        {expandedSection === 'project' && (
          <div className='p-4 space-y-6'>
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
                    <label className='text-xs font-bold text-slate-500'>
                      프로젝트명
                    </label>
                    <input
                      className='w-full p-2 border rounded-md bg-white'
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
                    <input
                      className='w-full p-2 border rounded-md bg-white'
                      placeholder='2024.01 - 2024.03'
                      value={project.period}
                      onChange={(e) => {
                        const newProjects = [...data.projects];
                        newProjects[idx].period = e.target.value;
                        updateProjects(newProjects);
                      }}
                    />
                  </div>
                  <div className='space-y-1'>
                    <label className='text-xs font-bold text-slate-500'>
                      사용 기술 (Tech Stack)
                    </label>
                    <input
                      className='w-full p-2 border rounded-md bg-white'
                      placeholder='React, Next.js, Tailwind CSS'
                      value={project.techStack}
                      onChange={(e) => {
                        const newProjects = [...data.projects];
                        newProjects[idx].techStack = e.target.value;
                        updateProjects(newProjects);
                      }}
                    />
                  </div>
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
                        <input
                          className='w-1/3 p-2 border rounded-md bg-white text-sm'
                          placeholder='레이블 (예: GitHub)'
                          value={link.label}
                          onChange={(e) => {
                            const newProjects = [...data.projects];
                            const links = [...(newProjects[idx].links || [])];
                            links[lIdx].label = e.target.value;
                            newProjects[idx].links = links;
                            updateProjects(newProjects);
                          }}
                        />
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

                {/* Project Descriptions (Bullet points) */}
                <div className='space-y-2'>
                  <label className='text-xs font-bold text-slate-500 flex justify-between items-center'>
                    상세 설명 (성과 및 핵심 기능)
                    <button
                      onClick={() => {
                        const newProjects = [...data.projects];
                        newProjects[idx].description = [
                          ...project.description,
                          '',
                        ];
                        updateProjects(newProjects);
                      }}
                      className='text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1'
                    >
                      <Plus size={12} /> 추가
                    </button>
                  </label>
                  <div className='space-y-2'>
                    {project.description.map((desc, dIdx) => (
                      <div key={dIdx} className='flex gap-2 items-start'>
                        <textarea
                          className='w-full p-2 border rounded-md bg-white text-sm min-h-[60px]'
                          placeholder='작업 내용 및 성과를 입력하세요.'
                          value={desc}
                          onChange={(e) => {
                            const newProjects = [...data.projects];
                            const descriptions = [
                              ...newProjects[idx].description,
                            ];
                            descriptions[dIdx] = e.target.value;
                            newProjects[idx].description = descriptions;
                            updateProjects(newProjects);
                          }}
                        />
                        <button
                          onClick={() => {
                            const newProjects = [...data.projects];
                            newProjects[idx].description = newProjects[
                              idx
                            ].description.filter((_, i) => i !== dIdx);
                            updateProjects(newProjects);
                          }}
                          className='p-2 text-slate-400 hover:text-red-500 mt-1'
                        >
                          <Trash2 size={14} />
                        </button>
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
                  description: [''],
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
      <section className='border rounded-lg overflow-hidden'>
        <button
          onClick={() => toggleSection('experience')}
          className='w-full flex justify-between items-center p-4 bg-slate-50 font-bold text-slate-700'
        >
          경력
          {expandedSection === 'experience' ? (
            <ChevronUp size={20} />
          ) : (
            <ChevronDown size={20} />
          )}
        </button>
        {expandedSection === 'experience' && (
          <div className='p-4 text-center text-sm text-slate-400'>
            경력 섹션은 곧 구현될 예정입니다.
          </div>
        )}
      </section>

      {/* Education Section */}
      <section className='border rounded-lg overflow-hidden'>
        <button
          onClick={() => toggleSection('education')}
          className='w-full flex justify-between items-center p-4 bg-slate-50 font-bold text-slate-700'
        >
          학력
          {expandedSection === 'education' ? (
            <ChevronUp size={20} />
          ) : (
            <ChevronDown size={20} />
          )}
        </button>
        {expandedSection === 'education' && (
          <div className='p-4 text-center text-sm text-slate-400'>
            학력 섹션은 곧 구현될 예정입니다.
          </div>
        )}
      </section>

      <p className='text-center text-xs text-slate-400 pb-4'>
        모든 데이터는 실시간으로 미리보기에 반영됩니다.
      </p>
    </div>
  );
}
