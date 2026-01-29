import {
  User,
  Plus,
  Trash2,
  Github,
  Globe,
  Link as LinkIcon,
  Linkedin,
  Mail,
  Twitter,
} from 'lucide-react';
import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import FormSection from '@/components/ui/FormSection';
import FormInput from '@/components/ui/FormInput';
import FormTextarea from '@/components/ui/FormTextarea';

interface PersonalInfoFormProps {
  isExpanded: boolean;
  onToggle: () => void;
}

const LINK_TYPES = [
  { label: 'GitHub', icon: <Github size={14} /> },
  { label: 'Blog', icon: <Globe size={14} /> },
  { label: 'Portfolio', icon: <Globe size={14} /> },
  { label: 'LinkedIn', icon: <Linkedin size={14} /> },
  { label: 'Email', icon: <Mail size={14} /> },
  { label: 'Twitter', icon: <Twitter size={14} /> },
  { label: 'Etc', icon: <LinkIcon size={14} /> },
];

export default function PersonalInfoForm({
  isExpanded,
  onToggle,
}: PersonalInfoFormProps) {
  const { data, updatePersonalInfo } = useResumeStore();
  const { personalInfo } = data;

  const handleChange = (field: string, value: any) => {
    updatePersonalInfo({ [field]: value });
  };

  const addLink = () => {
    const newLinks = [
      ...(personalInfo.links || []),
      { label: 'GitHub', url: '' },
    ];
    handleChange('links', newLinks);
  };

  const updateLink = (
    index: number,
    field: 'label' | 'url' | 'title',
    value: string,
  ) => {
    const newLinks = [...(personalInfo.links || [])];
    newLinks[index] = { ...newLinks[index], [field]: value };
    handleChange('links', newLinks);
  };

  const removeLink = (index: number) => {
    const newLinks = (personalInfo.links || []).filter((_, i) => i !== index);
    handleChange('links', newLinks);
  };

  const getIcon = (label: string) => {
    const type = LINK_TYPES.find((t) => t.label === label);
    return type ? type.icon : <LinkIcon size={14} />;
  };

  return (
    <FormSection
      title='기본 정보 (Personal Info)'
      icon={<User className='w-5 h-5' />}
      isExpanded={isExpanded}
      onToggle={onToggle}
    >
      <div className='space-y-6'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          <FormInput
            label='이름 (Name)'
            value={personalInfo.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder='홍길동'
            required
          />
          <FormInput
            label='직무 (Role)'
            value={personalInfo.role}
            onChange={(e) => handleChange('role', e.target.value)}
            placeholder='Frontend Developer'
            required
          />
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          <FormInput
            label='이메일 (Email)'
            value={personalInfo.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder='example@email.com'
            required
          />
          <FormInput
            label='연락처 (Phone)'
            value={personalInfo.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder='010-1234-5678'
            required
          />
        </div>

        {/* Dynamic Links Section */}
        <div className='space-y-3 pt-2 border-t border-slate-50'>
          <div className='flex items-center justify-between'>
            <label className='block text-xs font-bold text-slate-500 uppercase tracking-wide'>
              링크 (Links)
            </label>
            <button
              onClick={addLink}
              className='flex items-center gap-1 px-2 py-1 text-[11px] font-bold text-blue-600 hover:bg-blue-50 rounded transition-colors'
            >
              <Plus size={14} />
              링크 추가
            </button>
          </div>

          <div className='space-y-4'>
            {(personalInfo.links || []).map((link, index) => (
              <div
                key={index}
                className='p-4 bg-slate-50/50 rounded-xl border border-slate-100 space-y-3 group relative'
              >
                <button
                  onClick={() => removeLink(index)}
                  className='absolute top-3 right-3 p-1.5 text-slate-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100'
                >
                  <Trash2 size={16} />
                </button>

                <div className='flex gap-3'>
                  <div className='w-[140px] shrink-0 relative'>
                    <select
                      value={link.label}
                      onChange={(e) =>
                        updateLink(index, 'label', e.target.value)
                      }
                      className='w-full p-2 text-sm border border-slate-200 rounded-lg bg-white appearance-none focus:border-blue-500 outline-none pr-8 cursor-pointer h-[38px]'
                    >
                      {LINK_TYPES.map((type) => (
                        <option key={type.label} value={type.label}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                    <div className='absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400'>
                      {getIcon(link.label)}
                    </div>
                  </div>

                  <div className='flex-1'>
                    <FormInput
                      value={link.url}
                      onChange={(e) => updateLink(index, 'url', e.target.value)}
                      placeholder='https://...'
                      className='h-[38px] !p-2'
                    />
                  </div>
                </div>

                <div className='flex items-center gap-2'>
                  <span className='text-[10px] font-bold text-slate-400 uppercase shrink-0'>
                    표시 이름
                  </span>
                  <input
                    type='text'
                    value={link.title || ''}
                    onChange={(e) => updateLink(index, 'title', e.target.value)}
                    placeholder='미입력 시 URL이 표시됩니다 (예: 포트폴리오)'
                    className='flex-1 bg-transparent border-b border-slate-200 py-1 text-xs outline-none focus:border-blue-400 transition-colors text-slate-600'
                  />
                </div>
              </div>
            ))}

            {(personalInfo.links || []).length === 0 && (
              <p className='text-xs text-slate-400 py-2'>
                등록된 링크가 없습니다. "링크 추가" 버튼을 눌러보세요.
              </p>
            )}
          </div>
        </div>

        <FormTextarea
          label='자기소개 (Summary)'
          value={personalInfo.summary}
          onChange={(e) => handleChange('summary', e.target.value)}
          placeholder='본인을 3-4줄로 요약해서 소개해주세요. 직무에 대한 태도나 강점을 강조하면 좋습니다.'
          rows={5}
          required
        />
      </div>
    </FormSection>
  );
}
