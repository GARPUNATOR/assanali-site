import { ContentDict } from "../types";

export const GROUP_3: Record<"zh" | "ja" | "ko" | "hi" | "ar", ContentDict> = {
  zh: {
    ui: { zoom: "放大", close: "关闭", language: "选择语言" },
    nav: {
      about: "关于我",
      projects: "项目",
      interests: "兴趣与目标",
      education: "教育背景",
      contacts: "联系方式",
    },
    hero: {
      status: "寻找实习机会 · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Astana IT University 媒体技术专业大二学生。我专注于构建 Web 产品、Telegram 机器人和 AI 工作流——从界面设计到 Vercel 生产部署。",
      ctaProjects: "查看项目",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "所在地",
        locationValue: "哈萨克斯坦阿斯塔纳（远程）",
        universityLabel: "大学",
        universityValue: "Astana IT University · 大二",
        focusLabel: "方向",
        focusValue: "AI 开发 · Web · 自动化",
        stackLabel: "核心技术栈",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "作品集",
      heading: "项目经历",
      subtext:
        "涵盖 Vercel 24/7 生产级机器人、集成 Stripe 的团队网站，以及基于 React + TypeScript 的视频生成工作室。",
      items: [
        {
          id: "kvartiry",
          meta: "个人产品 · 生产环境 · 2026",
          title: "kvartiry-monitor",
          description:
            "24/7 运行的 Telegram 机器人，实时监控阿斯塔纳新楼盘（Abai City 与 Armandastar）房价和房源状态，支持聊天内交互操作。",
          imageAlt: "kvartiry_bot Telegram 机器人界面截图",
          highlights: [
            "基于 Vercel Serverless (api/webhook.py) 构建交互式 3 步日期对比向导。",
            "通过 GitHub Actions + Playwright 实现定时（20:00 UTC+5）与手动分钟级数据抓取。",
            "对照 50 个常见 Telegram 机器人漏洞进行审计，修复了 11 个关键问题（ThreadPoolExecutor 并发、锁机制、429 重试）。",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Vercel 在线运行 · 私有仓库",
          links: [
            {
              label: "在 Telegram 请求演示",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "团队项目 · 2026",
          title: "Bakery-52",
          description:
            "多页面烘焙坊与咖啡馆网站，包含购物车、个人中心及用于测试支付的 Node.js 微后端。",
          imageAlt: "Bakery-52 网站首页截图",
          highlights: [
            "负责视觉风格、首页、个人中心 (account.html) 及注册表单验证（+7 手机号掩码、localStorage）。",
            "使用原生 Node.js (server.js) 集成 Stripe PaymentIntents API（Test Mode、.env）。",
            "GitHub 团队协作：分支管理、提交规范与 Pull Request。",
          ],
          tags: [
            "HTML5 / CSS3",
            "JavaScript",
            "Bootstrap 5",
            "Node.js",
            "Stripe API",
            "Git / PR",
          ],
          links: [
            {
              label: "打开演示",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "GitHub 源码",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "个人研发 · 2026",
          title: "YouTube Shorts Studio",
          description:
            "基于 React + TypeScript + Remotion 的程序化 2D/SVG 竖屏视频工作室（1080×1920, 30 fps），配合自定义 AI Agent 流程。",
          imageAlt: "React 与 Remotion 竖屏短视频画面",
          highlights: [
            "模块化角色骨骼绑定、与 words.json 同步的动态字幕及 FFmpeg 导出管线。",
            "设计 AI Agent 工作流 (SKILL.md + bug-log.md)，避免视觉 Bug 重复出现。",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "本地工作室 · 可提供样片",
          links: [
            {
              label: "在 Telegram 查看样片",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "动机",
      heading: "兴趣与学习目标",
      interestsTitle: "我的兴趣",
      interestsItems: [
        {
          title: "AI Agent 与现代开发",
          text: "研究如何将 AI 作为工程伙伴，覆盖架构设计、代码审查和系统化排错。",
        },
        {
          title: "快速产品原型开发",
          text: "喜欢在 1–2 天内把想法变成可用工具：机器人、爬虫、Web 界面或自动化脚本。",
        },
        {
          title: "UI/UX 与视觉媒体",
          text: "媒体技术专业背景让我注重排版、动效与流畅的用户体验。",
        },
      ],
      learnTitle: "我想学习的内容",
      learnItems: [
        {
          title: "团队中的 Claude Code 与 Codex",
          text: "掌握生产级仓库中的 Agent 开发流程：分支管理、Code Review 与高质量 PR。",
        },
        {
          title: "Next.js、Firebase 与 Trigger.dev",
          text: "深入学习 Next.js 全栈、Firebase 实时数据库与认证，以及 Trigger.dev 后台任务。",
        },
        {
          title: "成长为 AI Product Engineer",
          text: "为全球用户（20+ 语言）交付生产功能，并在导师指导下不断精进。",
        },
      ],
    },
    skillsSection: {
      eyebrow: "工具箱",
      heading: "技能",
      groups: [
        {
          title: "Frontend & UI",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "HTML5 / CSS3",
            "JavaScript (ES6+)",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel (Serverless)",
            "Node.js",
            "Stripe API (Test Mode)",
            "Python",
            "Telegram Bot API",
            "REST / JSON",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions (cron / CI)",
          ],
        },
        {
          title: "Git & 基础",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java（课程基础）",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "背景",
      heading: "教育与语言",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "大二 · 在读",
          desc: "前端开发强化实践（HTML5, CSS3, JS, Bootstrap）、Python 与 Java 编程基础及数字媒体。",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "实践课程 · 2026",
          desc: "仓库管理、分支策略、合并冲突解决与 Pull Request。",
        },
      ],
      languagesTitle: "语言能力",
      languages: [
        { name: "哈萨克语", level: "母语" },
        { name: "俄语", level: "流利" },
        { name: "英语", level: "B1（阅读文档与编写代码）" },
      ],
    },
    contactsSection: {
      eyebrow: "联系",
      heading: "联系我",
      subtext: "随时准备完成测试任务、参加面试并快速融入团队。",
      emailLabel: "邮箱",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "本页面使用 Next.js (App Router + TypeScript) 与 AI 工具构建，已适配 Vercel 部署。",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "返回顶部 ↑",
    },
  },
  ja: {
    ui: { zoom: "拡大", close: "閉じる", language: "言語を選択" },
    nav: {
      about: "自己紹介",
      projects: "プロジェクト",
      interests: "興味と目標",
      education: "学歴",
      contacts: "連絡先",
    },
    hero: {
      status: "インターン募集中 · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Astana IT University メディアテクノロジー専攻の2年生です。UIデザインからVercelの本番デプロイまで、WebプロダクトやTelegramボット、AIワークフローを開発しています。",
      ctaProjects: "プロジェクトを見る",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "所在地",
        locationValue: "カザフスタン・アスタナ（リモート）",
        universityLabel: "大学",
        universityValue: "Astana IT University · 2年",
        focusLabel: "注力分野",
        focusValue: "AI開発 · Web · 自動化",
        stackLabel: "主な技術",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "ポートフォリオ",
      heading: "プロジェクト",
      subtext:
        "Vercel上で24時間稼働するボットやStripe連携サイトから、React + TypeScript製動画生成スタジオまで。",
      items: [
        {
          id: "kvartiry",
          meta: "個人プロダクト · 本番稼働 · 2026",
          title: "kvartiry-monitor",
          description:
            "アスタナの新築マンション価格・空き状況を24時間監視し、チャット内で操作できるTelegramボット。",
          imageAlt: "Telegramボット kvartiry_bot の画面スクリーンショット",
          highlights: [
            "Vercel Serverless Webhook (api/webhook.py) による3ステップ日時比較ウィザード。",
            "GitHub Actions + Playwright による定期実行 (20:00 UTC+5) とオンデマンド取得。",
            "Telegramボットの典型的な50のバグを監査し、11の重要課題を修正（並列処理、429リトライ等）。",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Vercel稼働中 · 非公開リポ",
          links: [
            {
              label: "Telegramでデモを依頼",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "チーム開発 · 2026",
          title: "Bakery-52",
          description:
            "カート機能、マイページ、Node.jsテスト決済バックエンドを備えたベーカリー＆カフェのWebサイト。",
          imageAlt: "Bakery-52 トップページのスクリーンショット",
          highlights: [
            "ビジュアルデザイン、トップページ、アカウント画面 (account.html)、フォーム検証を担当。",
            "Node.js (server.js) で Stripe PaymentIntents API (Test Mode, .env) を実装。",
            "GitHubでのブランチ運用とPull Requestによるチーム開発。",
          ],
          tags: [
            "HTML5 / CSS3",
            "JavaScript",
            "Bootstrap 5",
            "Node.js",
            "Stripe API",
            "Git / PR",
          ],
          links: [
            {
              label: "デモを開く",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "GitHubコード",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "個人R&D · 2026",
          title: "YouTube Shorts Studio",
          description:
            "React + TypeScript + Remotion と独自のAIエージェントパイプラインで構築した縦型2D/SVG動画スタジオ。",
          imageAlt: "ReactとRemotionで作成した縦型動画のフレーム",
          highlights: [
            "モジュール式キャラクターリグ、words.json同期のキネティック字幕、FFmpeg書き出し。",
            "AIエージェントワークフロー (SKILL.md + bug-log.md) で視覚バグの再発を防止。",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "ローカル環境 · サンプル提供可",
          links: [
            {
              label: "Telegramでサンプルを見る",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "モチベーション",
      heading: "興味と学びたいこと",
      interestsTitle: "興味のある分野",
      interestsItems: [
        {
          title: "AIエージェントとモダン開発",
          text: "設計やコードレビュー、バグ調査までAIをエンジニアリングの相棒として活用する方法を探求中。",
        },
        {
          title: "高速なプロダクト試作",
          text: "アイデアを1〜2日で動くツール（ボット、スクレイパー、Web UI）にするのが好きです。",
        },
        {
          title: "UI/UXとビジュアル表現",
          text: "Media Technologies専攻として、タイポグラフィや操作性の細部にこだわっています。",
        },
      ],
      learnTitle: "これから学びたいこと",
      learnItems: [
        {
          title: "チームでのClaude Code & Codex活用",
          text: "本番リポジトリでのブランチ運用、コードレビュー、質の高いPR作成を習得したいです。",
        },
        {
          title: "Next.js・Firebase・Trigger.dev",
          text: "Next.jsフルスタック、FirebaseのDB/認証、Trigger.devのバックグラウンド処理を深く学びたいです。",
        },
        {
          title: "AI Product Engineerへの成長",
          text: "多言語（20+言語）プロダクトの本番リリースを経験し、メンターから学びたいです。",
        },
      ],
    },
    skillsSection: {
      eyebrow: "ツール",
      heading: "スキル",
      groups: [
        {
          title: "Frontend & UI",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "HTML5 / CSS3",
            "JavaScript (ES6+)",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel (Serverless)",
            "Node.js",
            "Stripe API (Test Mode)",
            "Python",
            "Telegram Bot API",
            "REST / JSON",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions (cron / CI)",
          ],
        },
        {
          title: "Git & 基礎",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java（基礎）",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "学歴",
      heading: "学歴と言語",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2年生 · 在学中",
          desc: "フロントエンド実践（HTML5, CSS3, JS, Bootstrap）、Python/Java基礎、デジタルメディア。",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "実践コース · 2026",
          desc: "リポジトリ管理、ブランチ戦略、マージ、Pull Request。",
        },
      ],
      languagesTitle: "言語",
      languages: [
        { name: "カザフ語", level: "ネイティブ" },
        { name: "ロシア語", level: "流暢" },
        { name: "英語", level: "B1（ドキュメント・コード読解）" },
      ],
    },
    contactsSection: {
      eyebrow: "連絡先",
      heading: "お問い合わせ",
      subtext: "テスト課題や面談のご連絡をお待ちしています。",
      emailLabel: "メール",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Next.js (App Router + TypeScript) とAIツールで構築し、Vercel向けに最適化しています。",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "トップへ ↑",
    },
  },
  ko: {
    ui: { zoom: "확대", close: "닫기", language: "언어 선택" },
    nav: {
      about: "소개",
      projects: "프로젝트",
      interests: "관심사 및 목표",
      education: "학력",
      contacts: "연락처",
    },
    hero: {
      status: "인턴십 지원 중 · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Astana IT University 미디어 테크놀로지 2학년 학생입니다. UI 디자인부터 Vercel 배포까지 웹 제품, 텔레그램 봇, AI 파이프라인을 만듭니다.",
      ctaProjects: "프로젝트 보기",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "위치",
        locationValue: "카자흐스탄 아스타나 (원격)",
        universityLabel: "대학교",
        universityValue: "Astana IT University · 2학년",
        focusLabel: "집중 분야",
        focusValue: "AI 개발 · Web · 자동화",
        stackLabel: "핵심 스택",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "포트폴리오",
      heading: "프로젝트",
      subtext:
        "Vercel 24/7 프로덕션 봇과 Stripe 연동 팀 웹사이트부터 React + TypeScript 영상 스튜디오까지.",
      items: [
        {
          id: "kvartiry",
          meta: "개인 프로덕트 · 운영 중 · 2026",
          title: "kvartiry-monitor",
          description:
            "아스타나 신축 아파트 가격과 매물을 24시간 모니터링하고 채팅 내 버튼으로 제어하는 텔레그램 봇.",
          imageAlt: "kvartiry_bot 텔레그램 봇 스크린샷",
          highlights: [
            "Vercel Serverless 웹훅(api/webhook.py)으로 두 날짜를 비교하는 3단계 마법사 구현.",
            "GitHub Actions + Playwright로 정시(20:00 UTC+5) 및 수동 분 단위 스냅샷 수집.",
            "텔레그램 봇 대표 버그 50가지를 점검하고 11개 핵심 이슈 해결(ThreadPoolExecutor, 동시성 제어, 429 재시도).",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Vercel 운영 중 · 비공개 저장소",
          links: [
            {
              label: "텔레그램으로 데모 요청",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "팀 프로젝트 · 2026",
          title: "Bakery-52",
          description:
            "장바구니, 마이페이지, 테스트 결제용 Node.js 마이크로 백엔드를 갖춘 베이커리 멀티페이지 웹사이트.",
          imageAlt: "Bakery-52 홈페이지 스크린샷",
          highlights: [
            "비주얼 디자인, 메인 페이지, 계정 페이지(account.html) 및 회원가입 검증(+7 마스크, localStorage) 담당.",
            "순수 Node.js(server.js)로 Stripe PaymentIntents API(Test Mode, .env) 연동.",
            "GitHub 브랜치, 커밋, Pull Request 기반 팀 협업.",
          ],
          tags: [
            "HTML5 / CSS3",
            "JavaScript",
            "Bootstrap 5",
            "Node.js",
            "Stripe API",
            "Git / PR",
          ],
          links: [
            {
              label: "데모 열기",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "GitHub 코드",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "개인 R&D · 2026",
          title: "YouTube Shorts Studio",
          description:
            "React + TypeScript + Remotion 및 자체 AI 에이전트 파이프라인으로 구축한 세로형 2D/SVG 영상 스튜디오.",
          imageAlt: "React와 Remotion으로 제작한 세로형 영상 프레임",
          highlights: [
            "모듈형 캐릭터 리그, words.json 동기화 키네틱 자막 및 FFmpeg 내보내기.",
            "반복적인 시각 버그를 막기 위한 AI 에이전트 워크플로우(SKILL.md + bug-log.md) 구축.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "로컬 스튜디오 · 요청 시 샘플 제공",
          links: [
            {
              label: "텔레그램에서 샘플 보기",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "동기",
      heading: "관심사 및 목표",
      interestsTitle: "관심 분야",
      interestsItems: [
        {
          title: "AI 에이전트와 현대적 개발",
          text: "설계와 코드 리뷰, 버그 탐색까지 AI를 엔지니어링 파트너로 활용하는 방법을 탐구합니다.",
        },
        {
          title: "빠른 제품 프로토타이핑",
          text: "아이디어를 1~2일 만에 작동하는 도구(봇, 스크래퍼, 웹 UI)로 만드는 것을 좋아합니다.",
        },
        {
          title: "UI/UX 및 비주얼 미디어",
          text: "Media Technologies 전공으로서 타이포그래피와 사용자 경험의 디테일에 집중합니다.",
        },
      ],
      learnTitle: "배우고 싶은 것",
      learnItems: [
        {
          title: "팀 협업에서의 Claude Code & Codex",
          text: "프로덕션 저장소에서의 브랜치 관리, 코드 리뷰, 깔끔한 PR 워크플로우를 익히고 싶습니다.",
        },
        {
          title: "Next.js, Firebase 및 Trigger.dev",
          text: "Next.js 풀스택, Firebase 실시간 DB/인증, Trigger.dev 백그라운드 작업을 깊이 배우고 싶습니다.",
        },
        {
          title: "AI Product Engineer로 성장",
          text: "다국어(20+ 언어) 프로덕션 기능 배포를 경험하고 멘토에게 배우며 성장하고 싶습니다.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "도구",
      heading: "기술 스택",
      groups: [
        {
          title: "Frontend & UI",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "HTML5 / CSS3",
            "JavaScript (ES6+)",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel (Serverless)",
            "Node.js",
            "Stripe API (Test Mode)",
            "Python",
            "Telegram Bot API",
            "REST / JSON",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions (cron / CI)",
          ],
        },
        {
          title: "Git & 기초",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (기초)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "배경",
      heading: "학력 및 언어",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2학년 · 재학 중",
          desc: "프론트엔드 집중 실습(HTML5, CSS3, JS, Bootstrap), Python 및 Java 기초, 디지털 미디어.",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "실습 과정 · 2026",
          desc: "저장소, 브랜치 전략, 병합 및 Pull Request 활용.",
        },
      ],
      languagesTitle: "언어",
      languages: [
        { name: "카자흐어", level: "원어민" },
        { name: "러시아어", level: "유창함" },
        { name: "영어", level: "B1 (문서 및 코드 작성)" },
      ],
    },
    contactsSection: {
      eyebrow: "연락",
      heading: "연락하기",
      subtext: "테스트 과제와 짧은 인터뷰, 빠른 팀 합류가 가능합니다.",
      emailLabel: "이메일",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Next.js (App Router + TypeScript)와 AI 도구로 제작되었으며 Vercel 배포에 최적화되어 있습니다.",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "맨 위로 ↑",
    },
  },
  hi: {
    ui: { zoom: "ज़ूम करें", close: "बंद करें", language: "भाषा चुनें" },
    nav: {
      about: "मेरे बारे में",
      projects: "प्रोजेक्ट्स",
      interests: "रुचियाँ और लक्ष्य",
      education: "शिक्षा",
      contacts: "संपर्क",
    },
    hero: {
      status: "इंटर्नशिप के लिए उपलब्ध · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Astana IT University में Media Technologies के द्वितीय वर्ष का छात्र। मैं वेब उत्पाद, Telegram बॉट्स और AI वर्कफ़्लो बनाता हूँ — इंटरफ़ेस डिज़ाइन से Vercel प्रोडक्शन तक।",
      ctaProjects: "प्रोजेक्ट्स देखें",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "स्थान",
        locationValue: "अस्ताना, कज़ाखस्तान (रिमोट)",
        universityLabel: "विश्वविद्यालय",
        universityValue: "Astana IT University · वर्ष 2",
        focusLabel: "फोकस",
        focusValue: "AI डेवलपमेंट · Web · ऑटोमेशन",
        stackLabel: "मुख्य स्टैक",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "पोर्टफोलियो",
      heading: "प्रोजेक्ट्स",
      subtext:
        "Vercel पर 24/7 लाइव बॉट और Stripe वाली टीम वेबसाइट से लेकर React + TypeScript वीडियो स्टूडियो तक।",
      items: [
        {
          id: "kvartiry",
          meta: "व्यक्तिगत उत्पाद · प्रोडक्शन · 2026",
          title: "kvartiry-monitor",
          description:
            "अस्ताना में अपार्टमेंट की कीमतों और उपलब्धता पर 24/7 नज़र रखने वाला इंटरैक्टिव Telegram बॉट।",
          imageAlt: "kvartiry_bot Telegram बॉट का स्क्रीनशॉट",
          highlights: [
            "किन्हीं दो तारीखों की तुलना के लिए 3-चरणीय विज़ार्ड के साथ Vercel Serverless वेबहुक (api/webhook.py)।",
            "GitHub Actions + Playwright द्वारा cron (20:00 UTC+5) और ऑन-डिमांड डेटा संग्रह।",
            "50 सामान्य Telegram बॉट बग्स का ऑडिट किया और 11 गंभीर समस्याएँ हल कीं (ThreadPoolExecutor, 429 retry)।",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Vercel पर लाइव · प्राइवेट रेपो",
          links: [
            {
              label: "Telegram पर डेमो माँगें",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "टीम प्रोजेक्ट · 2026",
          title: "Bakery-52",
          description:
            "शॉपिंग कार्ट, यूज़र अकाउंट और टेस्ट पेमेंट्स के लिए Node.js माइक्रो-बैकएंड वाली मल्टी-पेज बेकरी वेबसाइट।",
          imageAlt: "Bakery-52 होमपेज का स्क्रीनशॉट",
          highlights: [
            "विज़ुअल डिज़ाइन, होमपेज, अकाउंट पेज (account.html) और रजिस्ट्रेशन वैलिडेशन (+7 मास्क, localStorage)।",
            "शुद्ध Node.js (server.js) में Stripe PaymentIntents API (Test Mode, .env) का एकीकरण।",
            "GitHub पर टीम सहयोग: ब्रांच, कमिट्स और Pull Requests।",
          ],
          tags: [
            "HTML5 / CSS3",
            "JavaScript",
            "Bootstrap 5",
            "Node.js",
            "Stripe API",
            "Git / PR",
          ],
          links: [
            {
              label: "लाइव डेमो",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "GitHub कोड",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "व्यक्तिगत R&D · 2026",
          title: "YouTube Shorts Studio",
          description:
            "React + TypeScript + Remotion और कस्टम AI एजेंट पाइपलाइन पर बना वर्टिकल 2D/SVG वीडियो स्टूडियो।",
          imageAlt: "React और Remotion में बने वर्टिकल वीडियो का फ्रेम",
          highlights: [
            "मॉड्यूलर कैरेक्टर रिग, words.json से सिंक काइनेटिक कैप्शन और FFmpeg एक्सपोर्ट।",
            "विज़ुअल बग्स को दोहराने से रोकने के लिए AI एजेंट वर्कफ़्लो (SKILL.md + bug-log.md)।",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "लोकल स्टूडियो · अनुरोध पर वीडियो",
          links: [
            {
              label: "Telegram पर सैंपल देखें",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "प्रेरणा",
      heading: "रुचियाँ और लक्ष्य",
      interestsTitle: "मेरी रुचियाँ",
      interestsItems: [
        {
          title: "AI एजेंट्स और आधुनिक डेवलपमेंट",
          text: "आर्किटेक्चर से लेकर कोड रिव्यू और बग हंटिंग तक AI को इंजीनियरिंग पार्टनर के रूप में उपयोग करना।",
        },
        {
          title: "तेज़ प्रोडक्ट प्रोटोटाइपिंग",
          text: "1–2 दिनों में किसी आइडिया को काम करने वाले टूल (बॉट, स्क्रैपर या वेब UI) में बदलना।",
        },
        {
          title: "UI/UX और विज़ुअल मीडिया",
          text: "Media Technologies के छात्र के रूप में टाइपोग्राफी और यूज़र अनुभव पर विशेष ध्यान।",
        },
      ],
      learnTitle: "मैं क्या सीखना चाहता हूँ",
      learnItems: [
        {
          title: "टीम में Claude Code और Codex",
          text: "प्रोडक्शन रिपॉजिटरी में एजेंटिक कोडिंग: ब्रांच, कोड रिव्यू और साफ PR।",
        },
        {
          title: "Next.js, Firebase और Trigger.dev",
          text: "Next.js फुलस्टैक, Firebase डेटाबेस/ऑथ और Trigger.dev बैकग्राउंड जॉब्स की गहरी समझ।",
        },
        {
          title: "AI Product Engineer बनना",
          text: "अंतर्राष्ट्रीय दर्शकों (20+ भाषाएँ) के लिए प्रोडक्शन फीचर्स शिप करना और मेंटर से सीखना।",
        },
      ],
    },
    skillsSection: {
      eyebrow: "टूलकिट",
      heading: "कौशल",
      groups: [
        {
          title: "Frontend & UI",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "HTML5 / CSS3",
            "JavaScript (ES6+)",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel (Serverless)",
            "Node.js",
            "Stripe API (Test Mode)",
            "Python",
            "Telegram Bot API",
            "REST / JSON",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions (cron / CI)",
          ],
        },
        {
          title: "Git और आधार",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (शैक्षणिक)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "पृष्ठभूमि",
      heading: "शिक्षा और भाषाएँ",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "वर्ष 2 · वर्तमान",
          desc: "Frontend अभ्यास (HTML5, CSS3, JS, Bootstrap), Python और Java के मूल सिद्धांत, डिजिटल मीडिया।",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "प्रैक्टिकल कोर्स · 2026",
          desc: "रिपॉजिटरी, ब्रांचिंग, मर्ज और Pull Requests।",
        },
      ],
      languagesTitle: "भाषाएँ",
      languages: [
        { name: "कज़ाख", level: "मातृभाषा" },
        { name: "रूसी", level: "धाराप्रवाह" },
        { name: "अंग्रेज़ी", level: "B1 (डॉक्यूमेंटेशन और कोड)" },
      ],
    },
    contactsSection: {
      eyebrow: "संपर्क",
      heading: "संपर्क करें",
      subtext: "टेस्ट टास्क, कॉल और टीम के साथ तेज़ शुरुआत के लिए तैयार।",
      emailLabel: "ईमेल",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "यह पेज Next.js (App Router + TypeScript) और AI टूल्स से बनाया गया है और Vercel के लिए तैयार है।",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "ऊपर जाएँ ↑",
    },
  },
  ar: {
    ui: { zoom: "تكبير", close: "إغلاق", language: "اختر اللغة" },
    nav: {
      about: "عني",
      projects: "المشاريع",
      interests: "الاهتمامات والأهداف",
      education: "التعليم",
      contacts: "التواصل",
    },
    hero: {
      status: "متاح للتدريب · AI Product Developer",
      firstName: "أسنالي",
      lastName: "شايمورات",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "طالب في السنة الثانية بتخصص تقنيات الإعلام في جامعة أستانا لتقنية المعلومات. أبني منتجات الويب وبوتات تيليجرام ومسارات الذكاء الاصطناعي — من تصميم الواجهة إلى النشر على Vercel.",
      ctaProjects: "عرض المشاريع",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "الموقع",
        locationValue: "أستانا، كازاخستان (عن بُعد)",
        universityLabel: "الجامعة",
        universityValue: "Astana IT University · السنة 2",
        focusLabel: "التركيز",
        focusValue: "تطوير AI · الويب · الأتمتة",
        stackLabel: "التقنيات الأساسية",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "الأعمال",
      heading: "المشاريع",
      subtext:
        "من بوت يعمل على مدار الساعة على Vercel وموقع جماعي مع Stripe إلى استوديو فيديو بـ React + TypeScript.",
      items: [
        {
          id: "kvartiry",
          meta: "منتج شخصي · إنتاج · 2026",
          title: "kvartiry-monitor",
          description:
            "بوت تيليجرام يعمل 24/7 لمراقبة أسعار وتوفر الشقق في أستانا (Abai City وArmandastar) مع أزرار تحكم تفاعلية.",
          imageAlt: "لقطة شاشة لبوت تيليجرام kvartiry_bot",
          highlights: [
            "Webhook بدون خادم على Vercel (api/webhook.py) مع معالج من 3 خطوات لمقارنة أي تاريخين.",
            "جمع بيانات آلي عبر GitHub Actions + Playwright مجدول يومياً وعند الطلب بدقة الدقيقة.",
            "تدقيق 50 خطأ شائعاً في بوتات تيليجرام وإصلاح 11 مشكلة حرجة (المعالجة المتوازية وإعادة المحاولة 429).",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "يعمل على Vercel · مستودع خاص",
          links: [
            {
              label: "اطلب تجربة عبر تيليجرام",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "مشروع جماعي · 2026",
          title: "Bakery-52",
          description:
            "موقع متعدد الصفحات لمخبز ومقهى مع سلة تسوق وحساب مستخدم وخادم Node.js مصغر لمدفوعات الاختبار.",
          imageAlt: "لقطة شاشة للصفحة الرئيسية لموقع Bakery-52",
          highlights: [
            "تصميم النمط البصري والصفحة الرئيسية وصفحة الحساب (account.html) والتحقق من النماذج.",
            "بناء خادم Node.js (server.js) مع تكامل Stripe PaymentIntents API (وضع الاختبار).",
            "العمل الجماعي عبر GitHub: الفروع والالتزامات وطلبات السحب (PR).",
          ],
          tags: [
            "HTML5 / CSS3",
            "JavaScript",
            "Bootstrap 5",
            "Node.js",
            "Stripe API",
            "Git / PR",
          ],
          links: [
            {
              label: "فتح العرض الحي",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "الكود على GitHub",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "بحث وتطوير شخصي · 2026",
          title: "YouTube Shorts Studio",
          description:
            "استوديو فيديو عمودي 2D/SVG (1080×1920، 30 إطار/ث) مبني بـ React + TypeScript + Remotion مع مسار وكلاء AI.",
          imageAlt: "إطار من فيديو عمودي مبني بـ React وRemotion",
          highlights: [
            "تحريك معياري للشخصية وترجمة حركية متزامنة مع words.json وتصدير عبر FFmpeg.",
            "مسار عمل لوكلاء الذكاء الاصطناعي (SKILL.md + bug-log.md) لمنع تكرار الأخطاء البصرية.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "استوديو محلي · أمثلة عند الطلب",
          links: [
            {
              label: "شاهد الأمثلة على تيليجرام",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "الدافع",
      heading: "الاهتمامات والأهداف",
      interestsTitle: "ما يثير اهتمامي",
      interestsItems: [
        {
          title: "وكلاء الذكاء الاصطناعي والتطوير الحديث",
          text: "أستكشف استخدام الذكاء الاصطناعي كشريك هندسي من البنية ومراجعة الكود حتى تتبع الأخطاء.",
        },
        {
          title: "النماذج الأولية السريعة للمنتجات",
          text: "أستمتع بتحويل الفكرة إلى أداة عاملة خلال يوم أو يومين: بوتات أو واجهات ويب أو أتمتة.",
        },
        {
          title: "تصميم الواجهات والوسائط البصرية",
          text: "دراستي لتقنيات الإعلام تجعلني أهتم بالتفاصيل والخطوط وسهولة الاستخدام.",
        },
      ],
      learnTitle: "ما أريد تعلمه",
      learnItems: [
        {
          title: "Claude Code وCodex في الفريق",
          text: "إتقان التطوير المعتمد على الوكلاء في مستودعات الإنتاج ومراجعة الكود وطلبات السحب.",
        },
        {
          title: "Next.js وFirebase وTrigger.dev",
          text: "التعمق في تطوير Next.js المتكامل وقواعد بيانات Firebase والمهام الخلفية عبر Trigger.dev.",
        },
        {
          title: "النمو إلى AI Product Engineer",
          text: "إطلاق ميزات إنتاجية لجمهور عالمي (أكثر من 20 لغة) والتعلم من موجه متمرس.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "الأدوات",
      heading: "المهارات",
      groups: [
        {
          title: "Frontend & UI",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "HTML5 / CSS3",
            "JavaScript (ES6+)",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel (Serverless)",
            "Node.js",
            "Stripe API (Test Mode)",
            "Python",
            "Telegram Bot API",
            "REST / JSON",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions (cron / CI)",
          ],
        },
        {
          title: "Git والأساسيات",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (أساسيات)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "الخلفية",
      heading: "التعليم واللغات",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "السنة الثانية · حالياً",
          desc: "تدريب عملي مكثف على Frontend، وأساسيات البرمجة بـ Python وJava، والوسائط الرقمية.",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "دورة عملية · 2026",
          desc: "المستودعات والفروع والدمج وطلبات السحب.",
        },
      ],
      languagesTitle: "اللغات",
      languages: [
        { name: "الكازاخية", level: "اللغة الأم" },
        { name: "الروسية", level: "طلاقة" },
        { name: "الإنجليزية", level: "B1 (قراءة الوثائق وكتابة الكود)" },
      ],
    },
    contactsSection: {
      eyebrow: "تواصل",
      heading: "تواصل معي",
      subtext: "مستعد لمهام الاختبار والمكالمة والانطلاق السريع مع الفريق.",
      emailLabel: "البريد",
      telegramLabel: "تيليجرام",
      githubLabel: "GitHub",
      footnote:
        "تم بناء الصفحة بـ Next.js (App Router + TypeScript) وأدوات الذكاء الاصطناعي، وهي جاهزة للنشر على Vercel.",
    },
    footer: {
      name: "شايمورات أسنالي إيرلانولي · 2026",
      backToTop: "إلى الأعلى ↑",
    },
  },
};
