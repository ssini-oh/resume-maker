# 💼 AI 이력서 메이커

> AI(Gemini)로 기존 이력서를 자동 파싱하고, 드래그 앤 드롭으로 섹션을 구성해 PDF로 출력하는 웹 서비스

[![Vercel](https://img.shields.io/badge/Vercel-Deployed-black?logo=vercel)](https://resume-maker-chi-ten.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20DB-3ECF8E?logo=supabase)](https://supabase.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**🔗 [서비스 바로가기](https://resume-maker-chi-ten.vercel.app/)**

---

## 📸 스크린샷

<table>
  <tr>
    <td align="center"><b>로그인</b></td>
    <td align="center"><b>회원가입</b></td>
  </tr>
  <tr>
    <td><img src=".github/images/login.png" width="480"/></td>
    <td><img src=".github/images/signup.png" width="480"/></td>
  </tr>
  <tr>
    <td align="center"><b>대시보드</b></td>
    <td align="center"><b>이력서 에디터</b></td>
  </tr>
  <tr>
    <td><img src=".github/images/dashboard.png" width="480"/></td>
    <td><img src=".github/images/editor.png" width="480"/></td>
  </tr>
  <tr>
    <td align="center"><b>예시 데이터 + 실시간 미리보기</b></td>
    <td align="center"><b>PDF 전체 화면 미리보기</b></td>
  </tr>
  <tr>
    <td><img src=".github/images/editor-preview.png" width="480"/></td>
    <td><img src=".github/images/pdf-preview.png" width="480"/></td>
  </tr>
</table>

---

## 📌 기획 배경

이력서를 새 양식에 옮겨 적는 반복 작업의 비효율을 직접 겪으며,  
**"기존 이력서만 있으면 자동으로 채워주는 서비스가 있으면 어떨까"** 라는 필요에서 시작했습니다.

이력서 작성 시간을 줄이고, 사용자가 **내용 검토와 편집에만 집중**할 수 있는 환경을 목표로 개발했습니다.

---

## ✨ 주요 기능

### 1. AI 이력서 자동 파싱
- PDF/이미지 형식의 기존 이력서 업로드
- Google Gemini API로 내용을 자동 분석해 에디터에 즉시 반영
- Server Action 기반 처리로 API 키를 클라이언트에 노출하지 않음

### 2. 드래그 앤 드롭 섹션 관리 (Section Pool)
- **사용 중 섹션 / 섹션 풀** 두 영역으로 분리해 자유로운 섹션 구성
- 섹션 추가·제거·순서 변경을 드래그만으로 완성
- 변경사항이 PDF 미리보기에 실시간 반영

### 3. AI 이력서 향상 & 비교 모달
- Gemini API로 이력서 내용 개선안 자동 생성
- 원본(좌) / AI 제안(우) 나란히 비교 UI
- 항목별 선택적 적용 가능

### 4. 멀티 이력서 관리 & 대시보드
- 여러 버전의 이력서를 대시보드에서 한 번에 관리
- 이력서 생성·수정·삭제 (CRUD 전체 지원)
- Supabase 기반 사용자 인증 및 데이터 저장

### 5. PDF 출력
- `@react-pdf/renderer` 기반 고품질 PDF 생성

---

## 🛠 기술 스택

| 분류 | 기술 |
|------|------|
| **Framework** | Next.js 15, React 19 |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **State** | Zustand |
| **DnD** | dnd-kit |
| **BaaS** | Supabase (Auth + DB) |
| **Database** | PostgreSQL |
| **ORM** | Prisma 6 |
| **AI** | Google Gemini API |
| **PDF** | @react-pdf/renderer |
| **Deploy** | Vercel |

---

## 🚀 시작하기

### 요구사항

- Node.js 18+
- npm 또는 yarn
- Supabase 프로젝트
- Google Gemini API 키

### 설치 및 실행

```bash
# 저장소 클론
git clone https://github.com/ssini-oh/resume-maker.git
cd resume-maker

# 의존성 설치
npm install

# 환경 변수 설정 (.env.local 파일 생성)
cp .env.example .env.local

# Prisma 클라이언트 생성
npx prisma generate

# 개발 서버 실행
npm run dev
```

`http://localhost:3000`에서 확인

---

## 🔐 환경 변수

`.env.local` 파일에 아래 변수를 설정하세요.

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Google Gemini
GOOGLE_GENAI_API_KEY=your_gemini_api_key

# 회원가입 시크릿 코드 (선택적 접근 제어)
NEXT_PUBLIC_SIGNUP_SECRET_CODE=your_secret_code
```

---

## 📁 프로젝트 구조

```
resume-maker/
├── app/                  # Next.js App Router
│   ├── (auth)/           # 인증 관련 페이지 (로그인, 회원가입)
│   ├── (dashboard)/      # 대시보드 (이력서 목록)
│   └── editor/           # 이력서 에디터
├── components/           # 재사용 가능한 UI 컴포넌트
├── store/                # Zustand 전역 상태
├── prisma/               # Prisma 스키마 및 마이그레이션
└── lib/                  # 유틸리티 및 설정
```

---

## 🔧 주요 기술적 해결 과제

### AI 파싱 응답 일관성 확보
Gemini API의 비결정적 응답 구조 문제를 **프롬프트 스키마 명시 + 응답 검증 레이어**로 해결.  
`responseMimeType: "application/json"` 옵션으로 JSON 외 응답을 차단해 런타임 에러를 방지했습니다.

### dnd-kit Hydration Mismatch 해결
Next.js SSR 환경에서 dnd-kit SortableContext의 Hydration 불일치 에러를,  
관련 컴포넌트를 `'use client'` 클라이언트 컴포넌트로 분리해 해결했습니다.

---

## 👤 개발자

**오누리 (ssini-oh)**  
풀스택 1인 개발 | 기획 · 디자인 · 개발 · 배포 전담

- GitHub: [@ssini-oh](https://github.com/ssini-oh)
- Email: ohnuri97@gmail.com
