import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Project } from '@/store/useResumeStore';
import FormInput from '@/components/ui/FormInput';
import FormTextarea from '@/components/ui/FormTextarea';
import PeriodInput from '@/components/ui/PeriodInput';

interface ProjectEntryProps {
  project: Project;
  onUpdate: (updatedProject: Project) => void;
  onDelete: () => void;
}

export default function ProjectEntry({
  project,
  onUpdate,
  onDelete,
}: ProjectEntryProps) {
  // Helpers for nested arrays
  const updateLink = (idx: number, field: 'label' | 'url', val: string) => {
    const newLinks = [...(project.links || [])];
    newLinks[idx] = { ...newLinks[idx], [field]: val };
    onUpdate({ ...project, links: newLinks });
  };

  const updateRole = (
    idx: number,
    field: 'title' | 'description',
    val: string,
  ) => {
    const newRoles = [...(project.roles || [])];
    newRoles[idx] = { ...newRoles[idx], [field]: val };
    onUpdate({ ...project, roles: newRoles });
  };

  const updateTroubleshooting = (
    idx: number,
    field: 'title' | 'situation' | 'task' | 'action' | 'result',
    val: string,
  ) => {
    const newTS = [...(project.troubleshooting || [])];
    newTS[idx] = { ...newTS[idx], [field]: val };
    onUpdate({ ...project, troubleshooting: newTS });
  };

  return (
    <div className='p-6 border border-slate-200 rounded-lg bg-slate-50/30 space-y-6 relative group hover:border-blue-200 hover:shadow-sm transition-all'>
      <button
        onClick={onDelete}
        className='absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors p-1'
        title='프로젝트 삭제'
      >
        <Trash2 size={16} />
      </button>

      {/* Header Fields */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <FormInput
          label='프로젝트명 (Title)'
          value={project.title}
          onChange={(e) => onUpdate({ ...project, title: e.target.value })}
          required
        />
        <FormInput
          label='역할 (Role)'
          value={project.role}
          onChange={(e) => onUpdate({ ...project, role: e.target.value })}
          placeholder='Frontend Lead, 1인 개발 등'
        />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <PeriodInput
          value={project.period}
          onChange={(val) => onUpdate({ ...project, period: val })}
          isCurrent={project.isCurrent}
          onCurrentChange={(checked) =>
            onUpdate({ ...project, isCurrent: checked })
          }
          currentText='진행 중'
          checkboxLabel='현재 진행중'
          label='진행 기간'
        />

        <div className='space-y-1.5'>
          <label className='block text-xs font-bold text-slate-500 uppercase tracking-wide'>
            프로젝트 유형
          </label>
          <div className='flex gap-3'>
            <select
              className='flex-1 p-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:border-blue-500 outline-none'
              value={project.type || '개인'}
              onChange={(e) =>
                onUpdate({ ...project, type: e.target.value as '개인' | '팀' })
              }
            >
              <option value='개인'>개인 프로젝트</option>
              <option value='팀'>팀 프로젝트</option>
            </select>
            {project.type === '팀' && (
              <div className='flex items-center gap-2 w-1/3'>
                <input
                  type='number'
                  className='w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white outline-none focus:border-blue-500'
                  placeholder='인원'
                  value={project.teamSize || ''}
                  onChange={(e) =>
                    onUpdate({
                      ...project,
                      teamSize: parseInt(e.target.value) || 0,
                    })
                  }
                />
                <span className='text-xs text-slate-500 whitespace-nowrap'>
                  명
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <FormInput
        label='사용 기술 (Tech Stack)'
        value={project.techStack}
        onChange={(e) => onUpdate({ ...project, techStack: e.target.value })}
        placeholder='React, Next.js, Tailwind CSS...'
      />

      <FormTextarea
        label='프로젝트 설명 (Summary)'
        value={project.summary || ''}
        onChange={(e) => onUpdate({ ...project, summary: e.target.value })}
        placeholder='프로젝트의 목적과 주요 기능을 한눈에 알 수 있게 요약해 주세요.'
      />

      {/* Links */}
      <div className='space-y-3'>
        <div className='flex justify-between items-center border-b border-slate-100 pb-2'>
          <label className='text-xs font-bold text-slate-500 uppercase tracking-wide'>
            관련 링크
          </label>
          <button
            onClick={() =>
              onUpdate({
                ...project,
                links: [...(project.links || []), { label: 'GitHub', url: '' }],
              })
            }
            className='text-xs flex items-center gap-1 text-blue-600 hover:text-blue-700 font-bold'
          >
            <Plus size={12} /> 추가
          </button>
        </div>
        <div className='space-y-2'>
          {project.links?.map((link, idx) => (
            <div key={idx} className='flex gap-2 items-center'>
              <select
                className='w-[120px] p-2 text-sm border border-slate-200 rounded-lg bg-white'
                value={
                  ['GitHub', 'Portfolio', 'Demo'].includes(link.label)
                    ? link.label
                    : 'custom'
                }
                onChange={(e) => {
                  const val = e.target.value;
                  updateLink(idx, 'label', val === 'custom' ? '' : val);
                }}
              >
                <option value='GitHub'>GitHub</option>
                <option value='Portfolio'>Portfolio</option>
                <option value='Demo'>Demo</option>
                <option value='custom'>직접 입력</option>
              </select>
              {!['GitHub', 'Portfolio', 'Demo'].includes(link.label) && (
                <input
                  className='w-[120px] p-2 text-sm border border-slate-200 rounded-lg'
                  placeholder='Label'
                  value={link.label}
                  onChange={(e) => updateLink(idx, 'label', e.target.value)}
                />
              )}
              <input
                className='flex-1 p-2 text-sm border border-slate-200 rounded-lg'
                placeholder='URL'
                value={link.url}
                onChange={(e) => updateLink(idx, 'url', e.target.value)}
              />
              <button
                onClick={() =>
                  onUpdate({
                    ...project,
                    links: project.links?.filter((_, i) => i !== idx),
                  })
                }
                className='text-slate-400 hover:text-red-500'
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Roles & Responsibilities */}
      <div className='space-y-3 w-full'>
        <div className='flex justify-between items-center border-b border-slate-100 pb-2 w-full'>
          <label className='text-xs font-bold text-slate-500 uppercase tracking-wide'>
            주요 업무 (Roles)
          </label>
          <button
            onClick={() =>
              onUpdate({
                ...project,
                roles: [
                  ...(project.roles || []),
                  { title: '', description: '' },
                ],
              })
            }
            className='text-xs flex items-center gap-1 text-blue-600 hover:text-blue-700 font-bold'
          >
            <Plus size={12} /> 추가
          </button>
        </div>
        <div className='space-y-4 w-full'>
          {project.roles?.map((role, idx) => (
            <div
              key={idx}
              className='p-4 bg-white border border-slate-200 rounded-lg space-y-4 w-full shadow-sm'
            >
              <div className='flex justify-between items-start border-b border-slate-50 pb-2'>
                <input
                  className='flex-1 font-bold text-sm bg-transparent outline-none border-b border-transparent focus:border-blue-300 transition-colors pb-1'
                  placeholder='이곳에 업무 제목 입력 (예: 사용자 인증 로직 구현)'
                  value={role.title}
                  onChange={(e) => updateRole(idx, 'title', e.target.value)}
                />
                <button
                  onClick={() =>
                    onUpdate({
                      ...project,
                      roles: project.roles?.filter((_, i) => i !== idx),
                    })
                  }
                  className='text-slate-400 hover:text-red-500 ml-2 p-1 hover:bg-red-50 rounded transition-colors'
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <FormTextarea
                placeholder='상세 구현 내용이나 기여도를 입력하세요.'
                value={role.description}
                onChange={(e) => updateRole(idx, 'description', e.target.value)}
                className='bg-slate-50 border-0 focus:ring-1'
                rows={2}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <FormTextarea
        label='주요 성과 (Achievements)'
        value={project.achievements}
        onChange={(e) => onUpdate({ ...project, achievements: e.target.value })}
        placeholder='- 성과 1&#13;&#10;- 성과 2'
        rows={3}
      />

      {/* Troubleshooting */}
      <div className='space-y-3 w-full'>
        <div className='flex justify-between items-center border-b border-slate-100 pb-2'>
          <label className='text-xs font-bold text-slate-500 uppercase tracking-wide'>
            트러블슈팅 (Troubleshooting - STAR 기법)
          </label>
          <button
            onClick={() =>
              onUpdate({
                ...project,
                troubleshooting: [
                  ...(project.troubleshooting || []),
                  {
                    title: '',
                    situation: '',
                    task: '',
                    action: '',
                    result: '',
                  },
                ],
              })
            }
            className='text-xs flex items-center gap-1 text-blue-600 hover:text-blue-700 font-bold'
          >
            <Plus size={12} /> 추가
          </button>
        </div>
        <div className='space-y-5 w-full'>
          {project.troubleshooting?.map((ts, idx) => (
            <div
              key={idx}
              className='p-5 bg-white border border-slate-200 rounded-xl space-y-4 shadow-sm relative group/ts w-full'
            >
              <div className='flex justify-between items-center border-b border-slate-50 pb-3'>
                <input
                  className='flex-1 font-bold text-base bg-transparent outline-none border-b border-transparent focus:border-blue-400 transition-colors'
                  placeholder='해결한 문제 제목 (예: 대규모 트래픽 시 DB 병목 현상 해결)'
                  value={ts.title}
                  onChange={(e) =>
                    updateTroubleshooting(idx, 'title', e.target.value)
                  }
                />
                <button
                  onClick={() =>
                    onUpdate({
                      ...project,
                      troubleshooting: project.troubleshooting?.filter(
                        (_, i) => i !== idx,
                      ),
                    })
                  }
                  className='text-slate-300 hover:text-red-500 ml-3 transition-colors p-1 hover:bg-red-50 rounded'
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className='grid grid-cols-1 gap-5 w-full'>
                <FormTextarea
                  label='Situation (상황)'
                  icon={
                    <span className='w-5 h-5 flex items-center justify-center bg-slate-100 text-[10px] font-black rounded text-slate-500'>
                      S
                    </span>
                  }
                  placeholder='문제 발생 당시의 배경과 상황을 설명해 주세요.'
                  value={ts.situation}
                  onChange={(e) =>
                    updateTroubleshooting(idx, 'situation', e.target.value)
                  }
                  className='bg-slate-50 border-0 focus:ring-1'
                  rows={2}
                />

                <FormTextarea
                  label='Task (과제)'
                  icon={
                    <span className='w-5 h-5 flex items-center justify-center bg-blue-50 text-[10px] font-black rounded text-blue-500'>
                      T
                    </span>
                  }
                  placeholder='해결해야 했던 구체적인 목표나 어려움을 입력하세요.'
                  value={ts.task}
                  onChange={(e) =>
                    updateTroubleshooting(idx, 'task', e.target.value)
                  }
                  className='bg-blue-50/20 border-0 focus:ring-1'
                  rows={2}
                />

                <FormTextarea
                  label='Action (행동)'
                  icon={
                    <span className='w-5 h-5 flex items-center justify-center bg-orange-50 text-[10px] font-black rounded text-orange-500'>
                      A
                    </span>
                  }
                  placeholder='문제를 해결하기 위해 어떤 노력을 하셨나요? (구체적인 기술적 시도 등)'
                  value={ts.action}
                  onChange={(e) =>
                    updateTroubleshooting(idx, 'action', e.target.value)
                  }
                  className='bg-orange-50/20 border-0 focus:ring-1'
                  rows={3}
                />

                <FormTextarea
                  label='Result (결과)'
                  icon={
                    <span className='w-5 h-5 flex items-center justify-center bg-green-50 text-[10px] font-black rounded text-green-500'>
                      R
                    </span>
                  }
                  placeholder='결과는 어떠했나요? (성능 개선 수치 등 정량적 성과 권장)'
                  value={ts.result}
                  onChange={(e) =>
                    updateTroubleshooting(idx, 'result', e.target.value)
                  }
                  className='bg-green-50/20 border-0 focus:ring-1'
                  rows={2}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
