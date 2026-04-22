'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';

export async function login(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return {
      error: '로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.',
    };
  }

  revalidatePath('/', 'layout');
  redirect('/');
}

export async function signup(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const secretCode = formData.get('secretCode') as string;

  // 관리자 전용 비밀 코드 확인 (서버 전용 환경변수 사용)
  if (secretCode !== process.env.SIGNUP_SECRET_CODE) {
    return { error: '관리자 비밀 코드가 일치하지 않습니다.' };
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    return { error: '회원가입 중 오류가 발생했습니다: ' + error.message };
  }

  return { success: '회원가입이 완료되었습니다. 이제 로그인해주세요!' };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  redirect('/login');
}
