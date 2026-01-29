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
} from 'lucide-react';

export function TemplateB() {
  const { data } = useResumeStore();
  const { personalInfo, techStacks, projects, workExperiences, educations } =
    data;

  return (
    <div
      id='resume-content'
      className='max-w-5xl mx-auto bg-white shadow-xl resume-container p-16 min-h-[1100px] text-[#334155]'
    >
      {/* Premium Header */}
      <header className='mb-16'>
        <h1 className='text-5xl font-black text-slate-900 tracking-tighter mb-4'>
          {personalInfo.name}
        </h1>
        <div className='flex items-center gap-3 mb-6'>
          <span className='h-[1px] w-8 bg-blue-600' />
          <p className='text-lg font-bold text-blue-600 tracking-wide uppercase italic'>
            {personalInfo.role}
          </p>
        </div>

        <div className='flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-slate-500 font-medium border-t border-slate-100 pt-6'>
          <div className='flex items-center gap-2'>
            <Mail size={14} className='text-slate-300' />
            <span>{personalInfo.email}</span>
          </div>
          <div className='flex items-center gap-2'>
            <Phone size={14} className='text-slate-300' />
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
                className='flex items-center gap-2 hover:text-blue-600 transition-colors'
              >
                <Icon size={14} className='text-slate-300' />
                <span>
                  {link.title || link.url.replace(/^https?:\/\//, '')}
                </span>
              </a>
            );
          })}
        </div>
      </header>

      {/* Professional Summary */}
      {personalInfo.summary && (
        <section className='mb-16'>
          <div className='flex items-baseline gap-4 mb-6'>
            <h2 className='text-sm font-black text-slate-900 uppercase tracking-[0.2em] whitespace-nowrap'>
              About Me
            </h2>
            <div className='h-[1px] w-full bg-slate-100' />
          </div>
          <p className='text-[15px] text-slate-600 leading-[1.8] font-medium max-w-4xl'>
            {personalInfo.summary}
          </p>
        </section>
      )}

      <div className='space-y-16'>
        {/* Core Competencies */}
        <section>
          <div className='flex items-baseline gap-4 mb-8'>
            <h2 className='text-sm font-black text-slate-900 uppercase tracking-[0.2em] whitespace-nowrap'>
              Skills
            </h2>
            <div className='h-[1px] w-full bg-slate-100' />
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8 px-2'>
            {techStacks.map((stack, idx) => (
              <div key={idx} className='space-y-3'>
                <h3 className='text-[11px] font-bold text-blue-600 uppercase tracking-widest'>
                  {stack.category}
                </h3>
                <div className='flex flex-wrap gap-x-3 gap-y-2'>
                  {stack.items.map((item, i) => (
                    <span
                      key={i}
                      className='text-[13px] font-medium text-slate-700 relative'
                    >
                      {item}
                      {i < stack.items.length - 1 && (
                        <span className='ml-3 text-slate-200'>/</span>
                      )}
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
            <div className='flex items-baseline gap-4 mb-8'>
              <h2 className='text-sm font-black text-slate-900 uppercase tracking-[0.2em] whitespace-nowrap'>
                Work Experience
              </h2>
              <div className='h-[1px] w-full bg-slate-100' />
            </div>
            <div className='space-y-12'>
              {workExperiences.map((exp) => (
                <div key={exp.id} className='group'>
                  <div className='flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-4'>
                    <div className='flex items-baseline gap-3'>
                      <h3 className='text-xl font-bold text-slate-900'>
                        {exp.company}
                      </h3>
                      <span className='text-sm font-medium text-blue-600 italic'>
                        {exp.position}
                      </span>
                    </div>
                    <span className='text-[12px] font-bold text-slate-400 tabular-nums'>
                      {exp.period}
                    </span>
                  </div>

                  <p className='text-[14px] text-slate-600 mb-6 leading-relaxed whitespace-pre-line border-l-2 border-slate-50 pl-4'>
                    {exp.subDescription}
                  </p>

                  {exp.achievements && (
                    <div className='mt-4 pl-4 space-y-2'>
                      {exp.achievements
                        .split('\n')
                        .filter((line) => line.trim())
                        .map((line, idx) => (
                          <div key={idx} className='flex items-start gap-2.5'>
                            <span className='bg-blue-600 mt-2 w-1.5 h-1.5 rounded-full shrink-0' />
                            <p className='text-[13px] text-slate-700 font-medium leading-relaxed'>
                              {line.trim()}
                            </p>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <div className='flex items-baseline gap-4 mb-8'>
              <h2 className='text-sm font-black text-slate-900 uppercase tracking-[0.2em] whitespace-nowrap'>
                Projects
              </h2>
              <div className='h-[1px] w-full bg-slate-100' />
            </div>
            <div className='space-y-20'>
              {projects.map((project) => (
                <div key={project.id} className='space-y-8'>
                  <div className='flex flex-col md:flex-row md:items-baseline justify-between gap-2 border-b-2 border-slate-900 pb-3'>
                    <div className='flex items-baseline gap-4'>
                      <h3 className='text-2xl font-black text-slate-900 tracking-tight'>
                        {project.title}
                      </h3>
                      {project.type && (
                        <span className='text-[10px] font-black text-white bg-slate-900 px-2 py-0.5 rounded uppercase tracking-tighter'>
                          {project.type}
                        </span>
                      )}
                    </div>
                    <span className='text-[12px] font-black text-slate-400 tabular-nums uppercase'>
                      {project.period}
                    </span>
                  </div>

                  <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
                    <div className='md:col-span-1 space-y-4'>
                      <div>
                        <h4 className='text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2'>
                          Tech Stack
                        </h4>
                        <div className='flex flex-wrap gap-1.5'>
                          {project.techStack?.split(',').map((tech, i) => (
                            <span
                              key={i}
                              className='text-[11px] font-bold text-slate-600 bg-slate-50 px-2 py-0.5 rounded border border-slate-100'
                            >
                              {tech.trim()}
                            </span>
                          ))}
                        </div>
                      </div>

                      {project.links && project.links.length > 0 && (
                        <div className='pt-2'>
                          <h4 className='text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2'>
                            Links
                          </h4>
                          <div className='flex flex-wrap gap-x-4 gap-y-2'>
                            {project.links.map((link, i) => {
                              const label = link.label.toLowerCase();
                              let Icon = LinkIcon;
                              if (label.includes('github')) Icon = Github;
                              if (
                                label.includes('demo') ||
                                label.includes('live')
                              )
                                Icon = Globe;

                              return (
                                <a
                                  key={i}
                                  href={
                                    link.url.startsWith('http')
                                      ? link.url
                                      : `https://${link.url}`
                                  }
                                  target='_blank'
                                  rel='noopener noreferrer'
                                  className='flex items-center gap-1.5 text-[11px] font-bold text-blue-600 hover:underline'
                                >
                                  <Icon size={12} />
                                  <span>{link.label}</span>
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className='md:col-span-3 space-y-8'>
                      {project.summary && (
                        <p className='text-[15px] font-medium text-slate-800 leading-relaxed italic'>
                          "{project.summary}"
                        </p>
                      )}

                      {/* Roles */}
                      <div className='space-y-4'>
                        <h4 className='text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-2'>
                          <span className='w-4 h-[1px] bg-blue-600' />
                          Roles & Contributions
                        </h4>
                        <ul className='space-y-4'>
                          {project.roles?.map((role, i) => (
                            <li
                              key={i}
                              className='text-[14px] text-slate-700 leading-relaxed'
                            >
                              <span className='font-bold text-slate-900 block mb-1'>
                                {role.title}
                              </span>
                              <span className='text-slate-600 leading-relaxed'>
                                {role.description}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Project Achievements */}
                      {project.achievements && (
                        <div className='space-y-4'>
                          <h4 className='text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-2'>
                            <span className='w-4 h-[1px] bg-emerald-600' />
                            Key Achievements
                          </h4>
                          <div className='space-y-2 pl-4'>
                            {project.achievements
                              .split('\n')
                              .filter((line) => line.trim())
                              .map((line, idx) => (
                                <div
                                  key={idx}
                                  className='flex items-start gap-2.5'
                                >
                                  <span className='bg-emerald-500 mt-2 w-1.5 h-1.5 rounded-full shrink-0' />
                                  <p className='text-[13px] text-slate-700 font-medium leading-relaxed'>
                                    {line.trim()}
                                  </p>
                                </div>
                              ))}
                          </div>
                        </div>
                      )}

                      {/* Troubleshooting */}
                      {project.troubleshooting &&
                        project.troubleshooting.length > 0 && (
                          <div className='space-y-6 pt-4'>
                            <h4 className='text-[10px] font-black text-slate-900 uppercase tracking-widest flex items-center gap-2'>
                              <span className='w-4 h-[1px] bg-slate-900' />
                              Problem Solving
                            </h4>
                            <div className='space-y-10'>
                              {project.troubleshooting.map((ts, i) => (
                                <div
                                  key={i}
                                  className='space-y-4 relative pl-6'
                                >
                                  <div className='absolute left-0 top-0 bottom-0 w-[1px] bg-slate-100' />
                                  <h5 className='text-[15px] font-bold text-slate-900'>
                                    {ts.title}
                                  </h5>
                                  <div className='grid grid-cols-1 gap-4'>
                                    {(ts.situation || ts.task) && (
                                      <div>
                                        <span className='text-[10px] font-black text-slate-300 uppercase block mb-1 tracking-tighter'>
                                          Challenge
                                        </span>
                                        <p className='text-[13px] text-slate-600 leading-relaxed'>
                                          {ts.situation} {ts.task}
                                        </p>
                                      </div>
                                    )}
                                    {ts.action && (
                                      <div>
                                        <span className='text-[10px] font-black text-blue-400 uppercase block mb-1 tracking-tighter'>
                                          Solution
                                        </span>
                                        <p className='text-[13px] text-slate-700 leading-relaxed font-medium'>
                                          {ts.action}
                                        </p>
                                      </div>
                                    )}
                                    {ts.result && (
                                      <div>
                                        <span className='text-[10px] font-black text-emerald-500 uppercase block mb-1 tracking-tighter'>
                                          Impact
                                        </span>
                                        <div className='space-y-1.5'>
                                          {ts.result
                                            .split('\n')
                                            .filter((line) => line.trim())
                                            .map((line, idx) => (
                                              <div
                                                key={idx}
                                                className='flex items-start gap-2'
                                              >
                                                <span className='text-emerald-500 mt-1.5 w-1 h-1 rounded-full shrink-0' />
                                                <p className='text-[13px] text-slate-900 font-bold leading-relaxed'>
                                                  {line.trim()}
                                                </p>
                                              </div>
                                            ))}
                                        </div>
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
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {educations.length > 0 && (
          <section>
            <div className='flex items-baseline gap-4 mb-8'>
              <h2 className='text-sm font-black text-slate-900 uppercase tracking-[0.2em] whitespace-nowrap'>
                Education
              </h2>
              <div className='h-[1px] w-full bg-slate-100' />
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
              {educations.map((edu) => (
                <div key={edu.id} className='space-y-2'>
                  <div className='flex justify-between items-baseline'>
                    <h3 className='text-lg font-bold text-slate-900'>
                      {edu.organization}
                    </h3>
                    <span className='text-[11px] font-bold text-slate-400 tabular-nums'>
                      {edu.period}
                    </span>
                  </div>
                  <p className='text-sm font-bold text-blue-600 italic'>
                    {edu.major}
                  </p>
                  {edu.description && (
                    <p className='text-[13px] text-slate-500 leading-relaxed border-t border-slate-50 pt-2'>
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
