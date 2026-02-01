import { Code2, Plus, Trash2 } from 'lucide-react';
import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import FormSection from '@/components/ui/FormSection';
import FormInput from '@/components/ui/FormInput';

interface TechStackFormProps {
  isExpanded: boolean;
  onToggle: () => void;
  dragHandle?: React.ReactNode;
  onRemove?: () => void;
}

export default function TechStackForm({
  isExpanded,
  onToggle,
  dragHandle,
  onRemove,
}: TechStackFormProps) {
  const { data, updateTechStacks } = useResumeStore();
  const { techStacks } = data;

  const handleUpdate = (
    index: number,
    field: 'category' | 'items',
    value: string,
  ) => {
    const newStacks = [...techStacks];
    if (field === 'category') {
      newStacks[index].category = value;
    } else {
      // Split by comma, trim whitespace, and filter empty strings
      newStacks[index].items = value.split(',').map((item) => item.trim());
    }
    updateTechStacks(newStacks);
  };

  const handleAdd = () => {
    updateTechStacks([...techStacks, { category: '', items: [] }]);
  };

  const handleDelete = (index: number) => {
    updateTechStacks(techStacks.filter((_, i) => i !== index));
  };

  return (
    <FormSection
      title='기술 스택 (Tech Stack)'
      icon={<Code2 className='w-5 h-5' />}
      isExpanded={isExpanded}
      onToggle={onToggle}
      dragHandle={dragHandle}
      onRemove={onRemove}
    >
      <div className='space-y-6'>
        {techStacks.map((stack, idx) => (
          <div
            key={idx}
            className='p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-4 relative group hover:border-blue-200 transition-colors'
          >
            <button
              onClick={() => handleDelete(idx)}
              className='absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors p-1'
              title='카테고리 삭제'
            >
              <Trash2 size={16} />
            </button>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
              <div className='md:col-span-1'>
                <FormInput
                  label='카테고리'
                  value={stack.category}
                  onChange={(e) =>
                    handleUpdate(idx, 'category', e.target.value)
                  }
                  placeholder='Frontend, Backend...'
                />
              </div>
              <div className='md:col-span-2'>
                <FormInput
                  label='기술 목록'
                  value={stack.items.join(', ')}
                  onChange={(e) => handleUpdate(idx, 'items', e.target.value)}
                  placeholder='React, TypeScript, Next.js (쉼표로 구분)'
                  helperText='여러 기술을 쉼표(,)로 구분해서 입력해주세요.'
                />
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={handleAdd}
          className='w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 hover:border-blue-300 hover:text-blue-500 transition-all font-medium text-sm'
        >
          <Plus size={16} /> 새로운 기술 카테고리 추가
        </button>
      </div>
    </FormSection>
  );
}
