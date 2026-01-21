import { create } from 'zustand';

export interface Project {
  id: string;
  title: string;
  role: string;
  techStack: string;
  period: string;
  summary?: string;
  type?: '개인' | '팀';
  teamSize?: number;
  responsibilities: { group: string; content: string }[];
  links?: { label: string; url: string }[];
}

export interface Education {
  id: string;
  school: string;
  major: string;
  period: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface TechStack {
  category: string;
  items: string[];
}

export interface ResumeData {
  personalInfo: {
    name: string;
    role: string;
    email: string;
    phone: string;
    github?: string;
    portfolio?: string;
    profileImage?: string;
    summary: string;
  };
  techStacks: TechStack[];
  projects: Project[];
  workExperiences: Experience[];
  educations: Education[];
}

interface ResumeStore {
  data: ResumeData;
  templateType: 'A' | 'B';
  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void;
  updateTechStacks: (stacks: TechStack[]) => void;
  updateProjects: (projects: Project[]) => void;
  updateWorkExperiences: (experiences: Experience[]) => void;
  updateEducations: (educations: Education[]) => void;
  setTemplateType: (type: 'A' | 'B') => void;
}

export const useResumeStore = create<ResumeStore>((set) => ({
  data: {
    personalInfo: {
      name: '홍길동',
      role: 'Backend Developer',
      email: 'hong.gildong@email.com',
      phone: '010-1234-5678',
      github: 'github.com/hong-gildong',
      portfolio: '',
      summary:
        '대규모 트래픽 처리와 클린 코드에 관심이 많은 신입 백엔드 개발자입니다. 효율적인 알고리즘 설계를 통해 시스템의 부하를 줄이는 과정에서 즐거움을 느낍니다.',
    },
    techStacks: [
      { category: 'Core', items: ['Java 17', 'Spring Boot 3.2', 'MySQL'] },
      { category: 'Infrastructure', items: ['Redis', 'Docker', 'AWS EC2/S3'] },
    ],
    projects: [
      {
        id: '1',
        title: "중고 거래 플랫폼 '당근마켓 클론'",
        role: 'Backend Lead',
        techStack: 'WebSocket, Redis, Spring Data JPA',
        period: '2024.08 - 2024.10',
        type: '팀',
        teamSize: 4,
        responsibilities: [
          {
            group: '주요 기능 개발',
            content:
              '실시간 채팅 기능을 위한 WebSocket 및 STOMP 프로토콜 구현\nRedis를 활용한 최근 검색어 및 캐싱 처리로 DB 부하 40% 감소',
          },
          {
            group: 'Troubleshooting',
            content:
              '문제: 재고 차감 시 동시성 이슈로 인한 데이터 불일치 발생\n분석: 다수의 트랜잭션이 동시에 재고 데이터에 접근\n해결: Optimistic Lock을 적용하여 데이터 정합성 보장 및 성능 저하 최소화',
          },
        ],
        summary:
          '사용자 간의 원활한 중고 거래를 지원하는 웹 서비스 개발 프로젝트입니다.',
        links: [
          { label: 'GitHub', url: '#' },
          { label: 'Portfolio / Demo', url: '#' },
        ],
      },
      {
        id: '2',
        title: '개인 일정 관리 API 서버',
        role: 'Individual Project',
        techStack: 'Spring Security, JWT, JUnit5',
        period: '2024.03 - 2024.06',
        type: '개인',
        responsibilities: [
          {
            group: '주요 기능 개발',
            content:
              'Spring Security + JWT를 이용한 인증 및 인가 처리\nJUnit5 기반의 단위 테스트 작성 (테스트 커버리지 80% 달성)',
          },
        ],
        summary:
          'JWT 인증 기반의 보안성이 강화된 개인 일정 관리 RESTful API 서버입니다.',
        links: [
          { label: 'GitHub', url: '#' },
          { label: 'API Docs', url: '#' },
        ],
      },
    ],
    workExperiences: [
      {
        id: '1',
        company: 'OO 카페 매니저',
        role: '매니저',
        period: '2021.05 - 2022.12',
        description:
          '매장 운영 총괄 및 재고 관리 프로세스 개선. 주문 데이터 기록 방식 변경으로 월 평균 재고 오차율 15%에서 2%로 감소.',
      },
    ],
    educations: [
      {
        id: '1',
        school: 'OO대학교',
        major: '컴퓨터공학과 졸업 예정 (학점 4.1/4.5)',
        period: '2018.03 - 2025.02',
      },
    ],
  },
  templateType: 'A',
  updatePersonalInfo: (info) =>
    set((state) => ({
      data: {
        ...state.data,
        personalInfo: { ...state.data.personalInfo, ...info },
      },
    })),
  updateTechStacks: (techStacks) =>
    set((state) => ({
      data: { ...state.data, techStacks },
    })),
  updateProjects: (projects) =>
    set((state) => ({
      data: { ...state.data, projects },
    })),
  updateWorkExperiences: (workExperiences) =>
    set((state) => ({
      data: { ...state.data, workExperiences },
    })),
  updateEducations: (educations) =>
    set((state) => ({
      data: { ...state.data, educations },
    })),
  setTemplateType: (templateType) => set({ templateType }),
}));

export const calculateCompletion = (data: ResumeData): number => {
  let score = 0;
  let totalWeights = 0;

  // Personal Info (40%)
  const pi = data.personalInfo;
  const piFields = ['name', 'role', 'email', 'phone', 'summary'];
  piFields.forEach((field) => {
    totalWeights += 1;
    if (pi[field as keyof typeof pi]) score += 1;
  });

  // Tech Stacks (20%)
  totalWeights += 1;
  if (data.techStacks.length > 0) score += 1;

  // Projects (20%)
  totalWeights += 1;
  if (data.projects.length > 0) score += 1;

  // Experience (10%)
  totalWeights += 1;
  if (data.workExperiences.length > 0) score += 1;

  // Education (10%)
  totalWeights += 1;
  if (data.educations.length > 0) score += 1;

  return Math.round((score / totalWeights) * 100);
};
