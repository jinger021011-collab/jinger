import React, {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import gsap from 'gsap';
import './CardSwap.css';

export const Card = forwardRef(({ customClass, className = '', ...rest }, ref) => (
  <div
    ref={ref}
    {...rest}
    className={`card-swap-card ${customClass ?? ''} ${className}`.trim()}
  />
));

Card.displayName = 'Card';

const makeSlot = (i, distX, distY, total) => ({
  x: i * distX,
  y: -i * distY,
  z: -i * distX * 1.5,
  zIndex: total - i,
});

const placeNow = (el, slot, skew) => {
  if (!el) return;

  gsap.set(el, {
    x: slot.x,
    y: slot.y,
    z: slot.z,
    xPercent: -50,
    yPercent: -50,
    skewY: skew,
    transformOrigin: 'center center',
    zIndex: slot.zIndex,
    force3D: true,
  });
};

const CardSwap = ({
  width = 500,
  height = 400,
  cardDistance = 60,
  verticalDistance = 70,
  delay = 5000,
  autoPlay = true,
  pauseOnHover = false,
  onCardClick,
  skewAmount = 6,
  easing = 'elastic',
  children,
}) => {
  const config = useMemo(
    () =>
      easing === 'elastic'
        ? {
            ease: 'elastic.out(0.6,0.9)',
            durDrop: 2,
            durMove: 2,
            durReturn: 2,
            promoteOverlap: 0.9,
            returnDelay: 0.05,
          }
        : {
            ease: 'power1.inOut',
            durDrop: 0.8,
            durMove: 0.8,
            durReturn: 0.8,
            promoteOverlap: 0.45,
            returnDelay: 0.2,
          },
    [easing]
  );

  const childArr = useMemo(() => Children.toArray(children), [children]);
  const refs = useMemo(() => childArr.map(() => React.createRef()), [childArr.length]);
  const order = useRef(Array.from({ length: childArr.length }, (_, i) => i));
  const tlRef = useRef(null);
  const intervalRef = useRef();
  const container = useRef(null);
  const isAnimating = useRef(false);
  const isHovered = useRef(false);
  const runSwapRef = useRef(() => {});
  const resetTimerRef = useRef(() => {});

  const runSwap = useCallback(
    ({ resetTimer = false } = {}) => {
      if (isAnimating.current || order.current.length < 2) return;

      const [front, ...rest] = order.current;
      const elFront = refs[front].current;
      if (!elFront) return;

      if (resetTimer) {
        clearInterval(intervalRef.current);
      }

      isAnimating.current = true;
      tlRef.current?.kill();

      const tl = gsap.timeline({
        onComplete: () => {
          order.current = [...rest, front];
          isAnimating.current = false;

          if (resetTimer && autoPlay && !isHovered.current) {
            resetTimerRef.current();
          }
        },
      });

      tlRef.current = tl;

      tl.to(elFront, {
        y: '+=500',
        duration: config.durDrop,
        ease: config.ease,
      });

      tl.addLabel('promote', `-=${config.durDrop * config.promoteOverlap}`);
      rest.forEach((idx, i) => {
        const el = refs[idx].current;
        if (!el) return;

        const slot = makeSlot(i, cardDistance, verticalDistance, refs.length);
        tl.set(el, { zIndex: slot.zIndex }, 'promote');
        tl.to(
          el,
          {
            x: slot.x,
            y: slot.y,
            z: slot.z,
            duration: config.durMove,
            ease: config.ease,
          },
          `promote+=${i * 0.15}`
        );
      });

      const backSlot = makeSlot(refs.length - 1, cardDistance, verticalDistance, refs.length);
      tl.addLabel('return', `promote+=${config.durMove * config.returnDelay}`);
      tl.call(() => gsap.set(elFront, { zIndex: backSlot.zIndex }), undefined, 'return');
      tl.to(
        elFront,
        {
          x: backSlot.x,
          y: backSlot.y,
          z: backSlot.z,
          duration: config.durReturn,
          ease: config.ease,
        },
        'return'
      );
    },
    [cardDistance, verticalDistance, refs, config]
  );

  useEffect(() => {
    const total = refs.length;

    refs.forEach((ref, i) =>
      placeNow(ref.current, makeSlot(i, cardDistance, verticalDistance, total), skewAmount)
    );

    runSwapRef.current = runSwap;
    resetTimerRef.current = () => {
      clearInterval(intervalRef.current);
      intervalRef.current = window.setInterval(() => runSwapRef.current(), delay);
    };

    if (autoPlay) {
      runSwapRef.current();
      resetTimerRef.current();
    }

    if (pauseOnHover) {
      const node = container.current;
      if (!node) {
        return () => {
          clearInterval(intervalRef.current);
          tlRef.current?.kill();
          isAnimating.current = false;
          isHovered.current = false;
        };
      }

      const pause = () => {
        isHovered.current = true;
        tlRef.current?.pause();
        clearInterval(intervalRef.current);
      };
      const resume = () => {
        isHovered.current = false;
        tlRef.current?.play();
        if (autoPlay) {
          resetTimerRef.current();
        }
      };

      node.addEventListener('mouseenter', pause);
      node.addEventListener('mouseleave', resume);

      return () => {
        node.removeEventListener('mouseenter', pause);
        node.removeEventListener('mouseleave', resume);
        clearInterval(intervalRef.current);
        tlRef.current?.kill();
        isAnimating.current = false;
        isHovered.current = false;
      };
    }

    return () => {
      clearInterval(intervalRef.current);
      tlRef.current?.kill();
      isAnimating.current = false;
    };
  }, [autoPlay, cardDistance, verticalDistance, delay, pauseOnHover, skewAmount, easing, refs, runSwap]);

  const rendered = childArr.map((child, i) =>
    isValidElement(child)
      ? cloneElement(child, {
          key: i,
          ref: refs[i],
          style: { width, height, ...(child.props.style ?? {}) },
          onClick: (event) => {
            child.props.onClick?.(event);
            onCardClick?.(i);
            runSwapRef.current({ resetTimer: true });
          },
        })
      : child
  );

  return (
    <div ref={container} className="card-swap-container" style={{ width, height }}>
      {rendered}
    </div>
  );
};

export default CardSwap;
