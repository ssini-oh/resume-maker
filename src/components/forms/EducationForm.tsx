import { GraduationCap, Plus } from 'lucide-react';
import React from 'react';
import { useResumeStore, Education } from '@/store/useResumeStore';
import FormSection from '@/components/ui/FormSection';
import EducationEntry from './entries/EducationEntry';

interface EducationFormProps {
  isExpanded: boolean;
  onToggle: () => void;
  dragHandle?: React.ReactNode;
  onRemove?: () => void;
}

export default function EducationForm({
  isExpanded,
  onToggle,
  dragHandle,
  onRemove,
}: EducationFormProps) {
  const { data, updateEducations } = useResumeStore();
  const { educations } = data;

  const handleUpdate = (idx: number, updatedEdu: Education) => {
    const newEdus = [...educations];
    newEdus[idx] = updatedEdu;
    updateEducations(newEdus);
  };

  const handleDelete = (idx: number) => {
    updateEducations(educations.filter((_, i) => i !== idx));
  };

  const handleAdd = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      organization: '새로운 학교/기관',
      major: '',
      period: '',
      isCurrent: false,
      description: '',
    };
    updateEducations([...educations, newEdu]);
  };

  return (
    <FormSection
      title='학력 및 활동 (Education)'
      icon={<GraduationCap className='w-5 h-5' />}
      isExpanded={isExpanded}
      onToggle={onToggle}
      dragHandle={dragHandle}
      onRemove={onRemove}
    >
      <div className='space-y-6'>
        {educations.map((edu, idx) => (
          <EducationEntry
            key={edu.id}
            education={edu}
            onUpdate={(e) => handleUpdate(idx, e)}
            onDelete={() => handleDelete(idx)}
          />
        ))}

        <button
          onClick={handleAdd}
          className='w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 hover:border-blue-300 hover:text-blue-500 transition-all font-medium text-sm'
        >
          <Plus size={16} /> 학력/활동 추가
        </button>
      </div>
    </FormSection>
  );
}
