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
      role: "AI & Web Developer · Product Prototyping",
      bio: "Astana IT University 媒体技术专业大二学生。我专注于构建 Web 产品、Telegram 机器人和 AI 工作流——从界面设计到 Vercel 生产部署。",
      ctaProjects: "查看项目",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "所在地",
        locationValue: "哈萨克斯坦阿斯塔纳",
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
          meta: "个人项目 · 2026",
          title: "kvartiry-monitor",
          description:
            "可扩展架构的 7×24 Telegram 机器人，实时监控阿斯塔纳新房价格与房源（目前覆盖 4 家开发商的 6 个楼盘：SVOYDOM、BiGroup、Sat-Ns、Sensata）。",
          imageAlt: "kvartiry_bot Telegram 机器人界面截图",
          highlights: [
            "直连 JSON API 并配备 Playwright 备用方案，过滤非住宅房源，支持局部目录中下架/重售房源追踪及单楼盘故障隔离。",
            "多用户个性化：支持每位用户独立选择关注楼盘（✅/❌）、自定义报告格式以及每日自动汇总与手动更新过滤。",
            "Vercel Serverless Webhook（api/webhook.py）支持双日期对比向导，结合 GitHub Actions 定时自动抓取。",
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
              label: "在 Telegram 打开机器人",
              href: "https://t.me/KV_check_bot",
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
            "负责全站视觉风格、深色主题、导航菜单与动效，以及首页、个人中心和注册表单校验。",
            "基于 Node.js 实现后端服务，集成 Stripe PaymentIntents API 处理测试支付。",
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
          badge: "本地工作室",
          links: [
            {
              label: "在 YouTube 观看示例",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "大学课程项目 · 2026",
          title: "computerstoreproject",
          description:
            "基于 Java 和 Spring Boot 构建的电脑商店后端应用，连接 PostgreSQL 数据库。",
          imageAlt: "computerstoreproject 的 Java Spring Boot 与 PostgreSQL 架构预览",
          highlights: [
            "使用 Spring Boot 构建管理商品与订单的 REST API。",
            "基于 Spring Data JPA 与 PostgreSQL 的数据层，使用 Lombok 和 Maven。",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "GitHub 代码",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "用 AI 开发",
          text: "从想项目结构、审查代码到找 bug，我都在试着用 AI 帮忙。",
        },
        {
          title: "一两天做个原型",
          text: "我喜欢用一两天做出个能用的东西，比如机器人、解析工具或小网页。这样很快就能知道这个点子值不值得继续做。",
        },
        {
          title: "UI/UX 与视觉媒体",
          text: "媒体技术专业背景让我注重排版、动效与流畅的用户体验。",
        },
      ],
      learnTitle: "我想学习的内容",
      learnItems: [
        {
          title: "团队协作与 Code Review",
          text: "在生产级团队仓库中协作开发：代码审查、清晰的 PR 架构以及快速迭代。",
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
            "JavaScript",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel",
            "Node.js",
            "Stripe API",
            "Python",
            "Telegram Bot API",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity, Codex)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions",
          ],
        },
        {
          title: "Git & 基础",
          items: [
            "Git / GitHub",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java",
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
          desc: "高强度前端开发实践（HTML5、CSS3、JavaScript、Bootstrap），Python 与 Java 编程基础，以及数字媒体制作（Blender 与剧本写作）。",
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
        { name: "英语", level: "B1" },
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
      role: "AI & Web Developer · Product Prototyping",
      bio: "Astana IT University メディアテクノロジー専攻の2年生です。UIデザインからVercelの本番デプロイまで、WebプロダクトやTelegramボット、AIワークフローを開発しています。",
      ctaProjects: "プロジェクトを見る",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "所在地",
        locationValue: "カザフスタン・アスタナ",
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
          meta: "個人プロジェクト · 2026",
          title: "kvartiry-monitor",
          description:
            "拡張可能な設計でアスタナの新築価格と空室状況を24時間監視する Telegram Bot（現在デベロッパー4社・6物件に対応：SVOYDOM、BiGroup、Sat-Ns、Sensata）。",
          imageAlt: "Telegramボット kvartiry_bot の画面スクリーンショット",
          highlights: [
            "直接 JSON API＋Playwright フォールバック、非住居区画の除外、掲載終了・再掲載ロットの追跡、物件ごとの障害分離を実装。",
            "マルチユーザー向けパーソナライズ：ユーザー別の物件選択（✅/❌）、個別レポート形式、日次自動サマリーのフィルタリングに対応。",
            "Vercel Serverless Webhook（api/webhook.py）による日付比較ウィザードと GitHub Actions での自動収集。",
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
              label: "Telegram でボットを開く",
              href: "https://t.me/KV_check_bot",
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
            "全ページのビジュアル、ダークテーマ、メニュー・アニメーションに加え、トップページ、アカウントページ、登録フォームの検証を担当。",
            "Node.js バックエンドを構築し、テスト決済向けに Stripe PaymentIntents API を統合。",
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
          badge: "ローカル環境",
          links: [
            {
              label: "YouTube でサンプルを見る",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "大学の課題プロジェクト · 2026",
          title: "computerstoreproject",
          description:
            "Java と Spring Boot で構築し、PostgreSQL データベースに接続した PC ショップのバックエンドアプリ。",
          imageAlt: "computerstoreproject の Java Spring Boot・PostgreSQL プレビュー",
          highlights: [
            "Spring Boot による商品・注文管理用 REST API。",
            "Spring Data JPA と PostgreSQL を用いたデータ層（Lombok・Maven）。",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "GitHub のコード",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "開発にAIを使う",
          text: "プロジェクトの構成を考えるとき、コードをレビューするとき、バグを探すときに、AIを使ってみています。",
        },
        {
          title: "1〜2日で試作品を作る",
          text: "ボットやパーサー、小さなウェブページなど、動くものを1〜2日で作るのが好きです。アイデアを育てる価値があるか、すぐにわかります。",
        },
        {
          title: "UI/UXとビジュアル表現",
          text: "Media Technologies専攻として、タイポグラフィや操作性の細部にこだわっています。",
        },
      ],
      learnTitle: "これから学びたいこと",
      learnItems: [
        {
          title: "チーム開発と Code Review",
          text: "本番チームリポジトリでの開発：コードレビュー、クリーンな PR 設計、迅速な共同イテレーション。",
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
            "JavaScript",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel",
            "Node.js",
            "Stripe API",
            "Python",
            "Telegram Bot API",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity, Codex)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions",
          ],
        },
        {
          title: "Git & 基礎",
          items: [
            "Git / GitHub",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java",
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
          desc: "フロントエンド開発の実践（HTML5、CSS3、JavaScript、Bootstrap）、Python と Java の基礎、デジタルメディア制作（Blender・脚本作成）。",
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
        { name: "英語", level: "B1" },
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
      role: "AI & Web Developer · Product Prototyping",
      bio: "Astana IT University 미디어 테크놀로지 2학년 학생입니다. UI 디자인부터 Vercel 배포까지 웹 제품, 텔레그램 봇, AI 파이프라인을 만듭니다.",
      ctaProjects: "프로젝트 보기",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "위치",
        locationValue: "카자흐스탄 아스타나",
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
          meta: "개인 프로젝트 · 2026",
          title: "kvartiry-monitor",
          description:
            "확장 가능한 아키텍처로 아스타나 아파트 가격과 잔여 세대를 24/7 모니터링하는 Telegram 봇(현재 4개 건설사 6개 단지 지원: SVOYDOM, BiGroup, Sat-Ns, Sensata).",
          imageAlt: "kvartiry_bot 텔레그램 봇 스크린샷",
          highlights: [
            "직접 JSON API + Playwright 폴백, 비주거 공간 필터링, 부분 카탈로그 내 사라진/재등장한 매물 추적 및 단지별 오류 격리.",
            "다중 사용자 개인화: 사용자별 단지 선택, 맞춤형 리포트 형식, 일일 자동 요약 및 수동 업데이트 필터링.",
            "Vercel Serverless 웹훅(api/webhook.py) 기반 날짜 비교 마법사 및 GitHub Actions 자동 수집.",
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
              label: "Telegram에서 봇 열기",
              href: "https://t.me/KV_check_bot",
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
            "전체 페이지의 비주얼 스타일, 다크 테마, 메뉴·애니메이션, 메인 페이지, 계정 페이지 및 회원가입 폼 유효성 검사를 담당했습니다.",
            "테스트 결제를 위해 Stripe PaymentIntents API를 연동한 Node.js 백엔드를 구현했습니다.",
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
          badge: "로컬 스튜디오",
          links: [
            {
              label: "YouTube에서 샘플 보기",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "대학교 수업 프로젝트 · 2026",
          title: "computerstoreproject",
          description:
            "Java와 Spring Boot로 구축하고 PostgreSQL 데이터베이스에 연결한 컴퓨터 스토어 백엔드 애플리케이션.",
          imageAlt: "computerstoreproject Java Spring Boot 및 PostgreSQL 미리보기",
          highlights: [
            "Spring Boot 기반 상품·주문 관리용 REST API.",
            "Spring Data JPA와 PostgreSQL 데이터 계층, Lombok 및 Maven 사용.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "GitHub 코드",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "개발에 AI 써 보기",
          text: "프로젝트 구조를 고민할 때, 코드를 리뷰할 때, 버그를 찾을 때 AI를 써 보고 있어요.",
        },
        {
          title: "하루 이틀 만에 프로토타입 만들기",
          text: "봇, 파서, 작은 웹페이지처럼 실제로 돌아가는 걸 하루 이틀 만에 만드는 게 좋아요. 아이디어를 더 발전시킬 만한지 금방 알 수 있거든요.",
        },
        {
          title: "UI/UX 및 비주얼 미디어",
          text: "Media Technologies 전공으로서 타이포그래피와 사용자 경험의 디테일에 집중합니다.",
        },
      ],
      learnTitle: "배우고 싶은 것",
      learnItems: [
        {
          title: "팀 협업 및 Code Review",
          text: "프로덕션 팀 저장소에서 협업: 코드 리뷰, 깔끔한 PR 아키텍처, 빠른 공동 이터레이션.",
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
            "JavaScript",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel",
            "Node.js",
            "Stripe API",
            "Python",
            "Telegram Bot API",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity, Codex)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions",
          ],
        },
        {
          title: "Git & 기초",
          items: [
            "Git / GitHub",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java",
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
          desc: "프론트엔드 개발 집중 실습(HTML5, CSS3, JavaScript, Bootstrap), Python 및 Java 기초, 디지털 미디어(Blender 및 시나리오 작성).",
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
        { name: "영어", level: "B1" },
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
      role: "AI & Web Developer · Product Prototyping",
      bio: "Astana IT University में Media Technologies के द्वितीय वर्ष का छात्र। मैं वेब उत्पाद, Telegram बॉट्स और AI वर्कफ़्लो बनाता हूँ — इंटरफ़ेस डिज़ाइन से Vercel प्रोडक्शन तक।",
      ctaProjects: "प्रोजेक्ट्स देखें",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "स्थान",
        locationValue: "अस्ताना, कज़ाखस्तान",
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
          meta: "व्यक्तिगत प्रोजेक्ट · 2026",
          title: "kvartiry-monitor",
          description:
            "अस्ताना में फ्लैट की कीमतों और उपलब्धता की 24/7 निगरानी करने वाला एक्सटेंसिबल Telegram बॉट (फिलहाल 4 डेवलपर्स के 6 कॉम्प्लेक्स: SVOYDOM, BiGroup, Sat-Ns, Sensata)।",
          imageAlt: "kvartiry_bot Telegram बॉट का स्क्रीनशॉट",
          highlights: [
            "Playwright फॉलबैक के साथ डायरेक्ट JSON API, नॉन-रेजिडेंशियल फ़िल्टरिंग, गायब/वापस आए लॉट्स की ट्रैकिंग और प्रति-कॉम्प्लेक्स एरर आइसोलेशन।",
            "मल्टी-यूज़र पर्सनलाइज़ेशन: प्रति यूज़र कॉम्प्लेक्स चयन, कस्टम रिपोर्ट फ़ॉर्मेट और फ़िल्टर्ड दैनिक ऑटो-सारांश।",
            "तारीख तुलना विज़ार्ड के साथ Vercel Serverless वेबहुक (api/webhook.py) और GitHub Actions द्वारा ऑटोमैटिक डेटा संग्रह।",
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
              label: "Telegram में बॉट खोलें",
              href: "https://t.me/KV_check_bot",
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
            "सभी पेजों के विज़ुअल स्टाइल, डार्क थीम, मेन्यू और एनीमेशन के साथ होमपेज, अकाउंट पेज और रजिस्ट्रेशन फॉर्म वैलिडेशन की ज़िम्मेदारी संभाली।",
            "टेस्ट पेमेंट्स के लिए Stripe PaymentIntents API इंटीग्रेशन के साथ Node.js बैकएंड तैयार किया।",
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
          badge: "लोकल स्टूडियो",
          links: [
            {
              label: "YouTube पर उदाहरण देखें",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "यूनिवर्सिटी प्रोजेक्ट · 2026",
          title: "computerstoreproject",
          description:
            "Java और Spring Boot में बना कंप्यूटर स्टोर का बैकएंड एप्लिकेशन, PostgreSQL डेटाबेस से जुड़ा हुआ।",
          imageAlt: "computerstoreproject के लिए Java Spring Boot और PostgreSQL प्रीव्यू",
          highlights: [
            "प्रोडक्ट्स और ऑर्डर्स के लिए Spring Boot REST API।",
            "Spring Data JPA और PostgreSQL डेटा लेयर, Lombok और Maven के साथ।",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "GitHub पर कोड",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "डेवलपमेंट में AI",
          text: "प्रोजेक्ट का ढाँचा तय करते समय, कोड की समीक्षा करते समय या बग ढूँढ़ते समय मैं AI का इस्तेमाल करके देखता हूँ।",
        },
        {
          title: "एक-दो दिन में प्रोटोटाइप",
          text: "मुझे एक-दो दिन में कोई काम करने वाली चीज़ बनाना पसंद है, जैसे बॉट, पार्सर या छोटा-सा वेब पेज। इससे जल्दी समझ आता है कि आइडिया पर आगे काम करना चाहिए या नहीं।",
        },
        {
          title: "UI/UX और विज़ुअल मीडिया",
          text: "Media Technologies के छात्र के रूप में टाइपोग्राफी और यूज़र अनुभव पर विशेष ध्यान।",
        },
      ],
      learnTitle: "मैं क्या सीखना चाहता हूँ",
      learnItems: [
        {
          title: "टीम इंजीनियरिंग और Code Review",
          text: "प्रोडक्शन टीम रिपॉजिटरी में काम करना: कोड रिव्यू, साफ़ PR आर्किटेक्चर और तेज़ सहयोगी इटरेशन।",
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
            "JavaScript",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel",
            "Node.js",
            "Stripe API",
            "Python",
            "Telegram Bot API",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity, Codex)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions",
          ],
        },
        {
          title: "Git और आधार",
          items: [
            "Git / GitHub",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java",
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
          desc: "Frontend विकास (HTML5, CSS3, JavaScript, Bootstrap) का गहन अभ्यास, Python और Java की बुनियादी बातें, तथा डिजिटल मीडिया (Blender और screenwriting)।",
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
        { name: "अंग्रेज़ी", level: "B1" },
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
      role: "AI & Web Developer · Product Prototyping",
      bio: "طالب في السنة الثانية بتخصص تقنيات الإعلام في جامعة أستانا لتقنية المعلومات. أبني منتجات الويب وبوتات تيليجرام ومسارات الذكاء الاصطناعي — من تصميم الواجهة إلى النشر على Vercel.",
      ctaProjects: "عرض المشاريع",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "الموقع",
        locationValue: "أستانا، كازاخستان",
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
          meta: "مشروع شخصي · 2026",
          title: "kvartiry-monitor",
          description:
            "بوت تيليجرام يعمل 24/7 ببنية قابلة للتوسع لمراقبة أسعار وتوفر الشقق في أستانا (حالياً 6 مجمعات من 4 مطورين: SVOYDOM وBiGroup وSat-Ns وSensata).",
          imageAlt: "لقطة شاشة لبوت تيليجرام kvartiry_bot",
          highlights: [
            "واجهات JSON API مباشرة مع خطة بديلة عبر Playwright، وتصفية الوحدات غير السكنية، وتتبع الوحدات المختفية والعائدة مع عزل الأعطال لكل مجمع.",
            "تخصيص متعدد المستخدمين: اختيار المجمعات لكل مستخدم، وتنسيقات تقارير مخصصة، وتصفية الملخصات اليومية التلقائية.",
            "Webhook بدون خادم على Vercel (api/webhook.py) مع معالج مقارنة التواريخ وجمع البيانات تلقائياً عبر GitHub Actions.",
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
              label: "افتح البوت في تيليجرام",
              href: "https://t.me/KV_check_bot",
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
            "توليت تصميم النمط البصري والوضع الداكن والقائمة والحركات في جميع الصفحات، إلى جانب الصفحة الرئيسية وصفحة الحساب والتحقق من نماذج التسجيل.",
            "طوّرت الواجهة الخلفية بـ Node.js مع تكامل Stripe PaymentIntents API لمعالجة المدفوعات التجريبية.",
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
          badge: "استوديو محلي",
          links: [
            {
              label: "شاهد مثالاً على YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "مشروع جامعي · 2026",
          title: "computerstoreproject",
          description:
            "تطبيق خلفية لمتجر حواسيب مبني بـ Java وSpring Boot ومتصل بقاعدة بيانات PostgreSQL.",
          imageAlt: "معاينة بنية Java Spring Boot وPostgreSQL لمشروع computerstoreproject",
          highlights: [
            "واجهة REST API باستخدام Spring Boot لإدارة المنتجات والطلبات.",
            "طبقة بيانات بـ Spring Data JPA وPostgreSQL مع Lombok وMaven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "الكود على GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "الذكاء الاصطناعي في البرمجة",
          text: "أجرّب استخدام الذكاء الاصطناعي في مراحل مختلفة: عند التفكير في بنية المشروع، أو مراجعة الكود، أو البحث عن خطأ.",
        },
        {
          title: "نماذج أولية في يوم أو يومين",
          text: "أحب أن أبني شيئًا يعمل في يوم أو يومين، مثل بوت أو أداة لتحليل البيانات أو صفحة ويب صغيرة. هكذا أعرف بسرعة إن كانت الفكرة تستحق المتابعة.",
        },
        {
          title: "تصميم الواجهات والوسائط البصرية",
          text: "دراستي لتقنيات الإعلام تجعلني أهتم بالتفاصيل والخطوط وسهولة الاستخدام.",
        },
      ],
      learnTitle: "ما أريد تعلمه",
      learnItems: [
        {
          title: "العمل الجماعي ومراجعة الكود",
          text: "العمل في مستودعات الإنتاج ضمن فريق: مراجعة الكود، هيكلة طلبات السحب، والتكرار السريع المشترك.",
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
            "JavaScript",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel",
            "Node.js",
            "Stripe API",
            "Python",
            "Telegram Bot API",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity, Codex)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions",
          ],
        },
        {
          title: "Git والأساسيات",
          items: [
            "Git / GitHub",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java",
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
          desc: "تطبيق مكثف في تطوير الواجهات (HTML5 وCSS3 وJavaScript وBootstrap)، وأساسيات البرمجة بـ Python وJava، والوسائط الرقمية (Blender وكتابة السيناريو).",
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
        { name: "الإنجليزية", level: "B1" },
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
