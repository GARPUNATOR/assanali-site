import { ContentDict } from "../types";

export const GROUP_3: Record<"zh" | "ja" | "ko" | "hi" | "ar", ContentDict> = {
  zh: {
    ui: { zoom: "放大", close: "关闭", details: "详情", certificate: "查看证书", language: "选择语言", previousPhoto: "上一张照片", nextPhoto: "下一张照片", darkMode: "深色模式", galleryImageCount: "图库图片数：{count}" },
    nav: {
      primaryLabel: "主导航",
      mobileLabel: "移动端导航",
      about: "关于我",
      projects: "项目",
      interests: "兴趣与目标",
      education: "教育背景",
      contacts: "联系方式",
    },
    hero: {
      status: "寻找实习机会",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "我专注于构建 Web 产品、Telegram 机器人和 AI 工作流——从界面设计到 Vercel 生产部署。",
      ctaProjects: "查看项目",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "所在地",
        locationValue: "哈萨克斯坦阿斯塔纳",
        universityLabel: "大学",
        universityValue: "Astana IT University · 大二",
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
          contribution: "实现了价格自动采集和 Telegram 报告自动推送。",
          shortDescription:
            "采用可扩展架构、全天候监控阿斯塔纳新建公寓价格与房源的 Telegram 机器人",
          description:
            "可扩展架构的 7×24 Telegram 机器人，实时监控阿斯塔纳新房价格与房源（目前覆盖 4 家开发商的 6 个楼盘：SVOYDOM、BiGroup、Sat-Ns、Sensata）。",
          imageAlt: "kvartiry_bot Telegram 机器人界面截图",
          galleryAlt: {
            report: "Telegram 机器人中的公寓库存和价格报告",
            menu: "带有监控设置的 Telegram 机器人菜单",
          },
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
          contribution: "开发了界面并接入 Stripe 测试支付。",
          description:
            "多页面烘焙坊与咖啡馆网站，包含购物车、个人中心及用于测试支付的 Node.js 微后端。",
          imageAlt: "Bakery-52 网站首页截图",
          galleryAlt: {
            bakeryMenu: "菜单页面",
            bakeryAbout: "关于面包店的页面",
            bakeryContacts: "联系页面",
            bakeryRegister: "注册表单",
            bakeryDark: "顾客评价和深色模式开关",
          },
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
          contribution: "用 React 和 Remotion 搭建了 Shorts 制作流程。",
          description:
            "基于 React + TypeScript + Remotion 的程序化 2D/SVG 竖屏视频工作室，配合自定义 AI Agent 流程。",
          imageAlt: "React 与 Remotion 竖屏短视频画面",
          galleryAlt: {
            zeroGravity: "关于失重十秒的 YouTube Shorts 视频画面",
            commentPlans: "关于五亿美元预算的 YouTube Shorts 视频画面",
          },
          highlights: [
            "素材库：带姿势预设的角色、3D 场景、HUD，以及与 words.json 同步的动态字幕。新一集由现成组件拼装而成，通过 FFmpeg 导出。",
            "Agent 流水线：脚本、配音、100–200 帧测试、视觉审查与渲染。每个 Bug 都记录在 bug-log.md，AI 不会在后续剧集中重复犯错。",
            "成品视频可按需通过 YouTube Data API 上传到 YouTube。",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
            "YouTube Data API",
            "Python",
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
          contribution: "开发了商品和订单的 REST API。",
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
          title: "让 AI 功能更可靠",
          text: "我想学习如何检查模型的回答、发现上线后的错误，并确保即使 AI 没能完成任务，用户也能继续工作。",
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
          title: "Getting Started with Git and GitHub (IBM)",
          period: "实践课程 · 2026",
          desc: "仓库管理、分支策略、合并冲突解决与 Pull Request。",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "实践课程 · 2026",
          desc: "关系型数据表设计、数据关联与 PostgreSQL 基础 SQL 查询。",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "实践课程 · 2026",
          desc: "用户流程、原型设计与界面设计核心原则。",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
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
      backToTop: "返回顶部",
    },
  },
  ja: {
    ui: { zoom: "拡大", close: "閉じる", details: "詳細", certificate: "証明書", language: "言語を選択", previousPhoto: "前の画像", nextPhoto: "次の画像", darkMode: "ダークモード", galleryImageCount: "ギャラリーの画像数：{count}" },
    nav: {
      primaryLabel: "メインナビゲーション",
      mobileLabel: "モバイルナビゲーション",
      about: "自己紹介",
      projects: "プロジェクト",
      interests: "興味と目標",
      education: "学歴",
      contacts: "連絡先",
    },
    hero: {
      status: "インターン募集中",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "UIデザインからVercelの本番デプロイまで、WebプロダクトやTelegramボット、AIワークフローを開発しています。",
      ctaProjects: "プロジェクトを見る",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "所在地",
        locationValue: "カザフスタン・アスタナ",
        universityLabel: "大学",
        universityValue: "Astana IT University · 2年",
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
          contribution: "価格収集と Telegram でのレポート配信を自動化しました。",
          shortDescription:
            "アスタナの新築マンションの価格と販売状況を24時間365日監視する、拡張可能な設計の Telegram Bot",
          description:
            "拡張可能な設計でアスタナの新築価格と空室状況を24時間監視する Telegram Bot（現在デベロッパー4社・6物件に対応：SVOYDOM、BiGroup、Sat-Ns、Sensata）。",
          imageAlt: "Telegramボット kvartiry_bot の画面スクリーンショット",
          galleryAlt: {
            report: "Telegramボットの空き物件と価格のレポート",
            menu: "監視設定を表示したTelegramボットのメニュー",
          },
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
          contribution: "画面を実装し、Stripe のテスト決済を組み込みました。",
          description:
            "カート機能、マイページ、Node.jsテスト決済バックエンドを備えたベーカリー＆カフェのWebサイト。",
          imageAlt: "Bakery-52 トップページのスクリーンショット",
          galleryAlt: {
            bakeryMenu: "メニューページ",
            bakeryAbout: "ベーカリー紹介ページ",
            bakeryContacts: "お問い合わせページ",
            bakeryRegister: "登録フォーム",
            bakeryDark: "レビューとダークモード切替",
          },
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
          contribution: "React と Remotion で Shorts の制作フローを構築しました。",
          description:
            "React + TypeScript + Remotion と独自のAIエージェントパイプラインで構築した縦型2D/SVG動画スタジオ。",
          imageAlt: "ReactとRemotionで作成した縦型動画のフレーム",
          galleryAlt: {
            zeroGravity: "重力が10秒間なくなるYouTube Shortsの一場面",
            commentPlans: "予算5億ドルをテーマにしたYouTube Shortsの一場面",
          },
          highlights: [
            "アセットライブラリ：ポーズプリセット付きキャラクター、3Dロケーション、HUD、words.json同期のキネティック字幕。新しいエピソードは既存コンポーネントから組み立て、FFmpegで書き出します。",
            "エージェントパイプライン：脚本、ナレーション、100〜200フレームのテスト、ビジュアルレビュー、レンダリング。バグはすべてbug-log.mdに記録し、AIが次のエピソードで繰り返さないようにします。",
            "完成した動画は、リクエストに応じてYouTube Data API経由でYouTubeにアップロードされます。",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
            "YouTube Data API",
            "Python",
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
          contribution: "商品と注文を扱う REST API を開発しました。",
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
          title: "AI機能の信頼性を高める",
          text: "モデルの回答を確認し、リリース後の問題に気づき、AIがうまく対応できないときでもユーザーが作業を続けられる方法を学びたいです。",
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
          title: "Getting Started with Git and GitHub (IBM)",
          period: "実践コース · 2026",
          desc: "リポジトリ管理、ブランチ戦略、マージ、Pull Request。",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "実践コース · 2026",
          desc: "リレーショナルテーブル設計、データの関連付け、PostgreSQL の基本的な SQL クエリ。",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "実践コース · 2026",
          desc: "ユーザーフロー、プロトタイピング、インターフェース設計の基本原則。",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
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
      backToTop: "トップへ",
    },
  },
  ko: {
    ui: { zoom: "확대", close: "닫기", details: "자세히", certificate: "수료증", language: "언어 선택", previousPhoto: "이전 사진", nextPhoto: "다음 사진", darkMode: "다크 모드", galleryImageCount: "갤러리 이미지 수: {count}" },
    nav: {
      primaryLabel: "기본 탐색 메뉴",
      mobileLabel: "모바일 탐색 메뉴",
      about: "소개",
      projects: "프로젝트",
      interests: "관심사 및 목표",
      education: "학력",
      contacts: "연락처",
    },
    hero: {
      status: "인턴십 지원 중",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "UI 디자인부터 Vercel 배포까지 웹 제품, 텔레그램 봇, AI 파이프라인을 만듭니다.",
      ctaProjects: "프로젝트 보기",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "위치",
        locationValue: "카자흐스탄 아스타나",
        universityLabel: "대학교",
        universityValue: "Astana IT University · 2학년",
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
          contribution: "가격 수집과 Telegram 보고서 발송을 자동화했습니다.",
          shortDescription:
            "확장 가능한 아키텍처로 아스타나 신축 아파트의 가격과 잔여 세대를 24/7 모니터링하는 Telegram 봇",
          description:
            "확장 가능한 아키텍처로 아스타나 아파트 가격과 잔여 세대를 24/7 모니터링하는 Telegram 봇(현재 4개 건설사 6개 단지 지원: SVOYDOM, BiGroup, Sat-Ns, Sensata).",
          imageAlt: "kvartiry_bot 텔레그램 봇 스크린샷",
          galleryAlt: {
            report: "텔레그램 봇의 아파트 매물 및 가격 보고서",
            menu: "모니터링 설정이 표시된 텔레그램 봇 메뉴",
          },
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
          contribution: "인터페이스를 개발하고 Stripe 테스트 결제를 연동했습니다.",
          description:
            "장바구니, 마이페이지, 테스트 결제용 Node.js 마이크로 백엔드를 갖춘 베이커리 멀티페이지 웹사이트.",
          imageAlt: "Bakery-52 홈페이지 스크린샷",
          galleryAlt: {
            bakeryMenu: "메뉴 페이지",
            bakeryAbout: "베이커리 소개 페이지",
            bakeryContacts: "문의 페이지",
            bakeryRegister: "회원가입 양식",
            bakeryDark: "리뷰와 다크 모드 전환 버튼",
          },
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
          contribution: "React와 Remotion으로 Shorts 제작 파이프라인을 구축했습니다.",
          description:
            "React + TypeScript + Remotion 및 자체 AI 에이전트 파이프라인으로 구축한 세로형 2D/SVG 영상 스튜디오.",
          imageAlt: "React와 Remotion으로 제작한 세로형 영상 프레임",
          galleryAlt: {
            zeroGravity: "중력이 10초 동안 사라지는 유튜브 쇼츠의 한 장면",
            commentPlans: "5억 달러 예산을 다룬 유튜브 쇼츠의 한 장면",
          },
          highlights: [
            "에셋 라이브러리: 포즈 프리셋이 있는 캐릭터, 3D 로케이션, HUD, words.json과 동기화된 키네틱 자막. 새 에피소드는 완성된 컴포넌트로 조립하고 FFmpeg로 내보냅니다.",
            "에이전트 파이프라인: 시나리오, 더빙, 100–200프레임 테스트, 시각 검수, 렌더링. 모든 버그를 bug-log.md에 기록해 AI가 다음 에피소드에서 반복하지 않게 합니다.",
            "완성된 영상은 요청 시 YouTube Data API를 통해 YouTube에 업로드됩니다.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
            "YouTube Data API",
            "Python",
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
          contribution: "상품과 주문을 위한 REST API를 개발했습니다.",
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
          title: "AI 기능의 신뢰성 높이기",
          text: "모델의 답변을 검증하고 출시 이후에 발생하는 오류를 찾아내는 법을 배우고 싶습니다. AI가 작업을 제대로 처리하지 못해도 사용자가 하던 일을 계속할 수 있게 하고 싶습니다.",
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
          title: "Getting Started with Git and GitHub (IBM)",
          period: "실습 과정 · 2026",
          desc: "저장소, 브랜치 전략, 병합 및 Pull Request 활용.",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "실습 과정 · 2026",
          desc: "관계형 테이블 설계, 데이터 관계 및 PostgreSQL 기본 SQL 쿼리.",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "실습 과정 · 2026",
          desc: "사용자 흐름, 프로토타이핑 및 인터페이스 디자인의 핵심 원칙.",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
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
      backToTop: "맨 위로",
    },
  },
  hi: {
    ui: { zoom: "ज़ूम करें", close: "बंद करें", details: "विवरण", certificate: "प्रमाणपत्र", language: "भाषा चुनें", previousPhoto: "पिछली फ़ोटो", nextPhoto: "अगली फ़ोटो", darkMode: "डार्क मोड", galleryImageCount: "गैलरी में चित्रों की संख्या: {count}" },
    nav: {
      primaryLabel: "मुख्य नेविगेशन",
      mobileLabel: "मोबाइल नेविगेशन",
      about: "मेरे बारे में",
      projects: "प्रोजेक्ट्स",
      interests: "रुचियाँ और लक्ष्य",
      education: "शिक्षा",
      contacts: "संपर्क",
    },
    hero: {
      status: "इंटर्नशिप के लिए उपलब्ध",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "मैं वेब उत्पाद, Telegram बॉट्स और AI वर्कफ़्लो बनाता हूँ — इंटरफ़ेस डिज़ाइन से Vercel प्रोडक्शन तक।",
      ctaProjects: "प्रोजेक्ट्स देखें",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "स्थान",
        locationValue: "अस्ताना, कज़ाखस्तान",
        universityLabel: "विश्वविद्यालय",
        universityValue: "Astana IT University · वर्ष 2",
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
          contribution: "कीमतें इकट्ठा करने और Telegram पर रिपोर्ट भेजने की प्रक्रिया स्वचालित की।",
          shortDescription:
            "अस्ताना की नई आवासीय परियोजनाओं में फ़्लैट की कीमतों और उपलब्धता की चौबीसों घंटे निगरानी करने वाला Telegram बॉट, जिसकी संरचना का विस्तार किया जा सकता है",
          description:
            "अस्ताना में फ्लैट की कीमतों और उपलब्धता की 24/7 निगरानी करने वाला एक्सटेंसिबल Telegram बॉट (फिलहाल 4 डेवलपर्स के 6 कॉम्प्लेक्स: SVOYDOM, BiGroup, Sat-Ns, Sensata)।",
          imageAlt: "kvartiry_bot Telegram बॉट का स्क्रीनशॉट",
          galleryAlt: {
            report: "Telegram बॉट में अपार्टमेंट की उपलब्धता और कीमतों की रिपोर्ट",
            menu: "निगरानी की सेटिंग वाला Telegram बॉट का मेनू",
          },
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
          contribution: "इंटरफ़ेस बनाया और Stripe के टेस्ट भुगतान जोड़े।",
          description:
            "शॉपिंग कार्ट, यूज़र अकाउंट और टेस्ट पेमेंट्स के लिए Node.js माइक्रो-बैकएंड वाली मल्टी-पेज बेकरी वेबसाइट।",
          imageAlt: "Bakery-52 होमपेज का स्क्रीनशॉट",
          galleryAlt: {
            bakeryMenu: "मेनू पेज",
            bakeryAbout: "बेकरी का परिचय पेज",
            bakeryContacts: "संपर्क पेज",
            bakeryRegister: "पंजीकरण फ़ॉर्म",
            bakeryDark: "समीक्षाएँ और डार्क मोड का स्विच",
          },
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
          contribution: "React और Remotion से Shorts बनाने का वर्कफ़्लो तैयार किया।",
          description:
            "React + TypeScript + Remotion और कस्टम AI एजेंट पाइपलाइन पर बना वर्टिकल 2D/SVG वीडियो स्टूडियो।",
          imageAlt: "React और Remotion में बने वर्टिकल वीडियो का फ्रेम",
          galleryAlt: {
            zeroGravity: "गुरुत्वाकर्षण के बिना दस सेकंड पर बने YouTube Shorts का दृश्य",
            commentPlans: "50 करोड़ डॉलर के बजट पर बने YouTube Shorts का दृश्य",
          },
          highlights: [
            "असेट लाइब्रेरी: पोज़ प्रीसेट वाला किरदार, 3D लोकेशन, HUD और words.json से सिंक किनेटिक कैप्शन। नया एपिसोड तैयार कंपोनेंट से बनता है और FFmpeg से एक्सपोर्ट होता है।",
            "एजेंट पाइपलाइन: स्क्रिप्ट, वॉइसओवर, 100–200 फ्रेम का टेस्ट, विज़ुअल रिव्यू और रेंडर। हर बग bug-log.md में दर्ज होता है, ताकि AI अगले एपिसोड में उसे न दोहराए।",
            "तैयार वीडियो अनुरोध पर YouTube Data API के ज़रिए YouTube पर अपलोड होता है।",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
            "YouTube Data API",
            "Python",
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
          contribution: "उत्पादों और ऑर्डर के लिए REST API बनाया।",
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
          title: "AI फ़ीचर को ज़्यादा भरोसेमंद बनाना",
          text: "मैं सीखना चाहता हूँ कि मॉडल के जवाब कैसे जाँचें, लॉन्च के बाद गलतियाँ कैसे पहचानें और AI के काम पूरा न कर पाने पर भी उपयोगकर्ता अपना काम कैसे जारी रख सकें।",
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
          title: "Getting Started with Git and GitHub (IBM)",
          period: "प्रैक्टिकल कोर्स · 2026",
          desc: "रिपॉजिटरी, ब्रांचिंग, मर्ज और Pull Requests।",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "प्रैक्टिकल कोर्स · 2026",
          desc: "रिलेशनल टेबल डिज़ाइन, डेटा रिलेशनशिप और PostgreSQL में बेसिक SQL क्वेरीज़।",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "प्रैक्टिकल कोर्स · 2026",
          desc: "यूज़र फ़्लो, प्रोटोटाइपिंग और इंटरफ़ेस डिज़ाइन के मुख्य सिद्धांत।",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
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
      backToTop: "ऊपर जाएँ",
    },
  },
  ar: {
    ui: { zoom: "تكبير", close: "إغلاق", details: "التفاصيل", certificate: "الشهادة", language: "اختر اللغة", previousPhoto: "الصورة السابقة", nextPhoto: "الصورة التالية", darkMode: "الوضع الداكن", galleryImageCount: "عدد الصور في المعرض: {count}" },
    nav: {
      primaryLabel: "التنقل الرئيسي",
      mobileLabel: "التنقل على الهاتف",
      about: "عني",
      projects: "المشاريع",
      interests: "الاهتمامات والأهداف",
      education: "التعليم",
      contacts: "التواصل",
    },
    hero: {
      status: "متاح للتدريب",
      firstName: "أسنالي",
      lastName: "شايمورات",
      role: "AI & Web Developer · Product Prototyping",
      bio: "أبني منتجات الويب وبوتات تيليجرام ومسارات الذكاء الاصطناعي — من تصميم الواجهة إلى النشر على Vercel.",
      ctaProjects: "عرض المشاريع",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "الموقع",
        locationValue: "أستانا، كازاخستان",
        universityLabel: "الجامعة",
        universityValue: "Astana IT University · السنة 2",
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
          contribution: "أتمتُّ جمع الأسعار وإرسال التقارير عبر تيليجرام.",
          shortDescription:
            "بوت تيليجرام ببنية قابلة للتوسعة يراقب على مدار الساعة أسعار الشقق وتوفرها في المشاريع السكنية الجديدة في أستانا",
          description:
            "بوت تيليجرام يعمل 24/7 ببنية قابلة للتوسع لمراقبة أسعار وتوفر الشقق في أستانا (حالياً 6 مجمعات من 4 مطورين: SVOYDOM وBiGroup وSat-Ns وSensata).",
          imageAlt: "لقطة شاشة لبوت تيليجرام kvartiry_bot",
          galleryAlt: {
            report: "تقرير توافر الشقق وأسعارها في بوت تيليجرام",
            menu: "قائمة بوت تيليجرام مع إعدادات المتابعة",
          },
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
          contribution: "طوّرت الواجهة ودمجت المدفوعات التجريبية عبر Stripe.",
          description:
            "موقع متعدد الصفحات لمخبز ومقهى مع سلة تسوق وحساب مستخدم وخادم Node.js مصغر لمدفوعات الاختبار.",
          imageAlt: "لقطة شاشة للصفحة الرئيسية لموقع Bakery-52",
          galleryAlt: {
            bakeryMenu: "صفحة قائمة المنتجات",
            bakeryAbout: "صفحة التعريف بالمخبز",
            bakeryContacts: "صفحة التواصل",
            bakeryRegister: "نموذج التسجيل",
            bakeryDark: "آراء الزبائن وزر تبديل الوضع الداكن",
          },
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
          contribution: "أنشأت سير عمل لإنتاج Shorts باستخدام React وRemotion.",
          description:
            "استوديو فيديو عمودي 2D/SVG مبني بـ React + TypeScript + Remotion مع مسار وكلاء AI.",
          imageAlt: "إطار من فيديو عمودي مبني بـ React وRemotion",
          galleryAlt: {
            zeroGravity: "لقطة من فيديو YouTube Shorts عن عشر ثوانٍ بلا جاذبية",
            commentPlans: "لقطة من فيديو YouTube Shorts عن ميزانية قدرها 500 مليون دولار",
          },
          highlights: [
            "مكتبة أصول: شخصية بإعدادات وضعيات جاهزة، ومواقع ثلاثية الأبعاد، وHUD، وترجمات حركية متزامنة مع words.json. تُجمَّع الحلقة الجديدة من مكونات جاهزة ويتم التصدير عبر FFmpeg.",
            "خط عمل الوكلاء: السيناريو، التعليق الصوتي، اختبار 100–200 إطار، مراجعة بصرية، ثم التصيير. يُسجَّل كل خطأ في bug-log.md حتى لا يكرره الذكاء الاصطناعي في الحلقات التالية.",
            "يُرفع الفيديو الجاهز إلى YouTube عند الطلب عبر YouTube Data API.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
            "YouTube Data API",
            "Python",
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
          contribution: "طوّرت واجهة REST API للمنتجات والطلبات.",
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
          title: "جعل ميزات الذكاء الاصطناعي أكثر موثوقية",
          text: "أريد أن أتعلم كيف أتحقق من إجابات النموذج، وأرصد الأخطاء بعد الإطلاق، وأتيح للمستخدمين مواصلة عملهم حتى إذا لم يتمكن الذكاء الاصطناعي من إتمام المهمة.",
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
          title: "Getting Started with Git and GitHub (IBM)",
          period: "دورة عملية · 2026",
          desc: "المستودعات والفروع والدمج وطلبات السحب.",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "دورة عملية · 2026",
          desc: "تصميم الجداول العلائقية، العلاقات بين البيانات، واستعلامات SQL الأساسية في PostgreSQL.",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "دورة عملية · 2026",
          desc: "مسارات المستخدم، النمذجة الأولية، والمبادئ الأساسية لتصميم الواجهات.",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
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
      backToTop: "إلى الأعلى",
    },
  },
};
