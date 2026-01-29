'use client';

import { useResumeStore } from '@/store/useResumeStore';
import {
  Mail,
  Phone,
  Github,
  Globe,
  Linkedin,
  Twitter,
  Link as LinkIcon,
  MapPin,
} from 'lucide-react';

export function TemplateB() {
  const { data } = useResumeStore();
  const { personalInfo, techStacks, projects, workExperiences, educations } =
    data;

  return (
    <div
      id='resume-content'
      className='max-w-5xl mx-auto bg-white shadow-xl resume-container p-12 min-h-[1100px]'
    >
      {/* Header - Centered & Professional */}
      <header className='text-center mb-10 border-b-2 border-slate-900 pb-8'>
        <h1 className='text-4xl font-extrabold text-slate-900 tracking-tight mb-3'>
          {personalInfo.name}
        </h1>
        <p className='text-xl font-bold text-blue-600 mb-4'>
          {personalInfo.role}
        </p>

        <div className='flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-600 font-medium'>
          <div className='flex items-center gap-1.5'>
            <Mail size={14} className='text-slate-400' />
            <span>{personalInfo.email}</span>
          </div>
          <div className='flex items-center gap-1.5'>
            <Phone size={14} className='text-slate-400' />
            <span>{personalInfo.phone}</span>
          </div>
          {personalInfo.links.map((link, idx) => {
            const label = link.label.toLowerCase();
            let Icon = LinkIcon;
            if (label.includes('github')) Icon = Github;
            if (label.includes('linkedin')) Icon = Linkedin;
            if (label.includes('twitter')) Icon = Twitter;
            if (label.includes('portfolio') || label.includes('blog'))
              Icon = Globe;

            return (
              <a
                key={idx}
                href={
                  link.url.startsWith('http') ? link.url : `https://${link.url}`
                }
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-1.5 hover:text-blue-600 transition-colors'
              >
                <Icon size={14} className='text-slate-400' />
                <span>
                  {link.title || link.url.replace(/^https?:\/\//, '')}
                </span>
              </a>
            );
          })}
        </div>
      </header>

      <div className='space-y-10'>
        {/* Core Competencies (Tech Stack) */}
        <section>
          <h2 className='text-lg font-bold text-slate-900 mb-4 flex items-center gap-2'>
            <span className='w-1.5 h-6 bg-slate-900 rounded-full' />
            Core Competencies
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4'>
            {techStacks.map((stack, idx) => (
              <div key={idx} className='flex flex-col gap-1.5'>
                <span className='text-xs font-bold text-slate-400 uppercase tracking-wider'>
                  {stack.category}
                </span>
                <div className='flex flex-wrap gap-1.5'>
                  {stack.items.map((item, i) => (
                    <span
                      key={i}
                      className='px-2 py-0.5 bg-slate-50 text-slate-700 text-xs font-semibold rounded border border-slate-100'
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Professional Experience */}
        {workExperiences.length > 0 && (
          <section>
            <h2 className='text-lg font-bold text-slate-900 mb-5 flex items-center gap-2'>
              <span className='w-1.5 h-6 bg-slate-900 rounded-full' />
              Professional Experience
            </h2>
            <div className='space-y-8'>
              {workExperiences.map((exp) => (
                <div key={exp.id} className='relative'>
                  <div className='flex justify-between items-baseline mb-2'>
                    <div className='flex items-center gap-3'>
                      <h3 className='text-base font-bold text-slate-900'>
                        {exp.company}
                      </h3>
                      <span className='text-slate-300'>|</span>
                      <span className='text-sm font-bold text-blue-600'>
                        {exp.position}
                      </span>
                    </div>
                    <span className='text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded'>
                      {exp.period}
                    </span>
                  </div>
                  <p className='text-sm text-slate-600 mb-3 leading-relaxed whitespace-pre-line'>
                    {exp.subDescription}
                  </p>

                  {exp.achievements && (
                    <div className='mt-3 bg-slate-50 p-3 rounded-lg border-l-2 border-blue-400'>
                      <h4 className='text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-1'>
                        Key Achievements
                      </h4>
                      <p className='text-xs text-slate-700 font-medium leading-relaxed whitespace-pre-line'>
                        {exp.achievements}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Selected Projects */}
        {projects.length > 0 && (
          <section>
            <h2 className='text-lg font-bold text-slate-900 mb-5 flex items-center gap-2'>
              <span className='w-1.5 h-6 bg-slate-900 rounded-full' />
              Selected Projects
            </h2>
            <div className='space-y-10'>
              {projects.map((project) => (
                <div key={project.id} className='space-y-4'>
                  <div className='flex justify-between items-baseline border-b border-slate-100 pb-2 mb-4'>
                    <div className='flex items-center gap-3'>
                      <h3 className='text-base font-extrabold text-slate-900'>
                        {project.title}
                      </h3>
                      {project.type && (
                        <span className='text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-bold'>
                          {project.type}
                        </span>
                      )}
                    </div>
                    <span className='text-xs font-bold text-slate-400 italic'>
                      {project.period}
                    </span>
                  </div>

                  {project.summary && (
                    <p className='text-sm text-slate-700 mb-4 italic px-4 border-l-4 border-slate-100'>
                      {project.summary}
                    </p>
                  )}

                  {project.techStack && (
                    <div className='flex flex-wrap gap-2 mb-4'>
                      {project.techStack.split(',').map((tech, i) => (
                        <span
                          key={i}
                          className='text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded'
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className='grid grid-cols-1 gap-6 px-2'>
                    {/* Roles */}
                    <div className='space-y-3'>
                      <h4 className='text-[11px] font-black text-slate-400 uppercase tracking-widest'>
                        Key Roles & Contributions
                      </h4>
                      <ul className='space-y-2'>
                        {project.roles?.map((role, i) => (
                          <li
                            key={i}
                            className='text-sm text-slate-700 leading-relaxed'
                          >
                            <div className='flex gap-2'>
                              <span className='mt-1.5 w-1 h-1 rounded-full bg-blue-500 shrink-0' />
                              <div>
                                <span className='font-bold text-slate-900 block'>
                                  {role.title}
                                </span>
                                <span className='text-slate-600'>
                                  {role.description}
                                </span>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Troubleshooting - Narrative Style */}
                    {project.troubleshooting &&
                      project.troubleshooting.length > 0 && (
                        <div className='space-y-4 pt-2'>
                          <h4 className='text-[11px] font-black text-blue-400 uppercase tracking-widest'>
                            Problem Solving & Troubleshooting
                          </h4>
                          <div className='space-y-6'>
                            {project.troubleshooting.map((ts, i) => (
                              <div
                                key={i}
                                className='space-y-3 px-4 py-3 bg-slate-50/50 rounded-xl border border-slate-100'
                              >
                                <h5 className='text-sm font-bold text-slate-900'>
                                  {ts.title}
                                </h5>
                                <div className='space-y-3 pl-1'>
                                  {(ts.situation || ts.task) && (
                                    <div className='space-y-1'>
                                      <span className='text-[9px] font-black text-slate-400 uppercase tracking-tighter'>
                                        문제 및 배경
                                      </span>
                                      <p className='text-xs text-slate-600 leading-relaxed'>
                                        {ts.situation} {ts.task}
                                      </p>
                                    </div>
                                  )}
                                  {ts.action && (
                                    <div className='space-y-1'>
                                      <span className='text-[9px] font-black text-blue-500 uppercase tracking-tighter'>
                                        해결책
                                      </span>
                                      <p className='text-xs text-slate-700 leading-relaxed'>
                                        {ts.action}
                                      </p>
                                    </div>
                                  )}
                                  {ts.result && (
                                    <div className='space-y-1'>
                                      <span className='text-[9px] font-black text-emerald-600 uppercase tracking-tighter'>
                                        결과 및 성과
                                      </span>
                                      {ts.result
                                        .split('\n')
                                        .filter((line) => line.trim()).length >
                                      1 ? (
                                        <div className='space-y-1'>
                                          {ts.result
                                            .split('\n')
                                            .filter((line) => line.trim())
                                            .map((line, idx) => (
                                              <div
                                                key={idx}
                                                className='flex items-start gap-1.5'
                                              >
                                                <span className='text-emerald-500 shrink-0 mt-[2px] leading-none select-none'>
                                                  •
                                                </span>
                                                <p className='text-xs text-slate-800 font-bold leading-relaxed'>
                                                  {line.trim()}
                                                </p>
                                              </div>
                                            ))}
                                        </div>
                                      ) : (
                                        <div className='flex items-start gap-1.5'>
                                          <span className='text-emerald-500 shrink-0 mt-[2px] leading-none select-none'>
                                            •
                                          </span>
                                          <p className='text-xs text-slate-800 font-bold leading-relaxed'>
                                            {ts.result.trim()}
                                          </p>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Others */}
        {educations.length > 0 && (
          <section>
            <h2 className='text-lg font-bold text-slate-900 mb-5 flex items-center gap-2'>
              <span className='w-1.5 h-6 bg-slate-900 rounded-full' />
              Education & Certifications
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              {educations.map((edu) => (
                <div key={edu.id} className='space-y-1.5'>
                  <div className='flex justify-between items-baseline'>
                    <h3 className='text-sm font-bold text-slate-900'>
                      {edu.organization}
                    </h3>
                    <span className='text-[10px] font-bold text-slate-400'>
                      {edu.period}
                    </span>
                  </div>
                  <p className='text-xs text-blue-600 font-bold'>{edu.major}</p>
                  {edu.description && (
                    <p className='text-[11px] text-slate-500 leading-relaxed'>
                      {edu.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
