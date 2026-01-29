import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Experience } from '@/store/useResumeStore';
import FormInput from '@/components/ui/FormInput';
import FormTextarea from '@/components/ui/FormTextarea';
import PeriodInput from '@/components/ui/PeriodInput';

interface ExperienceEntryProps {
  experience: Experience;
  onUpdate: (updatedExp: Experience) => void;
  onDelete: () => void;
}

export default function ExperienceEntry({
  experience,
  onUpdate,
  onDelete,
}: ExperienceEntryProps) {
  const updateRole = (
    idx: number,
    field: 'title' | 'description',
    val: string,
  ) => {
    const newRoles = [...(experience.roles || [])];
    newRoles[idx] = { ...newRoles[idx], [field]: val };
    onUpdate({ ...experience, roles: newRoles });
  };

  return (
    <div className='p-6 border border-slate-200 rounded-lg bg-slate-50/30 space-y-6 relative group hover:border-blue-200 hover:shadow-sm transition-all'>
      <button
        onClick={onDelete}
        className='absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors p-1'
        title='경력 삭제'
      >
        <Trash2 size={16} />
      </button>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <FormInput
          label='회사명 (Company)'
          value={experience.company}
          onChange={(e) => onUpdate({ ...experience, company: e.target.value })}
          required
        />
        <FormInput
          label='직무 (Position)'
          value={experience.position}
          onChange={(e) =>
            onUpdate({ ...experience, position: e.target.value })
          }
        />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <PeriodInput
          value={experience.period}
          onChange={(val) => onUpdate({ ...experience, period: val })}
          isCurrent={experience.isCurrent}
          onCurrentChange={(checked) =>
            onUpdate({ ...experience, isCurrent: checked })
          }
          currentText='재직 중'
          checkboxLabel='현재 재직중'
          label='재직 기간'
        />
        <FormInput
          label='사용 기술 (Tech Stack)'
          value={experience.techStack || ''}
          onChange={(e) =>
            onUpdate({ ...experience, techStack: e.target.value })
          }
          placeholder='Node.js, AWS, Kubernetes...'
        />
      </div>

      <FormTextarea
        label='간단 소개 (Sub Description)'
        value={experience.subDescription || ''}
        onChange={(e) =>
          onUpdate({ ...experience, subDescription: e.target.value })
        }
        placeholder='회사나 팀에 대한 간단한 소개'
        rows={2}
      />

      {/* Roles */}
      <div className='space-y-3'>
        <div className='flex justify-between items-center border-b border-slate-100 pb-2'>
          <label className='text-xs font-bold text-slate-500 uppercase tracking-wide'>
            주요 업무 (Roles)
          </label>
          <button
            onClick={() =>
              onUpdate({
                ...experience,
                roles: [
                  ...(experience.roles || []),
                  { title: '', description: '' },
                ],
              })
            }
            className='text-xs flex items-center gap-1 text-blue-600 hover:text-blue-700 font-bold'
          >
            <Plus size={12} /> 추가
          </button>
        </div>
        <div className='space-y-4'>
          {experience.roles?.map((role, idx) => (
            <div
              key={idx}
              className='p-4 bg-white border border-slate-200 rounded-lg space-y-3'
            >
              <div className='flex justify-between items-start'>
                <input
                  className='flex-1 font-bold text-sm bg-transparent outline-none border-b border-transparent focus:border-blue-300 transition-colors pb-1'
                  placeholder='업무 제목 (예: 로그 수집 시스템 개발)'
                  value={role.title}
                  onChange={(e) => updateRole(idx, 'title', e.target.value)}
                />
                <button
                  onClick={() =>
                    onUpdate({
                      ...experience,
                      roles: experience.roles?.filter((_, i) => i !== idx),
                    })
                  }
                  className='text-slate-400 hover:text-red-500 ml-2'
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <textarea
                className='w-full p-2.5 text-sm bg-slate-50 border-0 rounded-lg resize-y outline-none focus:ring-1 focus:ring-blue-200 transition-all'
                rows={3}
                placeholder='- 상세 업무 내용을 입력하세요.'
                value={role.description}
                onChange={(e) => updateRole(idx, 'description', e.target.value)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <FormTextarea
        label='주요 성과 (Achievements)'
        value={experience.achievements}
        onChange={(e) =>
          onUpdate({ ...experience, achievements: e.target.value })
        }
        placeholder='- 성과 내용을 입력하세요.'
        rows={3}
      />
    </div>
  );
}
