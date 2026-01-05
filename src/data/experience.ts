import type { Locale } from "./i18n";

export type ExperienceEntry = {
  company: string;
  role: string;
  start: string; // YYYY-MM
  end: string;
  summary: string;
  achievements: string[];
};

type ExperienceDefinition = Omit<ExperienceEntry, "company" | "role" | "summary" | "achievements"> & {
  translations: Record<Locale, Pick<ExperienceEntry, "company" | "role" | "summary" | "achievements">>;
};

const locales: Locale[] = ["ko", "ja", "en"];

const experienceDefinitions: ExperienceDefinition[] = [
  {
    start: "2023-04",
    end: "Present",
    translations: {
      en: {
        company: "Flux Product Studio",
        role: "Senior Front-end Engineer",
        summary:
          "Leading the Growth squad in evolving our design system and building motion-rich funnels across web + native.",
        achievements: [
          "Launched a Next.js App Router migration that reduced TTFB by 28% and cut bundle size 18%.",
          "Introduced a shared motion library aligning marketing + product systems, improving brand consistency.",
          "Mentored 4 engineers on accessibility + performance budgets, adding CI checks for Lighthouse KPIs.",
        ],
      },
      ko: {
        company: "Flux Product Studio",
        role: "시니어 프런트엔드 엔지니어",
        summary:
          "웹과 네이티브 전반에서 모션이 풍부한 퍼널을 구축하고 디자인 시스템을 고도화하는 Growth 스쿼드를 리드했습니다.",
        achievements: [
          "Next.js App Router 마이그레이션을 주도해 TTFB를 28% 낮추고 번들 크기를 18% 줄였습니다.",
          "마케팅과 프로덕트 시스템을 정렬하는 공유 모션 라이브러리를 도입해 브랜드 일관성을 강화했습니다.",
          "4명의 엔지니어에게 접근성과 성능 버짓을 멘토링하고 Lighthouse KPI에 대한 CI 검증을 추가했습니다.",
        ],
      },
      ja: {
        company: "Flux Product Studio",
        role: "シニアフロントエンドエンジニア",
        summary:
          "成長チームを率いてデザインシステムを進化させ、Web/ネイティブのモーションリッチなファネルを構築しました。",
        achievements: [
          "Next.js App Router への移行をリードし、TTFBを28%、バンドルサイズを18%削減。",
          "マーケ/プロダクト両システムを揃える共有モーションライブラリを導入し、ブランド一貫性を向上。",
          "4名のエンジニアにアクセシビリティとパフォーマンスバジェットを指導し、Lighthouse KPI のCIチェックを追加。",
        ],
      },
    },
  },
  {
    start: "2020-02",
    end: "2023-03",
    translations: {
      en: {
        company: "Northwind SaaS Platform",
        role: "Staff UI Engineer",
        summary:
          "Partnered with product + research to ship enterprise workflows spanning dashboards, automation, and billing surfaces.",
        achievements: [
          "Bootstrapped a token-driven component library adopted by six teams inside one quarter.",
          "Set up real user monitoring dashboards with UX SLOs, catching regressions before they shipped.",
          "Piloted cross-platform accessibility reviews that drove 40% fewer support tickets for screen reader users.",
        ],
      },
      ko: {
        company: "Northwind SaaS Platform",
        role: "스태프 UI 엔지니어",
        summary:
          "프로덕트·리서치 팀과 협업해 대시보드, 자동화, 과금 경험을 아우르는 엔터프라이즈 워크플로를 구축했습니다.",
        achievements: [
          "토큰 기반 컴포넌트 라이브러리를 시드해 한 분기 내 6개 팀이 도입했습니다.",
          "UX SLO가 포함된 실사용자 모니터링 대시보드를 구성해 배포 전 회귀를 포착했습니다.",
          "크로스 플랫폼 접근성 리뷰를 파일럿해 화면 읽기 사용자 지원 티켓을 40% 줄였습니다.",
        ],
      },
      ja: {
        company: "Northwind SaaS Platform",
        role: "スタッフUIエンジニア",
        summary:
          "プロダクト/リサーチと組み、ダッシュボード・自動化・課金をまたぐエンタープライズワークフローを構築。",
        achievements: [
          "トークンドリブンなコンポーネントライブラリを立ち上げ、1四半期で6チームが採用。",
          "UX SLO付きのリアルユーザーモニタリングダッシュボードを整備し、出荷前に回帰を検知。",
          "クロスプラットフォームのアクセシビリティレビューを先導し、スクリーンリーダー関連の問い合わせを40%削減。",
        ],
      },
    },
  },
  {
    start: "2017-01",
    end: "2019-12",
    translations: {
      en: {
        company: "Acme Commerce",
        role: "Senior Product Engineer",
        summary:
          "Owned the customer checkout and subscription surfaces during a high-growth period, balancing conversion + maintainability.",
        achievements: [
          "Built a server-driven UI experiment framework that allowed marketing to iterate weekly without deploys.",
          "Optimized cart + checkout flows, netting a 9% uplift in conversion across mobile web.",
          "Co-led hiring and onboarding programs for the front-end practice, scaling the team from 4 to 12 engineers.",
        ],
      },
      ko: {
        company: "Acme Commerce",
        role: "시니어 프로덕트 엔지니어",
        summary:
          "고성장 구간 동안 체크아웃과 구독 플로우를 책임지며 전환율과 유지보수성을 균형 있게 관리했습니다.",
        achievements: [
          "서버 주도 UI 실험 프레임워크를 구축해 마케팅 팀이 배포 없이 주 단위 실험을 수행하도록 했습니다.",
          "장바구니·결제 플로우를 최적화해 모바일 웹 전환율을 9% 끌어올렸습니다.",
          "프런트엔드 채용과 온보딩 프로그램을 공동 리드하며 팀을 4명에서 12명으로 확장했습니다.",
        ],
      },
      ja: {
        company: "Acme Commerce",
        role: "シニアプロダクトエンジニア",
        summary:
          "ハイグロース期のチェックアウト/サブスクリプション体験を担当し、CVRと保守性のバランスを取りました。",
        achievements: [
          "サーバードリブンなUI実験フレームワークを構築し、マーケがデプロイなしで毎週施策を試せるように。",
          "カートとチェックアウト導線を最適化し、モバイルWebの転換率を9%向上。",
          "フロントエンド組織の採用とオンボーディングを共同リードし、4名から12名へ拡大。",
        ],
      },
    },
  },
];

export const experienceTimeline: Record<Locale, ExperienceEntry[]> = locales.reduce(
  (acc, locale) => {
    acc[locale] = experienceDefinitions.map((experience) => ({
      start: experience.start,
      end: experience.end,
      ...experience.translations[locale],
    }));
    return acc;
  },
  {} as Record<Locale, ExperienceEntry[]>,
);
