import { create } from 'zustand';
import { createClient } from '@/utils/supabase/client';

export interface Project {
  id: string;
  title: string;
  role: string;
  techStack: string;
  period: string; // "YYYY.MM - YYYY.MM" or "YYYY.MM - 진행 중"
  isCurrent?: boolean;
  summary?: string;
  type?: '개인' | '팀';
  teamSize?: number;
  roles: { title: string; description: string }[];
  achievements: string;
  troubleshooting: {
    title: string;
    situation?: string; // S: 문제 상황
    task?: string; // T: 해결 과제
    action?: string; // A: 수행 내용
    result?: string; // R: 결과 및 성과
  }[];
  links?: { label: string; url: string }[];
}

export interface Education {
  id: string;
  organization: string; // School or Bootcamp name
  major: string;
  period: string;
  isCurrent?: boolean;
  description?: string; // Achievements or details (bullet points)
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  isCurrent?: boolean;
  subDescription?: string; // 한줄 소개
  techStack?: string; // optional
  roles: { title: string; description: string }[];
  achievements: string;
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
    links: { label: string; url: string; title?: string }[];
    summary: string;
  };
  techStacks: TechStack[];
  projects: Project[];
  workExperiences: Experience[];
  educations: Education[];
  sectionOrder: string[];
}

interface ResumeMetadata {
  id: string;
  title: string;
  is_default: boolean;
  updated_at: string;
}

// 초기 빈 데이터 (Empty State)
export const EMPTY_RESUME_DATA: ResumeData = {
  personalInfo: {
    name: '',
    role: '',
    email: '',
    phone: '',
    links: [],
    summary: '',
  },
  techStacks: [],
  projects: [],
  workExperiences: [],
  educations: [],
  sectionOrder: [], // 기본적으로 선택 섹션은 모두 풀(Pool)에 위치하도록 비워둠
};

// 예시 데이터 (Dummy Data)
export const DUMMY_RESUME_DATA: ResumeData = {
  personalInfo: {
    name: '김겨울',
    role: 'Backend Engineer',
    email: 'winter.kim@example.com',
    phone: '010-1234-5678',
    links: [
      { label: 'GitHub', url: 'github.com/winterkim' },
      { label: 'Portfolio', url: 'winterkim.dev' },
    ],
    summary:
      '3년차 백엔드 개발자로서 확장 가능한 분산 시스템 설계에 깊은 관심을 가지고 있습니다. Spring Boot와 AWS를 활용한 대규모 트래픽 처리 경험이 있으며, 코드 품질 향상을 위한 TDD 도입을 주도했습니다. 비즈니스 문제를 기술로 해결하는 과정에서 오는 성취감을 즐깁니다.',
  },
  techStacks: [
    {
      category: 'Language',
      items: ['Java 17', 'Kotlin', 'Python', 'TypeScript'],
    },
    {
      category: 'Framework & Library',
      items: ['Spring Boot 3', 'JPA/Hibernate', 'NestJS', 'Django'],
    },
    {
      category: 'Infrastructure & DB',
      items: [
        'AWS (EC2, RDS, S3)',
        'Docker',
        'Kubernetes',
        'MySQL',
        'Redis',
        'MongoDB',
      ],
    },
    { category: 'Tools', items: ['Git', 'Jenkins', 'Jira', 'Postman'] },
  ],
  projects: [
    {
      id: '1',
      title: '이커머스 MSA 플랫폼 구축',
      role: 'Backend Lead',
      techStack: 'Spring Boot, Spring Cloud, Kafka, Redis, MySQL',
      period: '2025.01 - 진행 중',
      isCurrent: true,
      type: '팀',
      teamSize: 6,
      summary:
        '기존 모놀리식 아키텍처를 마이크로서비스(MSA)로 전환하여 유연성과 확장성을 확보한 대규모 이커머스 프로젝트입니다.',
      roles: [
        {
          title: '주문/결제 서비스 분리 및 설계',
          description:
            '주문 및 결제 도메인을 독립적인 마이크로서비스로 분리하여 배포 주기를 2주에서 3일로 단축했습니다.\nSaga 패턴을 적용하여 분산 트랜잭션의 데이터 정합성을 보장했습니다.',
        },
        {
          title: '이벤트 기반 아키텍처 도입',
          description:
            'Kafka를 활용한 비동기 이벤트 처리를 통해 주문 피크 타임의 시스템 부하를 50% 절감했습니다.',
        },
      ],
      achievements:
        '일일 트래픽 10만 건 처리가 가능한 아키텍처 구축\nAPI 응답 속도 평균 150ms 이내 유지',
      troubleshooting: [
        {
          title: '선착순 쿠폰 발급 시 동시성 이슈',
          situation:
            '이벤트 오픈 시 수천 건의 요청이 동시에 몰려 DB Lock으로 인한 타임아웃 및 초과 발급 문제가 발생했습니다.',
          task: 'DB 부하를 최소화하면서 100% 데이터 정합성을 보장하는 분산 락 시스템 구축',
          action:
            'Redis Lua Script를 활용하여 원자성(Atomicity)을 보장하고, 큐(Queue)를 도입하여 트래픽을 순차적으로 처리하도록 구현했습니다.',
          result:
            '초당 3,000건 이상의 요청에서도 데이터 부정합 0건 달성 및 서비스 가용성 확보',
        },
      ],
      links: [
        { label: 'GitHub', url: '#' },
        { label: 'Tech Blog', url: '#' },
      ],
    },
    {
      id: '2',
      title: '실시간 협업 화이트보드 서비스',
      role: 'Full Stack Developer',
      techStack: 'Node.js, Socket.io, React, Canvas API',
      period: '2024.06 - 2024.12',
      isCurrent: false,
      type: '개인',
      summary:
        'Websocket을 활용하여 다수의 사용자가 동시에 그림을 그리고 채팅할 수 있는 웹 애플리케이션입니다.',
      roles: [
        {
          title: '실시간 동기화 구현',
          description:
            'Socket.io를 이용하여 드로잉 데이터를 30ms 이내의 레이턴시로 전송하여 매끄러운 사용자 경험을 제공했습니다.',
        },
        {
          title: '데이터 최적화',
          description:
            '화이트보드 스냅샷 저장을 위해 브라우저 Canvas 데이터를 압축하고, RLE 알고리즘을 적용하여 저장 용량을 60% 줄였습니다.',
        },
      ],
      achievements:
        '개인 기술 블로그 포스팅 5회 작성 및 공유\nGitHub Stars 120개 달성',
      troubleshooting: [],
      links: [
        { label: 'Demo', url: '#' },
        { label: 'GitHub', url: '#' },
      ],
    },
  ],
  workExperiences: [
    {
      id: '1',
      company: '클라우드 솔루션 (Cloud Solutions)',
      position: 'Backend Developer',
      period: '2024.01 - 재직 중',
      isCurrent: true,
      subDescription: '기업용 SaaS 클라우드 모니터링 솔루션 개발',
      techStack: 'Kotlin, Spring Boot, Elasticsearch, Grafana',
      roles: [
        {
          title: '로그 수집 파이프라인 구축',
          description:
            '대용량 로그 데이터를 실시간으로 수집하고 분석하기 위해 Logstash와 Elasticsearch 클러스터를 구축/운영했습니다.\n기존 대비 검색 속도를 10배 이상 향상시켰습니다.',
        },
        {
          title: '알림 시스템 고도화',
          description:
            '장애 발생 시 담당자에게 즉시 알림을 발송하는 멀티 채널(Slack, Email, SMS) 알림 시스템을 재설계했습니다.',
        },
      ],
      achievements:
        '2024년 상반기 우수 사원 표창\n서비스 가용성(SLA) 99.99% 달성 기여',
    },
    {
      id: '2',
      company: '넥스트 스타트업',
      position: 'Junior Developer',
      period: '2022.03 - 2023.12',
      isCurrent: false,
      subDescription: 'O2O 배달 플랫폼 백엔드 개발',
      techStack: 'Python, Django Rest Framework, AWS',
      roles: [
        {
          title: 'API 성능 개선',
          description:
            'N+1 문제를 해결하고 DB 인덱싱을 최적화하여 메인 홈 화면 API 로딩 속도를 3초에서 0.5초로 단축했습니다.',
        },
      ],
      achievements: '초기 멤버로서 서비스 런칭부터 사용자 1만 명 달성까지 기여',
    },
  ],
  educations: [
    {
      id: '1',
      organization: '스파르타 코딩클럽',
      major: '내일배움캠프 Node.js 심화 트랙 (최우수 수료)',
      period: '2024.08 - 2024.12',
      isCurrent: false,
      description:
        '약 5개월간의 몰입형 부트캠프 과정을 통해 현업 수준의 프로젝트 협업 방식을 익혔습니다.\n최종 프로젝트에서 팀장을 맡아 리더십을 발휘하고 최우수상(1등)을 수상했습니다.',
    },
    {
      id: '2',
      organization: '한국대학교',
      major: '컴퓨터공학과 (학점 4.2/4.5)',
      period: '2016.03 - 2022.02',
      isCurrent: false,
      description:
        '자료구조, 운영체제, 네트워크 등 CS 전공 지식을 탄탄히 다졌습니다.\n알고리즘 소모임 회장으로 활동하며 교내 알고리즘 대회 대상을 수상했습니다.',
    },
  ],
  sectionOrder: ['techStacks', 'workExperiences', 'projects', 'educations'],
};

interface ResumeStore {
  data: ResumeData;
  templateType: 'A' | 'B';
  resumes: ResumeMetadata[];
  currentResumeId: string | null;
  isLoading: boolean;

  // Actions
  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void;
  updateTechStacks: (stacks: TechStack[]) => void;
  updateProjects: (projects: Project[]) => void;
  updateWorkExperiences: (experiences: Experience[]) => void;
  updateEducations: (educations: Education[]) => void;
  updateSectionOrder: (order: string[]) => void;
  setTemplateType: (type: 'A' | 'B') => void;
  setData: (data: ResumeData) => void;
  fillWithDummyData: () => void;
  addSection: (sectionId: string) => void;
  removeSection: (sectionId: string) => void;

  // Supabase Actions
  fetchAllResumes: () => Promise<void>;
  fetchResumeById: (id: string) => Promise<void>;
  saveResume: () => Promise<void>;
  createResume: (title?: string) => Promise<string | undefined>;
  deleteResume: (id: string) => Promise<void>;
  updateResumeTitle: (id: string, title: string) => Promise<void>;
  setCurrentResumeId: (id: string) => void;
  updateResumeData: (id: string, data: Partial<ResumeData>) => void;

  // Backward compatibility
  fetchResume: () => Promise<void>;
}

export const useResumeStore = create<ResumeStore>((set, get) => ({
  data: EMPTY_RESUME_DATA,
  templateType: 'A',

  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) =>
    set((state: ResumeStore) => ({
      data: {
        ...state.data,
        personalInfo: { ...state.data.personalInfo, ...info },
      },
    })),
  updateTechStacks: (techStacks: TechStack[]) =>
    set((state: ResumeStore) => ({
      data: { ...state.data, techStacks },
    })),
  updateProjects: (projects: Project[]) =>
    set((state: ResumeStore) => ({
      data: { ...state.data, projects },
    })),
  updateWorkExperiences: (workExperiences: Experience[]) =>
    set((state: ResumeStore) => ({
      data: { ...state.data, workExperiences },
    })),
  updateEducations: (educations: Education[]) =>
    set((state: ResumeStore) => ({
      data: { ...state.data, educations },
    })),
  updateSectionOrder: (sectionOrder: string[]) =>
    set((state: ResumeStore) => ({
      data: { ...state.data, sectionOrder },
    })),
  addSection: (sectionId: string) =>
    set((state: ResumeStore) => {
      if (state.data.sectionOrder.includes(sectionId)) return state;
      return {
        data: {
          ...state.data,
          sectionOrder: [...state.data.sectionOrder, sectionId],
        },
      };
    }),
  removeSection: (sectionId: string) =>
    set((state: ResumeStore) => ({
      data: {
        ...state.data,
        sectionOrder: state.data.sectionOrder.filter((id) => id !== sectionId),
      },
    })),
  setTemplateType: (templateType: 'A' | 'B') => set({ templateType }),

  isLoading: false,
  resumes: [],
  currentResumeId: null,

  setData: (data: ResumeData) => set({ data }),
  fillWithDummyData: () => set({ data: { ...DUMMY_RESUME_DATA } }),

  setCurrentResumeId: (id: string) => set({ currentResumeId: id }),

  fetchAllResumes: async () => {
    const supabase = createClient();
    set({ isLoading: true });
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('resumes')
        .select('id, title, is_default, updated_at')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) throw error;
      set({ resumes: data || [] });

      // If no currentResumeId, set to default or first one
      if (data && data.length > 0 && !get().currentResumeId) {
        const defaultResume = data.find((r) => r.is_default) || data[0];
        set({ currentResumeId: defaultResume.id });
      }
    } catch (error) {
      console.error('Error fetching all resumes:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchResumeById: async (id: string) => {
    const supabase = createClient();
    set({ isLoading: true });
    try {
      const { data: resume, error } = await supabase
        .from('resumes')
        .select('content')
        .eq('id', id)
        .single();

      if (error) throw error;
      if (resume?.content) {
        set({ data: resume.content, currentResumeId: id });
      }
    } catch (error) {
      console.error('Error fetching resume by id:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  // Backward compatibility
  fetchResume: async () => {
    await get().fetchAllResumes();
    const currentId = get().currentResumeId;
    if (currentId) {
      await get().fetchResumeById(currentId);
    }
  },

  saveResume: async () => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const { currentResumeId, data: currentData } = get();

    if (!user || !currentResumeId) return;

    const { error } = await supabase
      .from('resumes')
      .update({
        content: currentData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', currentResumeId);

    if (error) {
      console.error('Error saving resume:', error);
      throw error;
    }
  },

  createResume: async (title = '새 이력서'): Promise<string | undefined> => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    // 초기값은 항상 빈 데이터로 생성
    const initialData = EMPTY_RESUME_DATA;

    const { data, error } = await supabase
      .from('resumes')
      .insert({
        user_id: user.id,
        title,
        content: initialData,
        is_default: false,
      })
      .select('id')
      .single();

    if (error) {
      console.error('Error creating resume:', error);
      return;
    }

    await get().fetchAllResumes();
    return data.id;
  },

  deleteResume: async (id: string) => {
    const supabase = createClient();
    const { error } = await supabase.from('resumes').delete().eq('id', id);

    if (error) {
      console.error('Error deleting resume:', error);
      return;
    }

    const state = get();
    if (state.currentResumeId === id) {
      set({ currentResumeId: null });
    }
    await state.fetchAllResumes();
  },

  updateResumeTitle: async (id: string, title: string) => {
    const supabase = createClient();
    const { error } = await supabase
      .from('resumes')
      .update({ title })
      .eq('id', id);

    if (error) {
      console.error('Error updating resume title:', error);
      return;
    }

    await get().fetchAllResumes();
  },

  updateResumeData: (id: string, partialData: Partial<ResumeData>) => {
    set((state) => ({
      data: { ...state.data, ...partialData },
    }));
  },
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

  // Social Links (included in Personal Info completion)
  totalWeights += 1;
  if (pi.links.length > 0) score += 1;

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
