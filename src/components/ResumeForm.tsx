import { useResumeStore, calculateCompletion } from '@/store/useResumeStore';
import { Sparkles, GripVertical } from 'lucide-react';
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
  const { data, updateSectionOrder } = useResumeStore();
  const { sectionOrder } = data;
  const [expandedSection, setExpandedSection] = useState<string | null>(
    'personal',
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
    switch (id) {
      case 'workExperiences':
        return (
          <ExperienceForm
            isExpanded={expandedSection === 'experience'}
            onToggle={() => toggleSection('experience')}
            dragHandle={<GripVertical size={18} {...dragHandleProps} />}
          />
        );
      case 'projects':
        return (
          <ProjectForm
            isExpanded={expandedSection === 'projects'}
            onToggle={() => toggleSection('projects')}
            dragHandle={<GripVertical size={18} {...dragHandleProps} />}
          />
        );
      case 'educations':
        return (
          <EducationForm
            isExpanded={expandedSection === 'education'}
            onToggle={() => toggleSection('education')}
            dragHandle={<GripVertical size={18} {...dragHandleProps} />}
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

          <TechStackForm
            isExpanded={expandedSection === 'tech'}
            onToggle={() => toggleSection('tech')}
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
        </div>
      </div>
    </div>
  );
}
