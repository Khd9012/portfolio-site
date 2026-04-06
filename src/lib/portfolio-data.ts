export type PortfolioEntry = {
  category: string;
  title: string;
  description: string;
  highlights: string[];
};

export const portfolioEntries: PortfolioEntry[] = [
  {
    category: "Brand archive",
    title: "콘텐츠, 이미지, 링크를 한 페이지에서 정리하는 포트폴리오",
    description:
      "작업 하나마다 요약, 역할, 사용 기술, 결과를 짧게 읽히도록 구성한 대표 프로젝트 레이아웃입니다.",
    highlights: ["요약 중심 소개", "기술 태그 확장 가능", "Supabase 목록 연동"],
  },
  {
    category: "Case study",
    title: "과정과 결과를 같이 보여주는 상세형 작업 페이지",
    description:
      "기획 배경부터 결과까지 길게 설명할 수 있는 형태입니다. 이미지, 회고, 외부 링크 블록을 나중에 추가하기 쉽습니다.",
    highlights: ["상세 페이지 확장", "이미지 갤러리 추가 가능", "회고/문제 해결 정리"],
  },
  {
    category: "Operations",
    title: "운영 중인 작업을 계속 추가하는 개인 아카이브 구조",
    description:
      "정적인 소개 사이트가 아니라, 시간이 지날수록 항목이 쌓이는 아카이브에 가깝게 설계했습니다.",
    highlights: ["CRUD 구조 대응", "비공개 초안 저장 가능", "정렬/필터 확장 가능"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Supabase", "PostgreSQL", "Server Actions", "API Routes"],
  },
  {
    title: "Content",
    items: ["프로젝트 설명 정리", "이미지 큐레이션", "링크 아카이빙"],
  },
  {
    title: "Workflow",
    items: ["관리자 작성 화면", "배포", "데이터 업데이트", "접근 제어"],
  },
];

export const timeline = [
  {
    period: "2024 - now",
    title: "개인 작업과 실험을 한곳에 모으는 아카이브 구축",
    description:
      "작업물을 흩어두지 않고 다시 꺼내보기 쉬운 구조로 정리하는 데 초점을 둔 개인 포트폴리오 운영.",
  },
  {
    period: "2023 - 2024",
    title: "콘텐츠 중심 웹 페이지와 소규모 서비스 제작",
    description:
      "정보 전달과 기록이 중요한 페이지를 만들면서 레이아웃, 구조화, 게시 흐름을 함께 개선.",
  },
  {
    period: "Next",
    title: "Supabase 기반 관리자 페이지와 인증 연결",
    description:
      "직접 프로젝트를 추가하고 공개 여부를 바꿀 수 있는 운영형 포트폴리오로 확장 예정.",
  },
];
