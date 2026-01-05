import type { Locale } from "./i18n";

export type ProjectLink = {
  live?: string;
  github?: string;
};

export type Project = {
  title: string;
  description: string;
  year: string;
  tech: string[];
  role: string;
  highlights: string[];
  image: string;
  links: ProjectLink;
};

type ProjectDefinition = Omit<Project, "title" | "description" | "role" | "highlights"> & {
  translations: Record<Locale, Pick<Project, "title" | "description" | "role" | "highlights">>;
};

const locales: Locale[] = ["ko", "ja", "en"];

const projectDefinitions: ProjectDefinition[] = [
  {
    year: "2024",
    tech: ["Next.js", "TypeScript", "tRPC", "Tailwind", "Framer Motion"],
    image: "/images/projects/pulse-analytics.png",
    links: {
      live: "https://pulse.yunsu.dev",
      github: "https://github.com/yunsux/pulse-analytics",
    },
    translations: {
      en: {
        title: "Pulse Analytics Platform",
        description:
          "Realtime product analytics dashboards blending live funnels, feature health scores, and anomaly alerts for growth teams.",
        role: "Lead Front-end Engineer",
        highlights: [
          "Shipped sub-second drilldowns over 50M events with streamed hydration and suspense caching.",
          "Built motion-first component kit shared across growth and ops squads, reducing duplicated UI by 40%.",
          "Partnered with design to codify data viz accessibility standards across light/dark themes.",
        ],
      },
      ko: {
        title: "Pulse 분석 플랫폼",
        description:
          "라이브 퍼널, 기능 건강 지표, 이상 탐지를 결합한 실시간 제품 분석 대시보드로 그로스 팀을 지원합니다.",
        role: "리드 프런트엔드 엔지니어",
        highlights: [
          "스트리밍 하이드레이션과 서스펜스 캐싱으로 5천만 건 이상의 이벤트를 1초 미만 지연으로 파고들 수 있게 했습니다.",
          "그로스·운영 스쿼드가 공유하는 모션 중심 컴포넌트 키트를 구축해 중복 UI를 40% 줄였습니다.",
          "디자인 팀과 함께 라이트/다크 테마 전반에 적용할 데이터 시각화 접근성 기준을 정립했습니다.",
        ],
      },
      ja: {
        title: "Pulse アナリティクスプラットフォーム",
        description:
          "ライブファネル、機能健全性スコア、異常検知を組み合わせたリアルタイム分析ダッシュボードで、グロースチームの意思決定を支援しました。",
        role: "リードフロントエンドエンジニア",
        highlights: [
          "ストリーミングハイドレーションとサスペンスキャッシュにより、5,000万件超のイベントを1秒未満で深掘りできる分析を実現。",
          "グロース/オペレーションチーム共通のモーションファーストなコンポーネントキットを構築し、重複UIを40%削減。",
          "デザインと連携してライト/ダーク両テーマに対応するデータ可視化アクセシビリティ基準を策定。",
        ],
      },
    },
  },
  {
    year: "2023",
    tech: ["React", "WebRTC", "Zustand", "Tailwind", "Radix UI"],
    image: "/images/projects/sirius-collab.png",
    links: {
      live: "https://sirius.yunsu.dev",
      github: "https://github.com/yunsux/sirius-suite",
    },
    translations: {
      en: {
        title: "Sirius Collaboration Suite",
        description:
          "Multiplayer whiteboarding surface with presence cursors, async annotations, and granular sharing controls.",
        role: "Product Engineer",
        highlights: [
          "Delivered optimistic CRDT syncing with less than 120ms perceived latency for 20 concurrent editors.",
          "Introduced guided onboarding flows that boosted activation by 18% within the first month.",
          "Implemented audit-ready activity logs and role-based permissions for enterprise rollout.",
        ],
      },
      ko: {
        title: "Sirius 협업 스위트",
        description:
          "프레즌스 커서, 비동기 주석, 세밀한 공유 제어를 갖춘 멀티플레이어 화이트보드 경험을 제공했습니다.",
        role: "프로덕트 엔지니어",
        highlights: [
          "20명의 동시 편집자에게 120ms 미만의 체감 지연을 주는 낙관적 CRDT 동기화를 구축했습니다.",
          "온보딩 가이드를 도입해 첫 달 내 활성화율을 18% 끌어올렸습니다.",
          "엔터프라이즈 론칭을 위해 감사를 통과할 수 있는 활동 로그와 역할 기반 권한 체계를 구현했습니다.",
        ],
      },
      ja: {
        title: "Sirius コラボレーションスイート",
        description:
          "プレゼンスカーソル、非同期注釈、詳細な共有コントロールを備えたマルチプレイヤーホワイトボード体験です。",
        role: "プロダクトエンジニア",
        highlights: [
          "20人同時編集でも120ms未満の体感レイテンシーに抑える楽観的CRDT同期を提供。",
          "ガイド付きオンボーディングを導入し、初月のアクティベーション率を18%向上。",
          "エンタープライズ展開に向け、監査対応のアクティビティログとロールベースアクセス制御を実装。",
        ],
      },
    },
  },
  {
    year: "2022",
    tech: ["Next.js", "GraphQL", "Apollo", "Tailwind", "D3.js"],
    image: "/images/projects/atlas-pricing.png",
    links: {
      live: "https://atlas.yunsu.dev",
      github: "https://github.com/yunsux/atlas-pricing",
    },
    translations: {
      en: {
        title: "Atlas Pricing Engine",
        description:
          "Dynamic pricing intelligence tool generating SKU recommendations backed by market signals and inventory health.",
        role: "Senior Front-end Engineer",
        highlights: [
          "Crafted modular chart primitives powering cross-team experimentation without rework.",
          "Migrated marketing site + app shell to Next.js App Router to unify content authoring and product surfaces.",
          "Led accessibility push hitting WCAG AA compliance across all revenue-critical flows.",
        ],
      },
      ko: {
        title: "Atlas 가격 엔진",
        description:
          "시장 신호와 재고 상태를 기반으로 SKU 추천을 생성하는 동적인 가격 인텔리전스 도구입니다.",
        role: "시니어 프런트엔드 엔지니어",
        highlights: [
          "모듈형 차트 프리미티브를 만들어 팀 간 실험을 재작업 없이 확장했습니다.",
          "마케팅 사이트와 앱 셸을 Next.js App Router로 마이그레이션해 콘텐츠와 제품 경험을 통합했습니다.",
          "매출 핵심 플로우 전반에서 WCAG AA 접근성을 달성하도록 이끌었습니다.",
        ],
      },
      ja: {
        title: "Atlas プライシングエンジン",
        description:
          "市場シグナルと在庫状況をもとにSKU推奨を生成するダイナミックな価格インテリジェンスツールです。",
        role: "シニアフロントエンドエンジニア",
        highlights: [
          "再実装なしでチーム横断の実験を支えるモジュラーなチャートプリミティブを構築。",
          "マーケティングサイトとアプリシェルをNext.js App Routerへ移行し、コンテンツ/プロダクト体験を統一。",
          "収益に直結する全フローでWCAG AAのアクセシビリティ達成をリード。",
        ],
      },
    },
  },
];

export const projects: Record<Locale, Project[]> = locales.reduce(
  (acc, locale) => {
    acc[locale] = projectDefinitions.map((project) => ({
      year: project.year,
      tech: project.tech,
      image: project.image,
      links: project.links,
      ...project.translations[locale],
    }));
    return acc;
  },
  {} as Record<Locale, Project[]>,
);
