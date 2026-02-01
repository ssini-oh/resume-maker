import { Briefcase, Plus } from 'lucide-react';
import React from 'react';
import { useResumeStore, Experience } from '@/store/useResumeStore';
import FormSection from '@/components/ui/FormSection';
import ExperienceEntry from './entries/ExperienceEntry';

interface ExperienceFormProps {
  isExpanded: boolean;
  onToggle: () => void;
  dragHandle?: React.ReactNode;
  onRemove?: () => void;
}

export default function ExperienceForm({
  isExpanded,
  onToggle,
  dragHandle,
  onRemove,
}: ExperienceFormProps) {
  const { data, updateWorkExperiences } = useResumeStore();
  const { workExperiences } = data;

  const handleUpdate = (idx: number, updatedExp: Experience) => {
    const newExps = [...workExperiences];
    newExps[idx] = updatedExp;
    updateWorkExperiences(newExps);
  };

  const handleDelete = (idx: number) => {
    updateWorkExperiences(workExperiences.filter((_, i) => i !== idx));
  };

  const handleAdd = () => {
    const newExp: Experience = {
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
    updateWorkExperiences([...workExperiences, newExp]);
  };

  return (
    <FormSection
      title='경력 (Work Experience)'
      icon={<Briefcase className='w-5 h-5' />}
      isExpanded={isExpanded}
      onToggle={onToggle}
      dragHandle={dragHandle}
      onRemove={onRemove}
    >
      <div className='space-y-6'>
        {workExperiences.map((exp, idx) => (
          <ExperienceEntry
            key={exp.id}
            experience={exp}
            onUpdate={(e) => handleUpdate(idx, e)}
            onDelete={() => handleDelete(idx)}
          />
        ))}

        <button
          onClick={handleAdd}
          className='w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 hover:border-blue-300 hover:text-blue-500 transition-all font-medium text-sm'
        >
          <Plus size={16} /> 경력 추가
        </button>
      </div>
    </FormSection>
  );
}
