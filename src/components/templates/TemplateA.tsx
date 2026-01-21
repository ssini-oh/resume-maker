'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { Mail, Phone, Github, Contact, ExternalLink } from 'lucide-react';

export function TemplateA() {
  const { data } = useResumeStore();
  const { personalInfo, techStacks, projects, workExperiences, educations } =
    data;

  return (
    <div
      id='resume-content'
      className='max-w-5xl mx-auto bg-white shadow-xl resume-container'
    >
      <div className='flex flex-col md:flex-row min-h-[1100px]'>
        {/* Left Sidebar (Profile & Skills) */}
        <aside className='w-full md:w-1/3 bg-slate-900 text-white pt-20 px-8 pb-12'>
          <div className='text-center mb-12'>
            {personalInfo.profileImage && (
              <div className='relative w-40 h-40 mx-auto mb-4 border-4 border-slate-700 rounded-xl overflow-hidden bg-slate-800 flex items-center justify-center'>
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className='w-full h-full object-cover'
                />
              </div>
            )}
            <h1 className='text-2xl font-bold tracking-tight'>
              {personalInfo.name}
            </h1>
            <p className='text-blue-400 font-medium mt-1 text-sm'>
              {personalInfo.role}
            </p>
          </div>

          <div className='space-y-12'>
            <section>
              <h2 className='text-xs uppercase tracking-widest text-slate-400 font-bold mb-3 border-b border-slate-700 pb-1'>
                Contact
              </h2>
              <ul className='text-sm space-y-2 text-slate-300'>
                <li className='flex items-center gap-2'>
                  <Mail className='w-4 h-4' />
                  {personalInfo.email}
                </li>
                <li className='flex items-center gap-2'>
                  <Phone className='w-4 h-4' />
                  {personalInfo.phone}
                </li>
                {personalInfo.github && (
                  <li className='flex items-center gap-2'>
                    <Github className='w-4 h-4' />
                    <a
                      href={
                        personalInfo.github.startsWith('http')
                          ? personalInfo.github
                          : `https://${personalInfo.github}`
                      }
                      target='_blank'
                      rel='noopener noreferrer'
                      className='hover:text-blue-400 transition-colors truncate'
                    >
                      {personalInfo.github.replace(/^https?:\/\//, '')}
                    </a>
                  </li>
                )}
                {personalInfo.portfolio && (
                  <li className='flex items-center gap-2'>
                    <Contact className='w-4 h-4' />
                    <a
                      href={
                        personalInfo.portfolio.startsWith('http')
                          ? personalInfo.portfolio
                          : `https://${personalInfo.portfolio}`
                      }
                      target='_blank'
                      rel='noopener noreferrer'
                      className='hover:text-blue-400 transition-colors truncate'
                    >
                      Portfolio
                    </a>
                  </li>
                )}
              </ul>
            </section>

            <section>
              <h2 className='text-xs uppercase tracking-widest text-slate-400 font-bold mb-3 border-b border-slate-700 pb-1'>
                Tech Stack
              </h2>
              <div className='space-y-4'>
                {techStacks.map((stack, idx) => (
                  <div key={idx}>
                    <h3 className='text-sm font-semibold text-blue-400 mb-2'>
                      {stack.category}
                    </h3>
                    <div className='flex flex-wrap gap-2'>
                      {stack.items.map((item, i) => (
                        <span
                          key={i}
                          className='px-2 py-1 bg-slate-800 text-xs rounded border border-slate-700 lowercase'
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </aside>

        {/* Right Content */}
        <main className='w-full md:w-2/3 p-8 md:p-12 bg-white'>
          {/* Summary */}
          <section className='mb-10'>
            <div className='mb-6'>
              <h2 className='text-xl font-bold text-slate-800 mb-1'>Summary</h2>
              <div className='w-8 h-1 bg-blue-600 rounded-full'></div>
            </div>
            <p className='text-slate-600 leading-relaxed whitespace-pre-wrap text-sm'>
              {personalInfo.summary}
            </p>
          </section>

          {/* Project Section */}
          <section className='mb-10'>
            <div className='mb-8'>
              <h2 className='text-xl font-bold text-slate-800 mb-1'>
                Projects
              </h2>
              <div className='w-8 h-1 bg-blue-600 rounded-full'></div>
            </div>

            <div className='space-y-10'>
              {projects.map((project) => (
                <div key={project.id}>
                  <div className='flex flex-col items-start mb-1'>
                    <div className='flex justify-between items-start w-full'>
                      <span className='text-[10px] px-1.5 py-0.5 rounded border mb-1 bg-blue-50 text-blue-600 border-blue-200'>
                        {project.type === '팀'
                          ? `팀 프로젝트 (${project.teamSize}명)`
                          : '개인 프로젝트'}
                      </span>
                      <span className='text-[10px] text-slate-500 bg-slate-100 px-2 py-1 rounded whitespace-nowrap ml-2'>
                        {project.period}
                      </span>
                    </div>
                    <h3 className='text-lg font-bold text-slate-800 break-keep'>
                      {project.title}
                    </h3>
                  </div>

                  <div className='mb-3'>
                    <div className='text-sm text-blue-600 font-medium'>
                      {project.techStack}
                    </div>
                  </div>

                  {project.summary && (
                    <div className='p-3 rounded-lg bg-slate-50 text-sm text-slate-600 mb-4 leading-relaxed break-keep border border-slate-100'>
                      {project.summary}
                    </div>
                  )}

                  {project.links && project.links.length > 0 && (
                    <div className='flex flex-wrap gap-2 mb-4 no-print'>
                      {project.links.map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          target='_blank'
                          rel='noopener noreferrer'
                          className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold rounded border transition-colors ${
                            link.label.toLowerCase() === 'github'
                              ? 'bg-slate-800 text-white border-slate-800 hover:bg-slate-700'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {link.label.toLowerCase() === 'github' && (
                            <Github className='w-3 h-3' />
                          )}
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}

                  {/* 1. Roles (주요 업무) */}
                  {project.roles && project.roles.length > 0 && (
                    <div className='mb-4'>
                      <h4 className='text-sm font-bold text-slate-700 mb-2 border-l-4 border-slate-300 pl-2'>
                        주요 업무 및 역할
                      </h4>
                      <div className='space-y-3'>
                        {project.roles.map((role, i) => (
                          <div key={i}>
                            <div className='text-sm font-bold text-slate-800 mb-1 pointer-events-none'>
                              • {role.title}
                            </div>
                            <ul className='list-disc list-inside ml-2 text-slate-600 space-y-1 text-sm'>
                              {(role.description || '')
                                .split('\n')
                                .filter((line) => line.trim() !== '')
                                .map((line, j) => (
                                  <li
                                    key={j}
                                    className='leading-relaxed pl-1 -indent-1'
                                  >
                                    {line}
                                  </li>
                                ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 2. Achievements (주요 성과) */}
                  {project.achievements && (
                    <div className='mb-4'>
                      <h4 className='text-sm font-bold text-blue-600 mb-2 border-l-4 border-blue-200 pl-2'>
                        주요 성과
                      </h4>
                      <ul className='list-disc list-inside ml-2 text-slate-600 space-y-1 text-sm'>
                        {(project.achievements || '')
                          .split('\n')
                          .filter((line) => line.trim() !== '')
                          .map((line, j) => (
                            <li
                              key={j}
                              className='leading-relaxed pl-1 -indent-1 font-medium text-slate-700'
                            >
                              {line}
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}

                  {/* 3. Troubleshooting (트러블슈팅) */}
                  {project.troubleshooting &&
                    project.troubleshooting.length > 0 && (
                      <div className='mb-4'>
                        <h4 className='text-sm font-bold text-rose-500 mb-2 border-l-4 border-rose-200 pl-2'>
                          트러블슈팅
                        </h4>
                        <div className='space-y-4'>
                          {project.troubleshooting.map((ts, i) => (
                            <div
                              key={i}
                              className='bg-rose-50/50 p-3 rounded-md border border-rose-100/50'
                            >
                              <div className='text-sm font-bold text-rose-700 mb-2'>
                                🚨 {ts.title}
                              </div>
                              <div className='space-y-2 text-sm text-slate-600'>
                                <div className='flex gap-2'>
                                  <span className='font-bold text-slate-500 min-w-[30px]'>
                                    분석
                                  </span>
                                  <div className='flex-1 leading-relaxed'>
                                    {ts.process}
                                  </div>
                                </div>
                                <div className='flex gap-2'>
                                  <span className='font-bold text-slate-500 min-w-[30px]'>
                                    해결
                                  </span>
                                  <div className='flex-1 leading-relaxed text-slate-800 font-medium'>
                                    {ts.result}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          {workExperiences.length > 0 && (
            <section className='mb-10'>
              <div className='mb-8'>
                <h2 className='text-xl font-bold text-slate-800 mb-1'>
                  Experience
                </h2>
                <div className='w-8 h-1 bg-blue-600 rounded-full'></div>
              </div>
              <div className='space-y-6'>
                {workExperiences.map((exp) => (
                  <div
                    key={exp.id}
                    className='border-l-2 border-slate-200 pl-4 py-1'
                  >
                    <div className='flex justify-between items-start mb-1'>
                      <h3 className='text-base font-bold text-slate-800 italic'>
                        {exp.company} ({exp.role})
                      </h3>
                      <span className='text-sm text-slate-500'>
                        {exp.period}
                      </span>
                    </div>
                    <p className='text-sm text-slate-600 leading-relaxed whitespace-pre-wrap'>
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          <section>
            <div className='mb-8'>
              <h2 className='text-xl font-bold text-slate-800 mb-1'>
                Education
              </h2>
              <div className='w-8 h-1 bg-blue-600 rounded-full'></div>
            </div>
            <div className='space-y-4'>
              {educations.map((edu) => (
                <div key={edu.id} className='flex justify-between items-center'>
                  <div>
                    <h3 className='text-base font-bold text-slate-800'>
                      {edu.school}
                    </h3>
                    <p className='text-sm text-slate-600'>{edu.major}</p>
                  </div>
                  <span className='text-sm text-slate-500'>{edu.period}</span>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
