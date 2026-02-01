import { useResumeStore, calculateCompletion } from '@/store/useResumeStore';
import { Sparkles } from 'lucide-react';
import { useState, useMemo } from 'react';
import ProgressBar from './ui/ProgressBar';

// dnd-kit imports
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';

// Form Components
import PersonalInfoForm from './forms/PersonalInfoForm';
import TechStackForm from './forms/TechStackForm';
import ProjectForm from './forms/ProjectForm';
import ExperienceForm from './forms/ExperienceForm';
import EducationForm from './forms/EducationForm';
import { Plus, GripVertical, X } from 'lucide-react';

// Sortable Item Wrapper
interface SortableSectionProps {
  id: string;
  children: (dragHandleProps: any) => React.ReactNode;
}

function SortableSection({ id, children }: SortableSectionProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 0,
    position: 'relative' as const,
    opacity: isDragging ? 0.6 : 1,
  };

  const dragHandleProps = {
    ...attributes,
    ...listeners,
  };

  return (
    <div ref={setNodeRef} style={style}>
      {children(dragHandleProps)}
    </div>
  );
}

export default function ResumeForm() {
  const { data, updateSectionOrder, addSection, removeSection } =
    useResumeStore();
  const { sectionOrder } = data;
  const [expandedSection, setExpandedSection] = useState<string | null>(
    'personal',
  );

  // 모든 가능한 선택 섹션 정의
  const ALL_OPTIONAL_SECTIONS = [
    { id: 'techStacks', label: '기술 스택', icon: Sparkles },
    { id: 'workExperiences', label: '경력 사항', icon: GripVertical },
    { id: 'projects', label: '프로젝트', icon: GripVertical },
    { id: 'educations', label: '학력 사항', icon: GripVertical },
  ];

  const inactiveSections = ALL_OPTIONAL_SECTIONS.filter(
    (s) => !sectionOrder.includes(s.id),
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Avoid accidental drags when clicking to expand
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const completion = useMemo(() => calculateCompletion(data), [data]);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = sectionOrder.indexOf(active.id as string);
      const newIndex = sectionOrder.indexOf(over.id as string);

      const newOrder = arrayMove(sectionOrder, oldIndex, newIndex);
      updateSectionOrder(newOrder);
    }
  };

  const renderSection = (id: string, dragHandleProps: any) => {
    const commonProps = {
      onRemove: () => removeSection(id),
      dragHandle: <GripVertical size={18} {...dragHandleProps} />,
    };

    switch (id) {
      case 'techStacks':
        return (
          <TechStackForm
            isExpanded={expandedSection === 'tech'}
            onToggle={() => toggleSection('tech')}
            {...commonProps}
          />
        );
      case 'workExperiences':
        return (
          <ExperienceForm
            isExpanded={expandedSection === 'experience'}
            onToggle={() => toggleSection('experience')}
            {...commonProps}
          />
        );
      case 'projects':
        return (
          <ProjectForm
            isExpanded={expandedSection === 'projects'}
            onToggle={() => toggleSection('projects')}
            {...commonProps}
          />
        );
      case 'educations':
        return (
          <EducationForm
            isExpanded={expandedSection === 'education'}
            onToggle={() => toggleSection('education')}
            {...commonProps}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className='flex flex-col'>
      {/* Form Content */}
      <div className='flex-1 overflow-y-auto p-5 pb-20 scrollbar-hide'>
        <div className='space-y-5'>
          <PersonalInfoForm
            isExpanded={expandedSection === 'personal'}
            onToggle={() => toggleSection('personal')}
          />

          <DndContext
            id='resume-dnd-context'
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
            modifiers={[restrictToVerticalAxis]}
          >
            <SortableContext
              items={sectionOrder}
              strategy={verticalListSortingStrategy}
            >
              <div className='space-y-5'>
                {sectionOrder.map((id) => (
                  <SortableSection key={id} id={id}>
                    {(dragHandleProps) => renderSection(id, dragHandleProps)}
                  </SortableSection>
                ))}
              </div>
            </SortableContext>
          </DndContext>

          {/* Section Pool - 하단 미사용 섹션 영역 */}
          {inactiveSections.length > 0 && (
            <div className='mt-10 pt-10 border-t border-dashed border-slate-200'>
              <div className='flex items-center gap-2 mb-4'>
                <Plus size={16} className='text-slate-400' />
                <h3 className='text-sm font-bold text-slate-500'>
                  섹션 추가하기
                </h3>
              </div>
              <div className='grid grid-cols-2 gap-3'>
                {inactiveSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => addSection(section.id)}
                    className='flex items-center gap-3 p-4 bg-slate-50 hover:bg-white border-2 border-transparent hover:border-blue-100 rounded-xl text-left transition-all group'
                  >
                    <div className='p-2 bg-white rounded-lg shadow-sm group-hover:bg-blue-50 text-slate-400 group-hover:text-blue-500 transition-colors'>
                      <Plus size={16} />
                    </div>
                    <div>
                      <span className='block text-sm font-bold text-slate-600 group-hover:text-slate-900'>
                        {section.label}
                      </span>
                      <span className='text-[10px] text-slate-400'>
                        클릭하여 추가
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
