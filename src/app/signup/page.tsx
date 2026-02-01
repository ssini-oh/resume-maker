'use client';

import { useState } from 'react';
import { signup } from '../login/actions';
import {
  LayoutPanelLeft,
  Mail,
  Lock,
  Key,
  Loader2,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';
import Link from 'next/link';

export default function SignupPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showSecretCode, setShowSecretCode] = useState(false);
  const [error, setError] = useState<string | null>(null); // Added missing error state

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;
    const secretCode = formData.get('secretCode') as string;

    if (password !== confirmPassword) {
      setError('비밀번호가 일치하지 않습니다.');
      setLoading(false);
      return;
    }

    const result = await signup(formData);

    if (result.success) {
      setSuccess(result.success);
    } else {
      setError(result.error || '회원가입 중 오류가 발생했습니다.');
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-[#f9fafb] p-6'>
        <div className='w-full max-w-[450px] space-y-8 text-center animate-in fade-in zoom-in duration-500'>
          <div className='inline-flex items-center justify-center w-20 h-20 bg-green-50 rounded-full mb-4 border border-green-100'>
            <CheckCircle2 className='text-green-500' size={40} />
          </div>
          <h1 className='text-3xl font-black text-slate-900 tracking-tight'>
            가입을 환영합니다!
          </h1>
          <p className='text-slate-500 font-medium'>{success}</p>
          <div className='pt-4'>
            <Link
              href='/login'
              className='inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-black transition-all shadow-xl shadow-blue-500/20 active:scale-95'
            >
              로그인하러 가기
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    );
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
            새로운 시작
          </h1>
          <p className='text-slate-500 font-medium'>
            관리자 승인을 위해 비밀 코드를 입력해주세요.
          </p>
        </div>

        {/* Card Section */}
        <div className='bg-white rounded-[32px] shadow-2xl shadow-slate-200/50 p-10 border border-slate-100'>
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
                <label className='text-xs font-bold text-slate-400 uppercase tracking-widest pl-1'>
                  Password
                </label>
                <div className='relative group'>
                  <Lock
                    className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors'
                    size={20}
                  />
                  <input
                    name='password'
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder='6자리 이상 입력해주세요'
                    minLength={6}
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

              <div className='space-y-2'>
                <label className='text-xs font-bold text-slate-400 uppercase tracking-widest pl-1'>
                  Confirm Password
                </label>
                <div className='relative group'>
                  <Lock
                    className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors'
                    size={20}
                  />
                  <input
                    name='confirmPassword'
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    placeholder='비밀번호를 다시 입력해주세요'
                    minLength={6}
                    className='w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-12 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all font-medium'
                  />
                  <button
                    type='button'
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors'
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              <div className='space-y-2'>
                <label className='text-xs font-bold text-blue-600 uppercase tracking-widest pl-1'>
                  Admin Secret Code
                </label>
                <div className='relative group'>
                  <Key
                    className='absolute left-4 top-1/2 -translate-y-1/2 text-blue-300 group-focus-within:text-blue-500 transition-colors'
                    size={20}
                  />
                  <input
                    name='secretCode'
                    type={showSecretCode ? 'text' : 'password'}
                    required
                    placeholder='가입용 비밀 코드를 입력하세요'
                    className='w-full bg-blue-50/50 border border-blue-100 rounded-2xl py-4 pl-12 pr-12 text-slate-900 placeholder:text-blue-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-bold'
                  />
                  <button
                    type='button'
                    onClick={() => setShowSecretCode(!showSecretCode)}
                    className='absolute right-4 top-1/2 -translate-y-1/2 text-blue-300 hover:text-blue-500 transition-colors'
                  >
                    {showSecretCode ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                <p className='text-[10px] text-slate-400 font-medium pl-1'>
                  * 관리자가 설정한 특정 코드만 회원가입이 허용됩니다.
                </p>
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
              className='w-full bg-slate-900 hover:bg-black disabled:bg-slate-200 text-white rounded-2xl py-4 font-black transition-all shadow-xl shadow-slate-900/10 active:scale-[0.98] flex items-center justify-center gap-2'
            >
              {loading ? (
                <Loader2 className='animate-spin' size={24} />
              ) : (
                <>
                  계정 생성하기
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className='mt-8 pt-8 border-t border-slate-50 text-center'>
            <p className='text-sm text-slate-400 font-medium'>
              이미 계정이 있으신가요?{' '}
              <Link
                href='/login'
                className='text-slate-900 font-bold hover:underline'
              >
                로그인하러 가기
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
