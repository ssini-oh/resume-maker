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
                {personalInfo.links.map((link, idx) => {
                  const label = link.label.toLowerCase();
                  let Icon = LinkIcon;
                  if (label.includes('github')) Icon = Github;
                  if (label.includes('email') || label.includes('mail'))
                    Icon = Mail;
                  if (label.includes('linkedin')) Icon = Linkedin;
                  if (label.includes('twitter')) Icon = Twitter;
                  if (label.includes('portfolio') || label.includes('blog'))
                    Icon = Globe;

                  return (
                    <li key={idx} className='flex items-center gap-2'>
                      <Icon className='w-4 h-4' />
                      <a
                        href={
                          link.url.startsWith('http')
                            ? link.url
                            : `https://${link.url}`
                        }
                        target='_blank'
                        rel='noopener noreferrer'
                        className='hover:text-blue-400 transition-colors truncate max-w-[200px]'
                      >
                        {link.title ||
                          link.url.replace(/^https?:\/\//, '') ||
                          link.label}
                      </a>
                    </li>
                  );
                })}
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
                    <div className='mb-6'>
                      <h4 className='text-sm font-bold text-slate-900 mb-3 flex items-center gap-2'>
                        <div className='w-1 h-4 bg-slate-800 rounded-full'></div>
                        주요 업무
                      </h4>
                      <div className='space-y-4'>
                        {project.roles.map((role, i) => (
                          <div key={i} className='pl-2'>
                            <div className='text-sm font-bold text-slate-800 mb-1.5'>
                              {role.title}
                            </div>
                            <ul className='list-none text-slate-600 space-y-1.5 text-sm m-0 p-0'>
                              {(role.description || '')
                                .split('\n')
                                .filter((line) => line.trim() !== '')
                                .map((line, j) => (
                                  <li
                                    key={j}
                                    className='flex items-start gap-2 leading-relaxed'
                                  >
                                    <span className='mt-1.5 w-1 h-1 bg-slate-400 rounded-full shrink-0' />
                                    <span>{line}</span>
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
                    <div className='mb-6'>
                      <h4 className='text-sm font-bold text-blue-700 mb-3 flex items-center gap-2'>
                        <div className='w-1 h-4 bg-blue-600 rounded-full'></div>
                        주요 성과
                      </h4>
                      <div className='bg-blue-50/50 rounded-lg p-4 border border-blue-100/50'>
                        <ul className='list-none text-slate-700 space-y-2 text-sm m-0 p-0'>
                          {(project.achievements || '')
                            .split('\n')
                            .filter((line) => line.trim() !== '')
                            .map((line, j) => (
                              <li
                                key={j}
                                className='flex items-start gap-2 leading-relaxed font-medium'
                              >
                                <span className='mt-1.5 w-1 h-1 bg-blue-500 rounded-full shrink-0' />
                                {line}
                              </li>
                            ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* 3. Troubleshooting (트러블슈팅 - Micro Case Study) */}
                  {project.troubleshooting &&
                    project.troubleshooting.length > 0 && (
                      <div className='mb-4'>
                        <h4 className='text-sm font-bold text-slate-900 mb-3 flex items-center gap-2'>
                          <div className='w-1 h-4 bg-slate-400 rounded-full'></div>
                          트러블슈팅 & 문제 해결
                        </h4>
                        <div className='space-y-4'>
                          {project.troubleshooting.map((ts, i) => (
                            <div key={i} className='group relative pl-2'>
                              <h5 className='text-sm font-bold text-slate-900 mb-2'>
                                {ts.title}
                              </h5>

                              <div className='space-y-4 ml-1'>
                                {(ts.situation || ts.task) && (
                                  <div className='space-y-1.5'>
                                    <span className='text-[10px] font-bold text-slate-400 uppercase tracking-tighter'>
                                      문제 및 배경
                                    </span>
                                    <p className='text-xs text-slate-600 leading-relaxed'>
                                      {ts.situation} {ts.task}
                                    </p>
                                  </div>
                                )}
                                {ts.action && (
                                  <div className='space-y-1.5'>
                                    <span className='text-[10px] font-bold text-blue-500 uppercase tracking-tighter'>
                                      해결책
                                    </span>
                                    <p className='text-xs text-slate-700 leading-relaxed'>
                                      {ts.action}
                                    </p>
                                  </div>
                                )}
                                {ts.result && (
                                  <div className='space-y-1.5'>
                                    <span className='text-[10px] font-bold text-emerald-600 uppercase tracking-tighter'>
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
                                      <p className='text-xs text-slate-800 font-bold leading-relaxed'>
                                        {ts.result.trim()}
                                      </p>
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
              <div className='space-y-10'>
                {workExperiences.map((exp) => (
                  <div key={exp.id}>
                    <div className='flex flex-col items-start mb-1'>
                      <div className='flex justify-between items-start w-full'>
                        <div className='flex items-center gap-2'>
                          <h3 className='text-lg font-bold text-slate-800 break-keep'>
                            {exp.company}
                          </h3>
                        </div>
                        <span className='text-[10px] text-slate-500 bg-slate-100 px-2 py-1 rounded whitespace-nowrap ml-2'>
                          {exp.period}
                        </span>
                      </div>
                      <div className='text-md font-semibold text-blue-600 mb-1'>
                        {exp.position}
                      </div>
                    </div>

                    <div className='flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500 mb-3 items-center'>
                      {exp.techStack && (
                        <div className='flex items-center gap-1'>
                          <span className='w-1.5 h-1.5 rounded-full bg-slate-300'></span>
                          <span className='bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100 text-xs'>
                            {exp.techStack}
                          </span>
                        </div>
                      )}
                    </div>

                    {exp.subDescription && (
                      <div className='p-3 rounded-lg bg-slate-50 text-sm text-slate-600 mb-4 leading-relaxed break-keep border border-slate-100'>
                        {exp.subDescription}
                      </div>
                    )}

                    {/* Roles */}
                    {exp.roles && exp.roles.length > 0 && (
                      <div className='mb-6'>
                        <h4 className='text-sm font-bold text-slate-900 mb-3 flex items-center gap-2'>
                          <div className='w-1 h-4 bg-slate-800 rounded-full'></div>
                          주요 업무
                        </h4>
                        <div className='space-y-4'>
                          {exp.roles.map((role, i) => (
                            <div key={i} className='pl-2'>
                              <div className='text-sm font-bold text-slate-800 mb-1.5'>
                                {role.title}
                              </div>
                              <ul className='list-none text-slate-600 space-y-1.5 text-sm m-0 p-0'>
                                {(role.description || '')
                                  .split('\n')
                                  .filter((line) => line.trim() !== '')
                                  .map((line, j) => (
                                    <li
                                      key={j}
                                      className='flex items-start gap-2 leading-relaxed'
                                    >
                                      <span className='mt-1.5 w-1 h-1 bg-slate-400 rounded-full shrink-0' />
                                      <span>{line}</span>
                                    </li>
                                  ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Achievements */}
                    {exp.achievements && (
                      <div className='mb-4'>
                        <h4 className='text-sm font-bold text-blue-700 mb-3 flex items-center gap-2'>
                          <div className='w-1 h-4 bg-blue-600 rounded-full'></div>
                          주요 성과
                        </h4>
                        <div className='bg-blue-50/50 rounded-lg p-4 border border-blue-100/50'>
                          <ul className='list-none text-slate-700 space-y-2 text-sm m-0 p-0'>
                            {(exp.achievements || '')
                              .split('\n')
                              .filter((line) => line.trim() !== '')
                              .map((line, j) => (
                                <li
                                  key={j}
                                  className='flex items-start gap-2 leading-relaxed font-medium'
                                >
                                  <span className='mt-1.5 w-1 h-1 bg-blue-500 rounded-full shrink-0' />
                                  {line}
                                </li>
                              ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education & Activities */}
          <section>
            <div className='mb-8'>
              <h2 className='text-xl font-bold text-slate-800 mb-1'>
                Education & Activities
              </h2>
              <div className='w-8 h-1 bg-blue-600 rounded-full'></div>
            </div>
            <div className='space-y-8'>
              {educations.map((edu) => (
                <div key={edu.id}>
                  <div className='flex justify-between items-start mb-1'>
                    <h3 className='text-lg font-bold text-slate-800'>
                      {edu.organization}
                    </h3>
                    <span className='text-[10px] text-slate-500 bg-slate-100 px-2 py-1 rounded whitespace-nowrap ml-2'>
                      {edu.period}
                    </span>
                  </div>
                  <div className='text-md font-semibold text-slate-600 mb-2'>
                    {edu.major}
                  </div>

                  {edu.description && (
                    <ul className='list-none text-slate-600 space-y-1.5 text-sm m-0 p-0 mt-3'>
                      {(edu.description || '')
                        .split('\n')
                        .filter((line) => line.trim() !== '')
                        .map((line, j) => (
                          <li
                            key={j}
                            className='flex items-start gap-2 leading-relaxed'
                          >
                            <span className='mt-1.5 w-1 h-1 bg-slate-400 rounded-full shrink-0' />
                            <span>{line}</span>
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
