import { useEffect, useMemo, useState } from 'react';
import { Code2, Image as ImageIcon, Maximize2, Play, Video, X } from 'lucide-react';
import { portfolioCategories, portfolioData } from './portfolioData';

const typeIconMap = {
  image: ImageIcon,
  gif: Code2,
  video: Video,
};

function PortfolioPreview({ item, onOpen }) {
  const Icon = typeIconMap[item.type] || ImageIcon;
  const isVideo = item.type === 'video';
  const actionLabel = isVideo ? '播放视频' : '放大预览';

  return (
    <button
      className="portfolio-preview"
      type="button"
      onClick={() => onOpen(item)}
      aria-label={`${item.title} ${actionLabel}`}
    >
      {isVideo ? (
        <video src={item.file} muted playsInline preload="metadata" />
      ) : (
        <img src={item.file} alt={`${item.title} 预览`} loading="lazy" />
      )}
      <span className="portfolio-media-badge">
        <Icon size={16} />
        {item.typeLabel}
      </span>
      <span className="portfolio-open">
        {isVideo ? <Play size={18} /> : <Maximize2 size={18} />}
        {actionLabel}
      </span>
    </button>
  );
}

function PortfolioLightbox({ work, onClose }) {
  useEffect(() => {
    if (!work) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.classList.add('is-lightbox-open');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('is-lightbox-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [work, onClose]);

  if (!work) return null;

  const isVideo = work.type === 'video';

  return (
    <div className="portfolio-lightbox" role="dialog" aria-modal="true" aria-label={`${work.title} 预览`}>
      <button
        className="portfolio-lightbox-backdrop"
        type="button"
        onClick={onClose}
        aria-label="关闭预览背景"
      />
      <div className="portfolio-lightbox-panel">
        <button
          className="portfolio-lightbox-close"
          type="button"
          onClick={onClose}
          aria-label="关闭预览窗口"
        >
          <X size={22} />
        </button>
        <div className="portfolio-lightbox-media">
          {isVideo ? (
            <video src={work.file} controls autoPlay playsInline />
          ) : (
            <img src={work.file} alt={`${work.title} 大图预览`} />
          )}
        </div>
        <div className="portfolio-lightbox-info">
          <div>
            <span>{work.category}</span>
            <h3>{work.title}</h3>
          </div>
          <div className="portfolio-tags">
            <span className="portfolio-type">{work.typeLabel}</span>
            {work.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Portfolio() {
  const [activeWork, setActiveWork] = useState(null);
  const groupedWorks = useMemo(() => {
    return portfolioCategories.map((category) => ({
      ...category,
      works: portfolioData.filter((item) => item.category === category.name),
    }));
  }, []);

  return (
    <section id="portfolio" className="portfolio-section section-panel">
      <div className="page-width">
        <div className="portfolio-intro">
          <div>
            <span className="eyebrow">Portfolio</span>
            <h2>作品集</h2>
            <p>
              结合 Figma、AI 设计工具、视频生成工具与 Codex 完成的多类型项目实践。
            </p>
          </div>
          <div className="portfolio-practice">
            <span>需求拆解</span>
            <span>Figma 原型</span>
            <span>AI 创意设计</span>
            <span>vibe coding</span>
          </div>
        </div>

        <div className="portfolio-groups">
          {groupedWorks.map((group) => (
            <section className="portfolio-group" key={group.name} aria-labelledby={`${group.label}-title`}>
              <div className="portfolio-group-heading">
                <div>
                  <span>{group.label}</span>
                  <h3 id={`${group.label}-title`}>{group.name}</h3>
                </div>
                <p>{group.summary}</p>
              </div>

              <div className="portfolio-grid">
                {group.works.map((item) => (
                  <article className="portfolio-card" key={`${item.category}-${item.title}`}>
                    <PortfolioPreview item={item} onOpen={setActiveWork} />
                    <div className="portfolio-card-body">
                      <div className="portfolio-card-title">
                        <h4>{item.title}</h4>
                        <span>{item.typeLabel}</span>
                      </div>
                      <div className="portfolio-tags">
                        {item.tools.map((tool) => (
                          <span key={tool}>{tool}</span>
                        ))}
                      </div>
                      <p>{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <PortfolioLightbox work={activeWork} onClose={() => setActiveWork(null)} />
    </section>
  );
}

export default Portfolio;
