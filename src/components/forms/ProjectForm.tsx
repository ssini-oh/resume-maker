import { FolderGit2, Plus } from 'lucide-react';
import React from 'react';
import { useResumeStore, Project } from '@/store/useResumeStore';
import FormSection from '@/components/ui/FormSection';
import ProjectEntry from './entries/ProjectEntry';

interface ProjectFormProps {
  isExpanded: boolean;
  onToggle: () => void;
  dragHandle?: React.ReactNode;
  onRemove?: () => void;
}

export default function ProjectForm({
  isExpanded,
  onToggle,
  dragHandle,
  onRemove,
}: ProjectFormProps) {
  const { data, updateProjects } = useResumeStore();
  const { projects } = data;

  const handleUpdate = (idx: number, updatedProject: Project) => {
    const newProjects = [...projects];
    newProjects[idx] = updatedProject;
    updateProjects(newProjects);
  };

  const handleDelete = (idx: number) => {
    updateProjects(projects.filter((_, i) => i !== idx));
  };

  const handleAdd = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: '새로운 프로젝트',
      role: '',
      techStack: '',
      period: '',
      type: '개인',
      teamSize: 1,
      roles: [],
      achievements: '',
      troubleshooting: [],
      links: [],
    };
    updateProjects([...projects, newProject]);
  };

  return (
    <FormSection
      title='프로젝트 (Projects)'
      icon={<FolderGit2 className='w-5 h-5' />}
      isExpanded={isExpanded}
      onToggle={onToggle}
      dragHandle={dragHandle}
      onRemove={onRemove}
    >
      <div className='space-y-6'>
        {projects.map((project, idx) => (
          <ProjectEntry
            key={project.id}
            project={project}
            onUpdate={(p) => handleUpdate(idx, p)}
            onDelete={() => handleDelete(idx)}
          />
        ))}

        <button
          onClick={handleAdd}
          className='w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 hover:border-blue-300 hover:text-blue-500 transition-all font-medium text-sm'
        >
          <Plus size={16} /> 프로젝트 추가
        </button>
      </div>
    </FormSection>
  );
}
