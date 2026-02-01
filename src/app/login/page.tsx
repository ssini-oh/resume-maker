'use client';

import { useState } from 'react';
import { login } from './actions';
import {
  LayoutPanelLeft,
  Mail,
  Lock,
  Loader2,
  ArrowRight,
  Eye,
  EyeOff,
} from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const result = await login(formData);

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-[#f9fafb] p-6'>
      <div className='w-full max-w-[450px] space-y-8 animate-in fade-in zoom-in duration-500'>
        {/* Logo Section */}
        <div className='text-center space-y-2'>
          <div className='inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl shadow-xl shadow-blue-500/20 mb-4'>
            <LayoutPanelLeft className='text-white' size={32} />
          </div>
          <h1 className='text-3xl font-black text-slate-900 tracking-tight'>
            반가워요!
          </h1>
          <p className='text-slate-500 font-medium'>
            당신만의 특별한 이력서를 계속 작성해보세요.
          </p>
        </div>

        {/* Card Section */}
        <div className='bg-white rounded-[32px] shadow-2xl shadow-slate-200/50 p-10 border border-slate-100 relative overflow-hidden'>
          <form onSubmit={handleSubmit} className='space-y-6'>
            <div className='space-y-4'>
              <div className='space-y-2'>
                <label className='text-xs font-bold text-slate-400 uppercase tracking-widest pl-1'>
                  Email Address
                </label>
                <div className='relative group'>
                  <Mail
                    className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors'
                    size={20}
                  />
                  <input
                    name='email'
                    type='email'
                    required
                    placeholder='이메일을 입력해주세요'
                    className='w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all font-medium'
                  />
                </div>
              </div>

              <div className='space-y-2'>
                <div className='flex justify-between items-center'>
                  <label className='text-xs font-bold text-slate-400 uppercase tracking-widest pl-1'>
                    Password
                  </label>
                </div>
                <div className='relative group'>
                  <Lock
                    className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors'
                    size={20}
                  />
                  <input
                    name='password'
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder='비밀번호를 입력해주세요'
                    className='w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-12 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all font-medium'
                  />
                  <button
                    type='button'
                    onClick={() => setShowPassword(!showPassword)}
                    className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors'
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <div className='bg-red-50 text-red-500 text-sm font-bold p-4 rounded-xl border border-red-100 animate-in fade-in slide-in-from-top-2 duration-300'>
                {error}
              </div>
            )}

            <button
              type='submit'
              disabled={loading}
              className='w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white rounded-2xl py-4 font-black transition-all shadow-xl shadow-blue-500/20 active:scale-[0.98] flex items-center justify-center gap-2'
            >
              {loading ? (
                <Loader2 className='animate-spin' size={24} />
              ) : (
                <>
                  로그인하기
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className='mt-8 pt-8 border-t border-slate-50 text-center'>
            <p className='text-sm text-slate-400 font-medium'>
              처음이신가요?{' '}
              <Link
                href='/signup'
                className='text-blue-600 font-bold hover:underline'
              >
                회원가입하러 가기
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
