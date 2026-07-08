import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronRight,
  Download,
  GitBranch,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import Portfolio from './Portfolio';
import advantagesData from './advantagesData';
import CardSwap, { Card } from './components/CardSwap/CardSwap';
import SplashCursor from './components/SplashCursor';
import usePortfolioAnimations from './usePortfolioAnimations';

const PixelBlast = lazy(() => import('./components/PixelBlast'));

const navItems = [
  { label: '首页', href: '#home' },
  { label: '关于我', href: '#about' },
  { label: '精选项目', href: '#projects' },
  { label: '个人优势', href: '#strengths' },
  { label: '作品集', href: '#portfolio' },
  { label: '联系方式', href: '#contact' },
];

const timelineMetricTokens = ['100%', '18%', '22%', '30+', '1200+', '2 场'];
const timelineMetricPattern = /(100%|18%|22%|30\+|1200\+|2 场)/g;

const contactPixelDesktopProps = {
  variant: 'circle',
  pixelSize: 5,
  color: '#A855F7',
  patternScale: 1.35,
  patternDensity: 1.45,
  pixelSizeJitter: 0.12,
  enableRipples: true,
  rippleSpeed: 0.35,
  rippleThickness: 0.1,
  rippleIntensityScale: 1.25,
  liquid: true,
  liquidStrength: 0.08,
  liquidRadius: 1.1,
  liquidWobbleSpeed: 4,
  speed: 0.55,
  edgeFade: 0.15,
  transparent: true,
};

const contactPixelTabletProps = {
  ...contactPixelDesktopProps,
  pixelSize: 7,
  patternDensity: 1.05,
  liquidStrength: 0.06,
  rippleIntensityScale: 1.1,
  speed: 0.42,
};

const contactPixelMobileProps = {
  variant: 'circle',
  pixelSize: 9,
  color: '#B497CF',
  patternScale: 1.3,
  patternDensity: 0.8,
  pixelSizeJitter: 0.05,
  enableRipples: false,
  liquid: false,
  speed: 0.35,
  edgeFade: 0.3,
  transparent: true,
};

const experienceData = [
  {
    id: 'work-ai-ops',
    type: '工作经历',
    period: '2024.7-2026.7',
    title: 'AI 产品运营',
    orgLabel: '公司',
    org: '上海市大数据股份有限公司',
    primary: {
      id: 'ai-product-growth',
      title: 'AI 产品运营与用户增长',
      points: [
        '负责随申办 AI 产品与数字化服务运营，围绕用户路径、功能使用、满意度和投诉数据制定迭代策略，推动用户问题闭环率保持 100%。',
        '搭建用户行为分析与运营指标监控机制，跟踪 DAU、功能使用率、留存、满意度等指标，通过漏斗分析定位流失环节，推动留存率提升 18%，投诉率下降 22%。',
      ],
    },
    collapsibles: [
      {
        id: 'ai-content',
        title: 'AI 内容运营',
        points: [
          '负责新媒体内容矩阵运营，策划 AI 应用场景、政务服务及产品推广内容。',
          '建立 AI 内容运营 Skill，搭建自动化新媒体运营工作流，实现内容生产、审核及分发流程提效，显著提升运营效率。',
        ],
      },
      {
        id: 'activity-training',
        title: '活动运营与培训',
        points: [
          '策划 30+ 场线上线下活动，负责活动方案、资源协调、执行和复盘，推动产品曝光与用户增长。',
          '建立产品培训体系，组织市级培训活动 2 场，覆盖 1200+ 用户，输出培训课件、使用手册及 FAQ。',
        ],
      },
    ],
  },
  {
    id: 'education-usst',
    type: '教育经历',
    period: '2020.09 - 2024.06',
    title: '计算机科学与技术 本科',
    orgLabel: '学校',
    org: '上海理工大学',
    primary: {
      id: 'tech-product-collab',
      title: '技术背景与产品协作',
      points: [
        '系统学习计算机基础、产品逻辑、数据分析与前端开发相关课程。',
        '具备技术理解能力，能够与研发、设计、运营等角色协作推进 AI 产品和数字化项目落地。',
      ],
    },
    collapsibles: [],
  },
];

const projects = [
  {
    title: 'AI 政务智能体「申小助」',
    subtitle: '从 0 到 1 的 AI 助手产品设计与运营增长',
    image: '/assets/project-ai-assistant.png',
    period: '2024.09-2025.11',
    tags: ['Dify', 'RAG 知识库', 'Prompt 设计', 'Agent 工作流'],
    summary:
      '基于大模型技术构建政务助手，为用户提供智能问答、政策解读、公文写作与会议纪要生成服务。',
    metrics: [
      '覆盖 80% 高频咨询场景',
      '人工客服接线量下降 45%',
      '用户咨询满意度提升 28%',
      '核心功能使用率提升 32%',
    ],
    details: {
      role: '从 0 到 1 的 AI 助手产品设计与运营增长',
      background:
        '基于大模型搭建政务助手，面向用户提供智能问答、政策解读、公文写作、会议纪要生成等能力。',
      work: [
        {
          title: '产品设计',
          content:
            '基于 Dify 平台能力进行整体方案规划，围绕用户咨询路径、问题分类、知识库结构、问答匹配逻辑、工作流编排和后台配置流程，输出 PRD 文档及高仿真原型。',
        },
        {
          title: '知识库管理',
          content:
            '搭建政务知识库体系，完成知识分类、标签体系及内容运营机制建设。持续完善优化知识库，包括问答逻辑梳理、话术打磨、解决方案优化内容质量。设计 Prompt 模板及标准问答策略，提升模型回答质量。',
        },
        {
          title: '数据监控与分析',
          content:
            '搭建运营数据看板，对问题命中率、转人工率、满意度等进行监控分析。通过 Case 抽检定位算法准确性和产品体验问题，形成复盘并推动问题闭环。',
        },
        {
          title: '竞品调研与产品需求输出',
          content:
            '定期进行竞品分析，从用户反馈、客服一线问题和运营数据中识别有效需求，沉淀产品优化建议，撰写需求说明文档并跟进研发落地。',
        },
        {
          title: '产品推广与用户运营',
          content:
            '组织产品宣传及培训活动，推动产品快速覆盖目标用户。收集并分析 2000+ 用户反馈，推动产品迭代优化。建立用户反馈闭环机制，持续提升用户体验。',
        },
      ],
      result:
        '智能客服上线后覆盖 80% 高频咨询场景，人工客服接线量下降 45%，用户咨询满意度提升 28%。',
    },
  },
  {
    title: '虹口区一网通办增长运营项目',
    subtitle: '区域网办率增长与市民云旗舰店运营',
    image: '/assets/project-growth.png',
    period: '2025.10-2026.07',
    tags: ['用户增长', '活动运营', '品牌内容', 'PRD 协同'],
    summary:
      '负责随申办市民云虹口区旗舰店及一网通办整体运营，围绕区域网办率、服务接入与品牌触达推进增长。',
    metrics: [
      '网办率达到 98.1%',
      '品牌曝光量提升 300%',
      '网办事项覆盖率提升 40%',
      '一季度全市排名进入前五',
    ],
    details: {
      role: '区域网办率增长与市民云旗舰店运营',
      background:
        '负责随申办市民云虹口区旗舰店及虹口区一网通办整体运营，核心目标为提升区域网办率，推动市级考核排名。',
      work: [
        {
          title: '增长策略与活动运营',
          content:
            '拆解网办率、访问量、活动转化和品牌曝光目标；协同虹口各单位策划并落地 30 场线下活动，覆盖 1.3 万+ 用户；策划一网通办 IP 抽奖、改革成果展等线上活动，品牌曝光量提升 300%。',
        },
        {
          title: '产品功能迭代',
          content:
            '对接 30+ 政务单位，推进中小学入学、便民生活、商事登记等高频政务服务事项接入市民云端口；主导“老年人专区 AI 智能客服”“政策拆解平台”“机关工作台”等需求梳理和 PRD 输出，网办事项覆盖率提升 40%。',
        },
        {
          title: '品牌内容运营',
          content:
            '统筹抖音、小红书、微信公众号内容策划与 SOP，打造“处（科）长讲政策”“走进政务服务”等栏目，设计虹口一网通办专属 IP 及周边礼品，粉丝增长 1.2 万，用户品牌辨识度提升 55%。',
        },
      ],
      result:
        '虹口区网办率达到 98.1%，2026 年市民云旗舰店访问量达到 2300w+，一季度全市排名进入前五。',
    },
  },
];

function drawCover(ctx, image, width, height, scale = 1, shiftX = 0, shiftY = 0) {
  const imageRatio = image.width / image.height;
  const canvasRatio = width / height;
  let drawWidth = width * scale;
  let drawHeight = height * scale;

  if (imageRatio > canvasRatio) {
    drawHeight = height * scale;
    drawWidth = drawHeight * imageRatio;
  } else {
    drawWidth = width * scale;
    drawHeight = drawWidth / imageRatio;
  }

  const x = (width - drawWidth) / 2 + shiftX;
  const y = (height - drawHeight) / 2 + shiftY;
  ctx.drawImage(image, x, y, drawWidth, drawHeight);
}

function HeroVideo() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [streamReady, setStreamReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video || !canvas.captureStream) return undefined;

    const ctx = canvas.getContext('2d');
    const image = new Image();
    let raf = 0;
    let running = true;

    canvas.width = 1920;
    canvas.height = 1080;

    const stream = canvas.captureStream(30);
    video.srcObject = stream;
    video.play().catch(() => {});

    image.onload = () => {
      const particles = Array.from({ length: 74 }, (_, index) => ({
        x: (index * 211) % canvas.width,
        y: (index * 137) % canvas.height,
        speed: 0.35 + (index % 9) * 0.08,
        size: 1 + (index % 3),
        phase: index * 0.44,
      }));

      const render = (time) => {
        if (!running) return;
        const t = time / 1000;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#05000a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const zoom = 1.04 + Math.sin(t * 0.2) * 0.018;
        const shiftX = Math.sin(t * 0.12) * 34;
        const shiftY = Math.cos(t * 0.1) * 20;
        drawCover(ctx, image, canvas.width, canvas.height, zoom, shiftX, shiftY);

        const veil = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        veil.addColorStop(0, 'rgba(5, 0, 10, 0.72)');
        veil.addColorStop(0.42, 'rgba(15, 0, 28, 0.34)');
        veil.addColorStop(1, 'rgba(5, 0, 10, 0.86)');
        ctx.fillStyle = veil;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        for (let i = 0; i < 6; i += 1) {
          const y = ((t * 38 + i * 182) % (canvas.height + 220)) - 110;
          const band = ctx.createLinearGradient(0, y, canvas.width, y + 80);
          band.addColorStop(0, 'rgba(160, 74, 255, 0)');
          band.addColorStop(0.52, 'rgba(181, 92, 255, 0.16)');
          band.addColorStop(1, 'rgba(89, 226, 255, 0)');
          ctx.fillStyle = band;
          ctx.fillRect(0, y, canvas.width, 68);
        }

        particles.forEach((particle, index) => {
          particle.y += particle.speed;
          particle.x += Math.sin(t * 0.7 + particle.phase) * 0.22;
          if (particle.y > canvas.height + 20) particle.y = -20;
          const alpha = 0.22 + Math.sin(t + particle.phase) * 0.14;
          ctx.fillStyle = `rgba(210, 168, 255, ${alpha})`;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();

          if (index % 5 === 0) {
            ctx.strokeStyle = `rgba(164, 80, 255, ${alpha * 0.24})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(particle.x + 96, particle.y - 58);
            ctx.stroke();
          }
        });
        ctx.restore();

        raf = requestAnimationFrame(render);
      };

      render(0);
      setStreamReady(true);
    };
    image.onerror = () => setStreamReady(false);
    image.src = '/assets/hero-command.png';

    return () => {
      running = false;
      setStreamReady(false);
      cancelAnimationFrame(raf);
      stream.getTracks().forEach((track) => track.stop());
    };
  }, []);

  return (
    <>
      <img
        className="hero-poster"
        src="/assets/hero-command.png"
        alt=""
        aria-hidden="true"
      />
      <video
        ref={videoRef}
        className={`hero-video ${streamReady ? 'is-ready' : ''}`}
        muted
        autoPlay
        playsInline
        poster="/assets/hero-command.png"
        aria-hidden="true"
      />
      <canvas ref={canvasRef} className="video-canvas" aria-hidden="true" />
    </>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="返回首页">
        <span className="brand-mark">JH</span>
        <span className="brand-text">靳慧</span>
      </a>

      <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="主导航">
        {navItems.map((item) => (
          <a
            key={`${item.label}-${item.href}`}
            className={item.href === '#home' ? 'is-active' : ''}
            href={item.href}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <a
        className="header-contact"
        href="/resume.pdf"
        download="靳慧-AI产品运营简历.pdf"
        aria-label="下载靳慧的AI产品运营简历"
      >
        <Download size={20} />
        <span>下载简历</span>
      </a>

      <button
        className="menu-button"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? '关闭菜单' : '打开菜单'}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  );
}

function SectionHeading({ eyebrow, title, body }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
    </div>
  );
}

function useNarrowScreen(maxWidth = 760) {
  const [isNarrow, setIsNarrow] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(`(max-width: ${maxWidth}px)`).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${maxWidth}px)`);
    const update = () => setIsNarrow(mediaQuery.matches);

    update();
    mediaQuery.addEventListener('change', update);

    return () => mediaQuery.removeEventListener('change', update);
  }, [maxWidth]);

  return isNarrow;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mediaQuery.matches);

    update();
    mediaQuery.addEventListener('change', update);

    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  return reduced;
}

function renderTimelinePoint(point) {
  return point.split(timelineMetricPattern).map((part, index) => {
    if (!part) return null;
    if (timelineMetricTokens.includes(part)) {
      return (
        <strong className="timeline-data" key={`${part}-${index}`}>
          {part}
        </strong>
      );
    }

    return part;
  });
}

function ExperienceTimeline({ items }) {
  const [openPanels, setOpenPanels] = useState({});

  const togglePanel = (key) => {
    setOpenPanels((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  return (
    <div className="timeline-list">
      {items.map((item) => {
        const sections = [item.primary, ...item.collapsibles];

        return (
          <article className="timeline-item" key={item.id}>
            <div className="timeline-marker" aria-hidden="true">
              <span />
            </div>
            <div className="timeline-card">
              <div className="timeline-meta">
                <span>{item.type}</span>
                <strong>{item.period}</strong>
              </div>
              <div className="timeline-title-row">
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.orgLabel}：{item.org}
                  </p>
                </div>
              </div>
              <div className="timeline-accordion">
                {sections.map((section) => {
                  const panelKey = `${item.id}-${section.id}`;
                  const isOpen = Boolean(openPanels[panelKey]);

                  return (
                    <div className={`timeline-fold ${isOpen ? 'is-open' : ''}`} key={panelKey}>
                      <button
                        type="button"
                        className="timeline-toggle"
                        aria-expanded={isOpen}
                        aria-controls={`${panelKey}-panel`}
                        onClick={() => togglePanel(panelKey)}
                      >
                        <span>{section.title}</span>
                        <ChevronRight size={18} />
                      </button>
                      <div
                        id={`${panelKey}-panel`}
                        className={`timeline-panel ${isOpen ? 'is-open' : ''}`}
                      >
                        <div className="timeline-panel-inner">
                          <ul>
                            {section.points.map((point) => (
                              <li key={point}>{renderTimelinePoint(point)}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.classList.add('is-project-modal-open');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('is-project-modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="project-detail-modal" role="dialog" aria-modal="true" aria-label={`${project.title} 项目详情`}>
      <button
        className="project-detail-backdrop"
        type="button"
        onClick={onClose}
        aria-label="关闭项目详情背景"
      />
      <aside className="project-detail-panel">
        <header className="project-detail-header">
          <div>
            <span className="project-period">{project.period}</span>
            <h3>{project.title}</h3>
            <p>
              <strong>项目定位：</strong>
              {project.details.role}
            </p>
          </div>
          <button className="project-detail-close" type="button" onClick={onClose} aria-label="关闭项目详情">
            <X size={22} />
          </button>
        </header>

        <div className="project-detail-content">
          <section className="project-detail-section">
            <span className="project-detail-label">Project Background</span>
            <h4>项目背景</h4>
            <p>{project.details.background}</p>
          </section>

          <section className="project-detail-section">
            <span className="project-detail-label">My Work</span>
            <h4>我的工作内容</h4>
            <div className="project-work-list">
              {project.details.work.map((item, index) => (
                <article className="project-work-item" key={item.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h5>{item.title}</h5>
                    <p>{item.content}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="project-detail-section">
            <span className="project-detail-label">Impact</span>
            <h4>项目成果</h4>
            <p>{project.details.result}</p>
            <div className="project-detail-metrics">
              {project.metrics.map((metric) => (
                <div key={metric}>
                  <GitBranch size={16} />
                  <span>{metric}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}

function AdvantageCardContent({ item, index }) {
  const tags = item.tag.split(' / ');

  return (
    <div className="advantage-card-inner">
      <div className="advantage-card-topline">
        <span>{String(index + 1).padStart(2, '0')} / 04</span>
        <i aria-hidden="true" />
      </div>
      <h3>{item.title}</h3>
      <div className="advantage-tag-row">
        {tags.map((tag) => (
          <span key={`${item.title}-${tag}`}>{tag}</span>
        ))}
      </div>
      <p>{item.description}</p>
    </div>
  );
}

function App() {
  const year = useMemo(() => new Date().getFullYear(), []);
  const isStrengthsMobile = useNarrowScreen(760);
  const isContactTablet = useNarrowScreen(1180);
  const isContactMobile = useNarrowScreen(760);
  const prefersReducedMotion = useReducedMotion();
  const shellRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  usePortfolioAnimations(shellRef);

  const contactPixelProps = isContactMobile
    ? contactPixelMobileProps
    : isContactTablet
      ? contactPixelTabletProps
      : contactPixelDesktopProps;

  const closeProjectDetail = () => setSelectedProject(null);

  return (
    <div className="portfolio-shell" ref={shellRef}>
      <SplashCursor
        DENSITY_DISSIPATION={3.5}
        VELOCITY_DISSIPATION={2}
        PRESSURE={0.1}
        CURL={3}
        SPLAT_RADIUS={0.2}
        SPLAT_FORCE={6000}
        COLOR_UPDATE_SPEED={10}
        SHADING={true}
        RAINBOW_MODE={false}
        COLOR="#a855f7"
        TRANSPARENT={true}
      />
      <Header />

      <aside className="side-rail" aria-label="快捷联系方式">
        <a href="mailto:2641079232@qq.com" aria-label="发送邮件">
          <Mail size={18} />
        </a>
        <a href="tel:19893352020" aria-label="拨打电话">
          <Phone size={18} />
        </a>
        <span />
      </aside>

      <main>
        <section id="home" className="hero section-panel">
          <HeroVideo />
          <div className="hero-lightfield" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content page-width">
            <div className="hero-avatar">
              <img src="/assets/profile-operator.png" alt="靳慧 AI 产品运营视觉头像" />
            </div>
            <div className="hero-kicker">
              <span className="status-dot" />
              开放新机会 · 随时可沟通
            </div>
            <h1>
              靳慧
              <span>
                2年<strong>AI产品及活动运营</strong>经验
              </span>
            </h1>
            <p>
              AI产品运营·用户增长·AI内容运营
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                联系我
                <ArrowUpRight size={19} />
              </a>
              <a className="button button-ghost" href="#projects">
                查看项目
                <ChevronRight size={19} />
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="about section-panel">
          <div className="page-width about-layout">
            <div className="about-copy">
              <SectionHeading
                eyebrow="About"
                title="关于我"
                body="从用户问题出发，连接产品路径、内容触达、数据分析与运营复盘，把Ai能力转化为可落地的增长结果。"
              />
              <div id="experience" className="timeline-section">
                <div className="timeline-section-heading">
                  <span className="eyebrow">Experience</span>
                  <h2>工作经历</h2>
                </div>
                <ExperienceTimeline items={experienceData} />
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="projects section-panel">
          <div className="page-width">
            <SectionHeading
              eyebrow="Selected Projects"
              title="精选项目"
              body="围绕 AI 政务助手、服务接入、活动增长、内容矩阵和数据看板，把复杂协同变成可交付的产品结果。"
            />

            <div className="project-grid">
              {projects.map((project) => (
                <article
                  className="project-card"
                  key={project.title}
                  role="button"
                  tabIndex={0}
                  aria-label={`查看${project.title}项目详情`}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                >
                  <div className="project-image">
                    <img src={project.image} alt={`${project.title} 项目视觉`} />
                    <span className="project-detail-hover">查看项目详情</span>
                  </div>
                  <div className="project-body">
                    <span className="project-period">{project.period}</span>
                    <h3>{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <p>{project.summary}</p>
                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="project-metrics">
                      {project.metrics.map((metric) => (
                        <div key={metric}>
                          <GitBranch size={16} />
                          {metric}
                        </div>
                      ))}
                    </div>
                    <span className="project-detail-link">
                      查看详情
                      <ChevronRight size={18} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <ProjectDetailModal project={selectedProject} onClose={closeProjectDetail} />
        </section>

        <section id="strengths" className="strengths section-panel">
          <div className="page-width strengths-layout">
            <div className="strengths-copy">
              <span className="eyebrow">Capabilities</span>
              <h2>个人优势</h2>
              <p className="strengths-subtitle">
                适合 AI 产品运营、AI 内容运营、用户增长、政务数字化产品落地等岗位方向。
              </p>
              <p className="strengths-note">
                围绕 AI 产品落地、LLM 应用运营、用户增长和跨部门协作，形成从需求拆解到效果复盘的完整能力闭环。
              </p>
            </div>

            <div className="strength-swap-stage" aria-label="个人优势卡片堆叠切换">
              <CardSwap
                width={isStrengthsMobile ? 310 : 520}
                height={isStrengthsMobile ? 500 : 340}
                cardDistance={isStrengthsMobile ? 8 : 45}
                verticalDistance={isStrengthsMobile ? 16 : 50}
                delay={6000}
                pauseOnHover
                skewAmount={isStrengthsMobile ? 1 : 3}
                easing="linear"
              >
                {advantagesData.map((item, index) => (
                  <Card customClass="advantage-swap-card" key={item.title}>
                    <AdvantageCardContent item={item} index={index} />
                  </Card>
                ))}
              </CardSwap>
            </div>
          </div>
        </section>

        <Portfolio />

        <section id="contact" className="contact-section section-panel">
          {!prefersReducedMotion && (
            <div className="contact-pixel-background" aria-hidden="true">
              <Suspense fallback={null}>
                <PixelBlast {...contactPixelProps} />
              </Suspense>
            </div>
          )}
          <div className="contact-visual-grid" aria-hidden="true" />
          <div className="contact-orbit" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="page-width contact-layout contact-content">
            <div>
              <span className="eyebrow">Contact</span>
              <h2>一起把 AI 产品做成有用、好用、可增长的服务。</h2>
              <p>期待与您交流，欢迎通过以下方式联系我。</p>
              <div className="contact-hover-list" aria-label="联系方式">
                <a className="contact-hover-item" href="mailto:2641079232@qq.com" aria-label="邮箱">
                  <span className="contact-icon">
                    <Mail size={26} />
                  </span>
                  <span className="contact-popover text-popover email-popover" role="tooltip">
                    <small>邮箱</small>
                    <strong>2641079232@qq.com</strong>
                  </span>
                </a>
                <button className="contact-hover-item" type="button" aria-label="微信二维码">
                  <span className="contact-icon">
                    <img className="wechat-svg-icon" src="/assets/wechat.svg" alt="" />
                  </span>
                  <span className="contact-popover qr-popover" role="tooltip">
                    <img src="/assets/wechat-qr.jpg" alt="微信二维码" />
                    <small>微信二维码</small>
                  </span>
                </button>
                <a className="contact-hover-item" href="tel:19893352020" aria-label="电话">
                  <span className="contact-icon">
                    <Phone size={26} />
                  </span>
                  <span className="contact-popover text-popover" role="tooltip">
                    <small>电话</small>
                    <strong>19893352020</strong>
                  </span>
                </a>
              </div>
            </div>
          </div>
          <footer className="site-footer page-width">
            <span>© {year} 靳慧 Portfolio</span>
            <a href="#home">返回顶部</a>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
