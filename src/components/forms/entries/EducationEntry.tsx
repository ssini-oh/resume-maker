import React from 'react';
import { Trash2 } from 'lucide-react';
import { Education } from '@/store/useResumeStore';
import FormInput from '@/components/ui/FormInput';
import FormTextarea from '@/components/ui/FormTextarea';
import PeriodInput from '@/components/ui/PeriodInput';

interface EducationEntryProps {
  education: Education;
  onUpdate: (updatedEdu: Education) => void;
  onDelete: () => void;
}

export default function EducationEntry({
  education,
  onUpdate,
  onDelete,
}: EducationEntryProps) {
  return (
    <div className='p-6 border border-slate-200 rounded-lg bg-slate-50/30 space-y-6 relative group hover:border-blue-200 hover:shadow-sm transition-all'>
      <button
        onClick={onDelete}
        className='absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors p-1'
        title='항목 삭제'
      >
        <Trash2 size={16} />
      </button>

      <FormInput
        label='학교/기관명 (Organization)'
        value={education.organization}
        onChange={(e) =>
          onUpdate({ ...education, organization: e.target.value })
        }
        required
      />

      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <FormInput
          label='전공/과정 (Major/Track)'
          value={education.major}
          onChange={(e) => onUpdate({ ...education, major: e.target.value })}
        />
        <PeriodInput
          value={education.period}
          onChange={(val) => onUpdate({ ...education, period: val })}
          isCurrent={education.isCurrent}
          onCurrentChange={(checked) =>
            onUpdate({ ...education, isCurrent: checked })
          }
          currentText='진행 중'
          checkboxLabel='현재 진행중'
          label='수학 기간'
        />
      </div>

      <FormTextarea
        label='활동 내용 (Description)'
        value={education.description || ''}
        onChange={(e) =>
          onUpdate({ ...education, description: e.target.value })
        }
        placeholder='- 주요 활동 내용이나 성취를 입력하세요.'
        rows={3}
      />
    </div>
  );
}
