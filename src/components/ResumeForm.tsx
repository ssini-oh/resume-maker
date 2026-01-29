'use client';

import { useResumeStore, calculateCompletion } from '@/store/useResumeStore';
import { Sparkles } from 'lucide-react';
import { useState, useMemo } from 'react';
import ProgressBar from './ui/ProgressBar';

// Form Components
import PersonalInfoForm from './forms/PersonalInfoForm';
import TechStackForm from './forms/TechStackForm';
import ProjectForm from './forms/ProjectForm';
import ExperienceForm from './forms/ExperienceForm';
import EducationForm from './forms/EducationForm';

export default function ResumeForm() {
  const { data } = useResumeStore();
  const [expandedSection, setExpandedSection] = useState<string | null>(
    'personal',
  );

  const completion = useMemo(() => calculateCompletion(data), [data]);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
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

          <ProjectForm
            isExpanded={expandedSection === 'projects'}
            onToggle={() => toggleSection('projects')}
          />

          <ExperienceForm
            isExpanded={expandedSection === 'experience'}
            onToggle={() => toggleSection('experience')}
          />

          <EducationForm
            isExpanded={expandedSection === 'education'}
            onToggle={() => toggleSection('education')}
          />
        </div>
      </div>
    </div>
  );
}
