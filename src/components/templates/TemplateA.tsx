'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { Mail, Phone, Github, Contact, ExternalLink } from 'lucide-react';

export function TemplateA() {
  const { data } = useResumeStore();
  const { personalInfo, techStacks, projects, workExperiences, educations } =
    data;

  return (
    <div className='max-w-5xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden resume-container h-full'>
      <div className='flex flex-col md:flex-row h-full min-h-[1100px]'>
        {/* Left Sidebar (Profile & Skills) */}
        <aside className='w-full md:w-1/3 bg-slate-900 text-white p-8'>
          <div className='text-center mb-8'>
            <div className='relative w-40 h-40 mx-auto mb-4 border-4 border-slate-700 rounded-xl overflow-hidden bg-slate-800 flex items-center justify-center'>
              <svg
                className='w-24 h-24 text-slate-600'
                fill='currentColor'
                viewBox='0 0 24 24'
              >
                <path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' />
              </svg>
            </div>
            <h1 className='text-3xl font-bold tracking-tight'>
              {personalInfo.name}
            </h1>
            <p className='text-blue-400 font-medium mt-1'>
              {personalInfo.role}
            </p>
          </div>

          <div className='space-y-6'>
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
            <h2 className='text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2'>
              <span className='w-8 h-1 bg-blue-600 rounded'></span>
              Summary
            </h2>
            <p className='text-slate-600 leading-relaxed whitespace-pre-wrap'>
              {personalInfo.summary}
            </p>
          </section>

          {/* Project Section */}
          <section className='mb-10'>
            <h2 className='text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2'>
              <span className='w-8 h-1 bg-blue-600 rounded'></span>
              Projects
            </h2>

            <div className='space-y-10'>
              {projects.map((project) => (
                <div key={project.id}>
                  <div className='flex flex-col sm:flex-row justify-between items-start gap-2 mb-3'>
                    <div>
                      <h3 className='text-xl font-bold text-slate-800'>
                        {project.title}
                      </h3>
                      <p className='text-sm text-blue-600 font-semibold'>
                        {project.role} | {project.techStack}
                      </p>
                    </div>
                    <span className='text-sm text-slate-500 font-medium bg-slate-100 px-2 py-1 rounded whitespace-nowrap'>
                      {project.period}
                    </span>
                  </div>

                  {project.links && project.links.length > 0 && (
                    <div className='flex flex-wrap gap-3 mb-4 no-print'>
                      {project.links.map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                            link.label.toLowerCase() === 'github'
                              ? 'bg-slate-800 text-white hover:bg-slate-700'
                              : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {link.label.toLowerCase() === 'github' ? (
                            <Github className='w-3.5 h-3.5' />
                          ) : (
                            <ExternalLink className='w-3.5 h-3.5' />
                          )}
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}

                  <ul className='list-disc list-outside ml-5 text-slate-600 space-y-2 text-sm'>
                    {project.description.map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          {workExperiences.length > 0 && (
            <section className='mb-10'>
              <h2 className='text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2'>
                <span className='w-8 h-1 bg-blue-600 rounded'></span>
                Experience
              </h2>
              <div className='space-y-6'>
                {workExperiences.map((exp) => (
                  <div
                    key={exp.id}
                    className='border-l-2 border-slate-200 pl-4 py-1'
                  >
                    <div className='flex justify-between items-start mb-1'>
                      <h3 className='font-bold text-slate-800 italic'>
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
            <h2 className='text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2'>
              <span className='w-8 h-1 bg-blue-600 rounded'></span>
              Education
            </h2>
            <div className='space-y-4'>
              {educations.map((edu) => (
                <div key={edu.id} className='flex justify-between items-center'>
                  <div>
                    <h3 className='font-bold text-slate-800'>{edu.school}</h3>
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
