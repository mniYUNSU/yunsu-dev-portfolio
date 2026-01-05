import type { SkillCategoryId, SkillLevel } from "./skills";

export type Locale = "ko" | "ja" | "en";

type SectionTranslation = {
  title: string;
};

type NavbarTranslations = {
  brand: {
    name: string;
    badge: string;
  };
  links: Record<
    "home" | "about" | "projects" | "skills" | "experience" | "contact",
    string
  >;
  cta: string;
  labels: {
    openMenu: string;
    closeMenu: string;
    primaryNav: string;
    mobileNav: string;
    navigate: string;
    swipeHint: string;
  };
};

type HeroTranslations = {
  badge: string;
  title: string;
  description: string;
  highlightLabel: string;
  highlightDescription: string;
  primaryCta: string;
  secondaryCta: string;
  socialAriaLabel: string;
};

type AboutTranslations = {
  intro: string;
  detail: string;
  factsLabel: string;
  facts: { label: string; value: string; detail: string }[];
  techStackAriaLabel: string;
  current: {
    label: string;
    role: string;
    bullets: string[];
  };
};

type SkillsTranslations = {
  description: string;
  aria: {
    categories: string;
  };
  categories: Record<SkillCategoryId, { label: string; description: string }>;
  levels: Record<SkillLevel, string>;
};

type ProjectsTranslations = {
  intro: string;
  viewProject: string;
  moreDetails: string;
  modal: {
    highlights: string;
    visitCta: string;
    repoCta: string;
    closeLabel: string;
  };
};

type ExperienceTranslations = {
  intro: string;
  presentLabel: string;
};

type ContactTranslations = {
  intro: string;
  emailPrompt: string;
  emailLinkLabel: string;
  submitCta: string;
  submitting: string;
  form: {
    labels: {
      name: string;
      email: string;
      message: string;
      company: string;
    };
    placeholders: {
      name: string;
      email: string;
      message: string;
    };
    errors: {
      nameRequired: string;
      emailInvalid: string;
      messageMin: string;
    };
    honeypot: {
      title: string;
      description: string;
    };
    success: {
      title: string;
      description: string;
    };
    error: {
      title: string;
      description: string;
    };
  };
};

type Translations = {
  navbar: NavbarTranslations;
  hero: HeroTranslations;
  sections: {
    about: SectionTranslation;
    projects: SectionTranslation;
    skills: SectionTranslation;
    experience: SectionTranslation;
    contact: SectionTranslation;
  };
  about: AboutTranslations;
  skills: SkillsTranslations;
  projects: ProjectsTranslations;
  experience: ExperienceTranslations;
  contact: ContactTranslations;
};

export const defaultLocale: Locale = "ko";

export const messages: Record<Locale, Translations> = {
  ko: {
    navbar: {
      brand: {
        name: "Yunsu.dev",
        badge: "포트폴리오",
      },
      links: {
        home: "홈",
        about: "소개",
        projects: "프로젝트",
        skills: "기술",
        experience: "경력",
        contact: "문의",
      },
      cta: "연락하기",
      labels: {
        openMenu: "내비게이션 열기",
        closeMenu: "내비게이션 닫기",
        primaryNav: "주 내비게이션",
        mobileNav: "모바일 내비게이션",
        navigate: "섹션 이동",
        swipeHint: "아래로 스와이프",
      },
    },
    hero: {
      badge: "김윤수 · 제품 중심 프런트엔드",
      title:
        "몰입감 있고 접근 가능한 제품 경험을 만드는 시니어 프런트엔드 엔지니어입니다.",
      description:
        "React, Next.js, 모션 시스템으로 견고한 고객 여정을 설계하며 디자인과 엔지니어링을 잇고 디바이스 전반에서 매끄러운 경험을 만듭니다.",
      highlightLabel: "현재",
      highlightDescription:
        "성장 단계 제품을 위한 디자인 시스템과 모션 전략을 리드하고 있습니다.",
      primaryCta: "프로젝트 살펴보기",
      secondaryCta: "문의하기",
      socialAriaLabel: "소셜 미디어",
    },
    sections: {
      about: { title: "소개" },
      projects: { title: "프로젝트" },
      skills: { title: "기술 스택" },
      experience: { title: "경력" },
      contact: { title: "문의하기" },
    },
    about: {
      intro:
        "의도를 인터페이스로 번역하고 디자인·프로덕트·엔지니어링과 파트너십을 맺어 정교하고 일관된 경험을 출시합니다. 모든 빌드는 사용성, 모션 시스템, 퍼포먼스 예산 사이 균형을 맞춥니다.",
      detail:
        "최근에는 디자인 시스템 거버넌스, App Router 롤아웃, 접근 가능한 애니메이션 코칭을 진행했습니다. 복잡한 제품 면을 고객이 신뢰하는 여정으로 단순화하는 일을 좋아합니다.",
      factsLabel: "한눈에 보기",
      facts: [
        {
          label: "경력",
          value: "8년+",
          detail: "프로덕트 중심 팀",
        },
        {
          label: "집중 분야",
          value: "디자인 시스템 & 모션",
          detail: "App Router, 접근성, DX",
        },
        {
          label: "위치",
          value: "서울 ↔ 리모트",
          detail: "UTC+09",
        },
      ],
      techStackAriaLabel: "선호 기술 스택",
      current: {
        label: "최근에는",
        role: "시니어 프런트엔드 엔지니어 · Product Studio",
        bullets: [
          "공유 모션 프리미티브와 함께 App Router 도입 프로그램을 리드.",
          "5개 이상의 팀이 쓰는 토큰 기반 디자인 시스템을 확장.",
          "포용적인 애니메이션과 DX 워크플로를 엔지니어들에게 코칭.",
        ],
      },
    },
    skills: {
      description:
        "UI/UX 장인 정신, 모션과 퍼포먼스 예산, 빠르게 움직이는 팀의 DX에 집중하는 프로덕트 마인드 엔지니어입니다.",
      aria: {
        categories: "기술 카테고리",
      },
      categories: {
        frontend: {
          label: "프런트엔드",
          description:
            "모션 우선 React 빌드, 견고한 App Router 아키텍처, 접근 가능한 시스템을 만듭니다.",
        },
        mobile: {
          label: "모바일",
          description:
            "SwiftUI와 React Native로 웹 경험과 동일한 정교함을 전달합니다.",
        },
        backend: {
          label: "백엔드",
          description:
            "프런트엔드를 빠르게 유지하는 타입 안전 API와 인프라를 설계합니다.",
        },
        tools: {
          label: "도구",
          description:
            "디자인 시스템 거버넌스와 테스트, 자동화를 전파해 팀이 효율적으로 일하게 합니다.",
        },
      },
      levels: {
        advanced: "상급",
        intermediate: "중급",
        beginner: "초급",
      },
    },
    projects: {
      intro:
        "프로덕트·디자인·데이터 팀과 긴밀히 협업하여 측정 가능한 결과를 만들어 냈습니다. 최근 사이클에서 선별한 프로젝트입니다.",
      viewProject: "프로젝트 보기",
      moreDetails: "자세히 보기",
      modal: {
        highlights: "하이라이트",
        visitCta: "라이브 사이트 방문",
        repoCta: "저장소 보기",
        closeLabel: "프로젝트 상세 닫기",
      },
    },
    experience: {
      intro:
        "스타트업과 성장 단계 팀에서 제품 전략, 모션 시스템, 개발자 경험 사이 균형을 잡았습니다.",
      presentLabel: "현재",
    },
    contact: {
      intro:
        "새 제품을 출시하든 기존 경험을 고도화하든, 프런트엔드 로드맵과 모션, DX 전략을 함께 설계할 수 있습니다.",
      emailPrompt: "이메일이 편하신가요?",
      emailLinkLabel: "hello@yunsu.dev",
      submitCta: "메시지 보내기",
      submitting: "전송 중...",
      form: {
        labels: {
          name: "이름",
          email: "이메일",
          message: "프로젝트 상세",
          company: "회사",
        },
        placeholders: {
          name: "홍길동",
          email: "you@example.com",
          message: "목표, 일정, 기대 성과를 공유해주세요.",
        },
        errors: {
          nameRequired: "이름을 입력해주세요.",
          emailInvalid: "올바른 이메일을 입력해주세요.",
          messageMin: "조금 더 구체적으로 작성해주세요. (최소 10자)",
        },
        honeypot: {
          title: "문제가 발생했습니다",
          description: "페이지를 새로고침한 뒤 다시 시도해주세요.",
        },
        success: {
          title: "감사합니다! 곧 연락드릴게요.",
          description: "1~2영업일 내 회신드릴게요.",
        },
        error: {
          title: "전송에 실패했습니다",
          description: "지금은 메시지를 보낼 수 없습니다. hello@yunsu.dev로 직접 연락해주세요.",
        },
      },
    },
  },
  ja: {
    navbar: {
      brand: {
        name: "Yunsu.dev",
        badge: "ポートフォリオ",
      },
      links: {
        home: "ホーム",
        about: "紹介",
        projects: "プロジェクト",
        skills: "スキル",
        experience: "経験",
        contact: "お問い合わせ",
      },
      cta: "連絡する",
      labels: {
        openMenu: "ナビゲーションを開く",
        closeMenu: "ナビゲーションを閉じる",
        primaryNav: "メインナビゲーション",
        mobileNav: "モバイルナビゲーション",
        navigate: "セクションを移動",
        swipeHint: "下にスワイプ",
      },
    },
    hero: {
      badge: "キム・ユンス · プロダクト志向のフロントエンド",
      title:
        "没入感がありアクセシブルなプロダクト体験を設計するシニアフロントエンドエンジニアです。",
      description:
        "React・Next.js・モーションシステムで堅牢なカスタマージャーニーを構築し、デザインとエンジニアリングの橋渡しをしてどのデバイスでも自然な体験を届けます。",
      highlightLabel: "現在",
      highlightDescription:
        "成長段階のプロダクトに向けたデザインシステムとモーション戦略をリードしています。",
      primaryCta: "実績を見る",
      secondaryCta: "連絡する",
      socialAriaLabel: "ソーシャルメディア",
    },
    sections: {
      about: { title: "紹介" },
      projects: { title: "プロジェクト" },
      skills: { title: "スキル" },
      experience: { title: "経験" },
      contact: { title: "お問い合わせ" },
    },
    about: {
      intro:
        "意図をインターフェースへ落とし込み、デザイン・プロダクト・エンジニアリングと連携して一貫性のある体験をリリースします。すべての実装でユーザビリティ、モーション、パフォーマンスのバランスを取ります。",
      detail:
        "直近はデザインシステムのガバナンス、App Router 展開、アクセシブルなアニメーション指導に携わりました。複雑なプロダクトを信頼できる顧客ジャーニーへとシンプルにするのが好きです。",
      factsLabel: "概要",
      facts: [
        {
          label: "経験年数",
          value: "8年以上",
          detail: "プロダクト主導のチーム",
        },
        {
          label: "注力領域",
          value: "デザインシステム & モーション",
          detail: "App Router, アクセシビリティ, DX",
        },
        {
          label: "拠点",
          value: "ソウル ↔ リモート",
          detail: "UTC+09",
        },
      ],
      techStackAriaLabel: "お気に入りの技術スタック",
      current: {
        label: "現在取り組んでいること",
        role: "シニアフロントエンドエンジニア · Product Studio",
        bullets: [
          "共有モーションプリミティブと共に App Router の導入プログラムを主導。",
          "5つ以上のチームが利用するトークンドリブンなデザインシステムをスケール。",
          "インクルーシブなアニメーションとDXワークフローをエンジニアへ指導。",
        ],
      },
    },
    skills: {
      description:
        "UI/UXのクラフト、モーション & パフォーマンスバジェット、俊敏なチームのDXにフォーカスするプロダクト志向のエンジニアです。",
      aria: {
        categories: "スキルカテゴリ",
      },
      categories: {
        frontend: {
          label: "フロントエンド",
          description:
            "モーションファーストのReact実装、堅牢なApp Router構成、アクセシブルなシステムを構築します。",
        },
        mobile: {
          label: "モバイル",
          description:
            "SwiftUIとReact Nativeでウェブ同等のクラフトをモバイルへ届けます。",
        },
        backend: {
          label: "バックエンド",
          description:
            "フロントエンドを高速に保つ型安全なAPIとインフラ設計に慣れています。",
        },
        tools: {
          label: "ツール",
          description:
            "デザインシステムのガバナンス、テスト、オートメーションを推進し、チームを滑らかに動かします。",
        },
      },
      levels: {
        advanced: "上級",
        intermediate: "中級",
        beginner: "初級",
      },
    },
    projects: {
      intro:
        "プロダクト・デザイン・データチームと密に連携し、成果につながるプロダクトを届けてきました。直近サイクルから抜粋したハイライトです。",
      viewProject: "プロジェクトを見る",
      moreDetails: "詳細を見る",
      modal: {
        highlights: "ハイライト",
        visitCta: "ライブサイトへ",
        repoCta: "リポジトリを見る",
        closeLabel: "プロジェクト詳細を閉じる",
      },
    },
    experience: {
      intro:
        "スタートアップとグロースチームで、プロダクト戦略・モーションシステム・開発者体験のバランスを取ってきました。",
      presentLabel: "現在",
    },
    contact: {
      intro:
        "新規プロダクトのローンチでも既存体験の改善でも、フロントエンドロードマップやモーション・DX戦略を一緒に描けます。",
      emailPrompt: "メールのほうがよければ",
      emailLinkLabel: "hello@yunsu.dev",
      submitCta: "メッセージを送信",
      submitting: "送信中...",
      form: {
        labels: {
          name: "お名前",
          email: "メール",
          message: "プロジェクト詳細",
          company: "会社名",
        },
        placeholders: {
          name: "山田太郎",
          email: "you@example.com",
          message: "目標やスケジュール、成功の指標を共有してください。",
        },
        errors: {
          nameRequired: "お名前を入力してください。",
          emailInvalid: "有効なメールアドレスを入力してください。",
          messageMin: "もう少し詳しくご記入ください。（10文字以上）",
        },
        honeypot: {
          title: "エラーが発生しました",
          description: "ページを再読み込みしてもう一度お試しください。",
        },
        success: {
          title: "ありがとうございます！すぐにご連絡します。",
          description: "1〜2営業日以内に返信いたします。",
        },
        error: {
          title: "送信に失敗しました",
          description:
            "現在メッセージを送れません。hello@yunsu.dev へ直接メールしてください。",
        },
      },
    },
  },
  en: {
    navbar: {
      brand: {
        name: "Yunsu.dev",
        badge: "Portfolio",
      },
      links: {
        home: "Home",
        about: "About",
        projects: "Projects",
        skills: "Skills",
        experience: "Experience",
        contact: "Contact",
      },
      cta: "Let's Talk",
      labels: {
        openMenu: "Open navigation",
        closeMenu: "Close navigation",
        primaryNav: "Primary navigation",
        mobileNav: "Mobile navigation",
        navigate: "Navigate",
        swipeHint: "Swipe down",
      },
    },
    hero: {
      badge: "Yunsu Kim · Product-focused Front-end",
      title:
        "Senior Front-end Engineer shaping immersive, accessible product experiences.",
      description:
        "I build resilient customer journeys with React, Next.js, and motion systems—bridging design and engineering to launch experiences that feel effortless across devices.",
      highlightLabel: "Currently",
      highlightDescription:
        "Leading design systems & motion strategy for growth-stage products.",
      primaryCta: "View My Work",
      secondaryCta: "Contact Me",
      socialAriaLabel: "Social media",
    },
    sections: {
      about: { title: "About" },
      projects: { title: "Projects" },
      skills: { title: "Toolkit" },
      experience: { title: "Experience" },
      contact: { title: "Contact" },
    },
    about: {
      intro:
        "I translate intent into interfaces—partnering with design, product, and engineering to launch experiences that feel cohesive and considered. Every build threads usability, motion systems, and performance budgets.",
      detail:
        "My recent work spans design system governance, App Router rollouts, and coaching teams on accessible animation. I love simplifying complex product surfaces into journeys customers can trust.",
      factsLabel: "Quick facts",
      facts: [
        {
          label: "Years of Experience",
          value: "8+",
          detail: "Product-led teams",
        },
        {
          label: "Focus Areas",
          value: "Design Systems & Motion",
          detail: "App Router, a11y, DX",
        },
        {
          label: "Location",
          value: "Seoul ↔ Remote",
          detail: "UTC+09",
        },
      ],
      techStackAriaLabel: "Preferred tech stack",
      current: {
        label: "Currently crafting",
        role: "Senior Front-end Engineer · Product Studio",
        bullets: [
          "Leading an App Router adoption program with shared motion primitives.",
          "Scaling a token-driven design system consumed by 5+ product teams.",
          "Mentoring engineers on inclusive animation and DX workflows.",
        ],
      },
    },
    skills: {
      description:
        "Product-minded engineer centered on UI/UX craft, motion & performance budgets, and developer experience for fast-moving teams.",
      aria: {
        categories: "Skill categories",
      },
      categories: {
        frontend: {
          label: "Frontend",
          description:
            "Motion-first React builds, resilient app router architectures, and accessible systems.",
        },
        mobile: {
          label: "Mobile",
          description:
            "Shipping SwiftUI and React Native surfaces that mirror the craft of the web experience.",
        },
        backend: {
          label: "Backend",
          description:
            "Comfortable shaping DX-friendly APIs, typed RPC layers, and infra that keeps frontends fast.",
        },
        tools: {
          label: "Tools",
          description:
            "Evangelizing design system governance, testing suites, and automations that keep teams humming.",
        },
      },
      levels: {
        advanced: "Advanced",
        intermediate: "Intermediate",
        beginner: "Beginner",
      },
    },
    projects: {
      intro:
        "Close collaboration with product, design, and data teams to deliver measurable outcomes. Here are a few highlights from recent product cycles.",
      viewProject: "View project",
      moreDetails: "More details",
      modal: {
        highlights: "Highlights",
        visitCta: "Visit live site",
        repoCta: "View repository",
        closeLabel: "Close project details",
      },
    },
    experience: {
      intro:
        "Leadership across startups and growth-stage teams—balancing product strategy, motion systems, and developer experience.",
      presentLabel: "Present",
    },
    contact: {
      intro:
        "Whether you're shipping a new product or levelling up an existing experience, I can help shape the front-end roadmap, motion, and DX strategy.",
      emailPrompt: "Prefer email?",
      emailLinkLabel: "hello@yunsu.dev",
      submitCta: "Send message",
      submitting: "Sending...",
      form: {
        labels: {
          name: "Name",
          email: "Email",
          message: "Project details",
          company: "Company",
        },
        placeholders: {
          name: "Jane Doe",
          email: "you@example.com",
          message:
            "Share goals, timelines, and what success looks like.",
        },
        errors: {
          nameRequired: "Name is required",
          emailInvalid: "Enter a valid email",
          messageMin: "Share a bit more context (min 10 characters)",
        },
        honeypot: {
          title: "Something went wrong",
          description: "Please reload the page and try again.",
        },
        success: {
          title: "Thanks! I'll get back to you soon.",
          description: "Expect a reply within 1–2 business days.",
        },
        error: {
          title: "Submission failed",
          description:
            "Unable to send message right now. Please email me directly at hello@yunsu.dev.",
        },
      },
    },
  },
};
