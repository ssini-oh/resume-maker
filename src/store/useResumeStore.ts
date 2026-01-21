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
  roles: { title: string; description: string }[];
  achievements: string;
  troubleshooting: { title: string; process: string; result: string }[];
  responsibilities?: { group: string; content: string }[]; // Deprecated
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
        roles: [
          {
            title: '실시간 채팅 시스템 구현',
            description:
              'WebSocket 및 STOMP 프로토콜을 활용하여 실시간 1:1 채팅 기능을 구현했습니다.\nRedis Pub/Sub을 도입하여 다중 서버 환경에서도 정합성 있는 메시지 전송을 보장했습니다.',
          },
          {
            title: '검색 성능 최적화',
            description:
              '자주 조회되는 검색어에 대해 Redis Caching을 적용하여 DB 부하를 40% 감소시키고 응답 속도를 개선했습니다.',
          },
        ],
        achievements:
          '일평균 활성 사용자 500명 달성 시뮬레이션 테스트 통과\nAPI 응답 속도 평균 200ms → 80ms 단축',
        troubleshooting: [
          {
            title: '재고 차감 시 동시성 이슈 발생',
            process:
              '인기 상품 주문 시 다수의 트랜잭션이 동시에 재고 데이터에 접근하여 Deadlock 및 수량 불일치 현상이 발생했습니다.',
            result:
              'Optimistic Lock(낙관적 락)을 적용하여 데이터 정합성을 보장하고, 충돌 발생 시 비즈니스 로직 레벨에서 재시도를 처리하여 사용자 경험을 유지했습니다.',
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
        roles: [
          {
            title: '인증/인가 보안 시스템 구축',
            description:
              'Spring Security와 JWT를 활용하여 Stateless한 인증 시스템을 구축하고, Refresh Token Rotation 방식을 적용하여 보안성을 강화했습니다.',
          },
          {
            title: '테스트 주도 개발(TDD) 적용',
            description:
              'JUnit5를 활용하여 80% 이상의 단위 테스트 커버리지를 달성하고, RestDocs를 통해 API 문서를 자동화했습니다.',
          },
        ],
        achievements: 'GitHub Star 50개 달성\n오픈 소스 기여 경험 확보',
        troubleshooting: [],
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
