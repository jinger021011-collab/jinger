import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const uniqueElements = (items) => [...new Set(Array.from(items).filter(Boolean))];

function animateHeadingGroup(group) {
  const title = group.querySelector('h2, h3');
  if (!title) return;

  const eyebrow = group.querySelector('.eyebrow, .portfolio-group-heading span');
  const body = uniqueElements(
    group.querySelectorAll('p, .strengths-subtitle, .strengths-note')
  );
  const chips = group.querySelectorAll('.portfolio-practice span');

  gsap.set(title, {
    clipPath: 'inset(0 0 100% 0)',
    filter: 'blur(10px)',
    scaleY: 0.72,
    y: 120,
    transformOrigin: '50% 100%',
    willChange: 'transform, clip-path, filter',
  });

  gsap.set([eyebrow, ...body, ...chips], {
    opacity: 0,
    y: 32,
    filter: 'blur(8px)',
    willChange: 'transform, opacity, filter',
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: group,
      start: 'top 78%',
      once: true,
    },
    defaults: {
      ease: 'power4.out',
    },
  });

  tl.to(eyebrow, {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    duration: 0.95,
    clearProps: 'opacity,transform,filter,willChange',
  })
    .to(
      title,
      {
        clipPath: 'inset(0 0 0% 0)',
        filter: 'blur(0px)',
        scaleY: 1,
        y: 0,
        duration: 1.35,
        clearProps: 'transform,clipPath,filter,willChange',
      },
      '-=0.55'
    )
    .to(
      body,
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.05,
        stagger: 0.08,
        clearProps: 'opacity,transform,filter,willChange',
      },
      '-=0.62'
    )
    .to(
      chips,
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.86,
        stagger: 0.08,
        clearProps: 'opacity,transform,filter,willChange',
      },
      '-=0.74'
    );
}

function animateStagger(container, itemSelector) {
  const items = container.querySelectorAll(itemSelector);
  if (!items.length) return;

  gsap.from(items, {
    opacity: 0,
    y: 96,
    scale: 0.94,
    rotateX: 8,
    filter: 'blur(12px)',
    transformOrigin: '50% 100%',
    duration: 1.18,
    ease: 'power3.out',
    stagger: 0.16,
    clearProps: 'opacity,transform,filter',
    scrollTrigger: {
      trigger: container,
      start: 'top 82%',
      once: true,
    },
  });
}

function animateCardReveal(container, itemSelector) {
  const items = container.querySelectorAll(itemSelector);
  if (!items.length) return;

  gsap.from(items, {
    clipPath: 'inset(0 100% 0 0)',
    opacity: 0.92,
    filter: 'blur(10px)',
    duration: 1.24,
    ease: 'power4.inOut',
    stagger: 0.18,
    clearProps: 'clipPath,opacity,filter',
    scrollTrigger: {
      trigger: container,
      start: 'top 82%',
      once: true,
    },
  });
}

function animateMedia(media) {
  gsap.set(media, {
    '--motion-reveal': 1,
    '--motion-media-scale': 1.12,
  });

  gsap.to(media, {
    '--motion-reveal': 0,
    '--motion-media-scale': 1,
    duration: 1.35,
    ease: 'power4.inOut',
    scrollTrigger: {
      trigger: media,
      start: 'top 84%',
      once: true,
    },
    onComplete: () => {
      gsap.set(media, { clearProps: '--motion-reveal,--motion-media-scale' });
    },
  });

  gsap.fromTo(
    media,
    { '--motion-parallax-y': '-14px' },
    {
      '--motion-parallax-y': '18px',
      ease: 'none',
      scrollTrigger: {
        trigger: media,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8,
      },
    }
  );
}

export default function usePortfolioAnimations(scopeRef) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || reduceMotion()) return undefined;

    const ctx = gsap.context(() => {
      const select = gsap.utils.selector(scope);

      const opening = gsap.timeline({
        defaults: {
          ease: 'power4.out',
        },
      });

      gsap.set(select('.site-header'), {
        yPercent: -120,
        opacity: 0,
        willChange: 'transform, opacity',
      });
      gsap.set(select('.hero-avatar'), {
        clipPath: 'circle(18% at 50% 50%)',
        scale: 0.72,
        rotate: -8,
        filter: 'blur(10px)',
        willChange: 'transform, clip-path, filter',
      });
      gsap.set(select('.hero-kicker'), {
        clipPath: 'inset(0 100% 0 0)',
        x: -48,
        opacity: 0,
        willChange: 'transform, clip-path, opacity',
      });
      gsap.set(select('.hero h1'), {
        clipPath: 'inset(0 0 100% 0)',
        y: 150,
        scaleY: 0.58,
        filter: 'blur(12px)',
        transformOrigin: '50% 100%',
        willChange: 'transform, clip-path, filter',
      });
      gsap.set(select('.hero h1 span'), {
        clipPath: 'inset(100% 0 0 0)',
        y: 58,
        scaleX: 0.88,
        filter: 'blur(8px)',
        transformOrigin: '50% 50%',
        willChange: 'transform, clip-path, filter',
      });
      gsap.set(select('.hero p'), {
        y: 38,
        opacity: 0,
        filter: 'blur(8px)',
        willChange: 'transform, opacity, filter',
      });
      gsap.set(select('.hero-actions a'), {
        clipPath: 'inset(0 0 100% 0)',
        y: 40,
        opacity: 0,
        willChange: 'transform, clip-path, opacity',
      });

      opening
        .to(select('.site-header'), {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          clearProps: 'transform,opacity,willChange',
        })
        .to(
          select('.hero-avatar'),
          {
            clipPath: 'circle(75% at 50% 50%)',
            scale: 1,
            rotate: 0,
            filter: 'blur(0px)',
            duration: 1.35,
            clearProps: 'transform,clipPath,filter,willChange',
          },
          '-=0.55'
        )
        .to(
          select('.hero-kicker'),
          {
            clipPath: 'inset(0 0% 0 0)',
            x: 0,
            opacity: 1,
            duration: 1.15,
            clearProps: 'transform,clipPath,opacity,willChange',
          },
          '-=0.72'
        )
        .to(
          select('.hero h1'),
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            scaleY: 1,
            filter: 'blur(0px)',
            duration: 1.55,
            clearProps: 'transform,clipPath,filter,willChange',
          },
          '-=0.56'
        )
        .to(
          select('.hero h1 span'),
          {
            clipPath: 'inset(0% 0 0 0)',
            y: 0,
            scaleX: 1,
            filter: 'blur(0px)',
            duration: 1.18,
            clearProps: 'transform,clipPath,filter,willChange',
          },
          '-=0.86'
        )
        .to(
          select('.hero p'),
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.05,
            clearProps: 'transform,opacity,filter,willChange',
          },
          '-=0.62'
        )
        .to(
          select('.hero-actions a'),
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.14,
            clearProps: 'transform,clipPath,opacity,willChange',
          },
          '-=0.62'
        );

      gsap.to(select('.hero-grid'), {
        yPercent: 8,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: select('.hero')[0],
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      select(
        '.section-heading, .timeline-section-heading, .strengths-copy, .portfolio-intro, .portfolio-group-heading, .contact-layout > div'
      ).forEach(animateHeadingGroup);

      select('.timeline-list').forEach((container) => animateStagger(container, '.timeline-item'));
      select('.project-grid').forEach((container) => animateCardReveal(container, '.project-card'));
      select('.portfolio-grid').forEach((container) => animateCardReveal(container, '.portfolio-card'));
      select('.contact-hover-list').forEach((container) =>
        animateStagger(container, '.contact-hover-item')
      );

      gsap.from(select('.strength-swap-stage'), {
        opacity: 0,
        x: 120,
        scale: 0.92,
        rotateY: -9,
        filter: 'blur(14px)',
        duration: 1.28,
        ease: 'power3.out',
        clearProps: 'opacity,transform,filter',
        scrollTrigger: {
          trigger: select('.strengths')[0],
          start: 'top 72%',
          once: true,
        },
      });

      select('.project-image, .portfolio-preview').forEach(animateMedia);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, scope);

    return () => ctx.revert();
  }, [scopeRef]);
}
