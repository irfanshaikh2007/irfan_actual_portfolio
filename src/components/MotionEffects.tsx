import { useEffect, useRef } from 'react';

const REVEAL_SELECTOR = [
  '.interior-heading',
  '.project-card',
  '.projects-cta-banner',
  '.skill-focus-row',
  '.skill-chip',
  '.about-statement',
  '.about-summary',
  '.about-focus-row',
  '.certificate-card',
  '.contact-details-card',
  '.contact-form-card',
].join(', ');

const TILT_CARD_SELECTOR = '.project-card, .certificate-card, .contact-details-card, .contact-form-card, .projects-cta-banner';

export default function MotionEffects() {
  const progressRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    // 1. Scroll progress bar (GPU scaleX)
    let scrollRaf = 0;
    const updateScrollProgress = () => {
      scrollRaf = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(updateScrollProgress);
      }
    };

    updateScrollProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // 2. Scroll-triggered kinetic reveals with MutationObserver for tab switches
    const observedNodes = new WeakSet<Element>();
    const revealTargets = Array.from(document.querySelectorAll(REVEAL_SELECTOR));

    const assignStagger = (el: Element) => {
      const parent = el.parentElement;
      if (!parent) return;
      const siblings = Array.from(parent.children).filter((child) => child.matches(REVEAL_SELECTOR));
      const idx = siblings.indexOf(el);
      if (idx >= 0) {
        (el as HTMLElement).style.setProperty('--stagger', String(Math.min(idx, 5)));
      }
    };

    let observer: IntersectionObserver | null = null;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach((el) => el.classList.add('is-in-view'));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in-view');
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
      );

      const registerElement = (el: Element) => {
        if (observedNodes.has(el)) return;
        observedNodes.add(el);
        el.setAttribute('data-reveal', '');
        assignStagger(el);
        observer?.observe(el);
      };

      revealTargets.forEach(registerElement);

      const mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          mutation.addedNodes.forEach((node) => {
            if (!(node instanceof Element)) return;
            if (node.matches(REVEAL_SELECTOR)) {
              registerElement(node);
            }
            node.querySelectorAll(REVEAL_SELECTOR).forEach(registerElement);
          });
        });
      });

      mutationObserver.observe(document.body, { childList: true, subtree: true });

      // Store cleanup
      (window as unknown as { __motionMutationCleanup?: () => void }).__motionMutationCleanup = () => {
        mutationObserver.disconnect();
      };
    }

    // 3. Interactive 3D tilt, spotlight, magnetic CTA & ambient cursor aura
    let activeCard: HTMLElement | null = null;
    let activeMag: HTMLElement | null = null;
    let pointerRaf = 0;
    let lastClientX = -999;
    let lastClientY = -999;

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || isTouchDevice) return;
      lastClientX = e.clientX;
      lastClientY = e.clientY;

      if (!pointerRaf) {
        pointerRaf = requestAnimationFrame(() => {
          pointerRaf = 0;

          // Ambient cursor aura
          if (auraRef.current) {
            auraRef.current.style.transform = `translate3d(${lastClientX}px, ${lastClientY}px, 0)`;
            auraRef.current.style.opacity = '1';
          }

          // Hero subtle parallax
          const heroLower = document.querySelector('.hero-lower') as HTMLElement | null;
          if (heroLower && window.scrollY < window.innerHeight) {
            const nx = (lastClientX / window.innerWidth - 0.5) * 2;
            const ny = (lastClientY / window.innerHeight - 0.5) * 2;
            heroLower.style.setProperty('--hero-px', `${(nx * -10).toFixed(2)}px`);
            heroLower.style.setProperty('--hero-py', `${(ny * -6).toFixed(2)}px`);
          }
        });
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // 3D Tilt + Spotlight on cards
      const card = target.closest(TILT_CARD_SELECTOR) as HTMLElement | null;
      if (activeCard && activeCard !== card) {
        activeCard.style.removeProperty('--tilt-x');
        activeCard.style.removeProperty('--tilt-y');
        activeCard.classList.remove('is-tilting');
      }
      if (card) {
        activeCard = card;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -6;
        const ry = ((x / rect.width) - 0.5) * 6;
        card.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
        card.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
        card.style.setProperty('--tilt-x', `${rx.toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${ry.toFixed(2)}deg`);
        card.classList.add('is-tilting');
      } else {
        activeCard = null;
      }

      // Magnetic pull on .project-cta
      const mag = target.closest('.project-cta') as HTMLElement | null;
      if (activeMag && activeMag !== mag) {
        activeMag.style.removeProperty('--mag-x');
        activeMag.style.removeProperty('--mag-y');
      }
      if (mag) {
        activeMag = mag;
        const rect = mag.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
        mag.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
        mag.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
      } else {
        activeMag = null;
      }
    };

    const handlePointerLeave = () => {
      if (auraRef.current) auraRef.current.style.opacity = '0';
      if (activeCard) {
        activeCard.style.removeProperty('--tilt-x');
        activeCard.style.removeProperty('--tilt-y');
        activeCard.classList.remove('is-tilting');
        activeCard = null;
      }
      if (activeMag) {
        activeMag.style.removeProperty('--mag-x');
        activeMag.style.removeProperty('--mag-y');
        activeMag = null;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      if (pointerRaf) cancelAnimationFrame(pointerRaf);
      observer?.disconnect();
      const cleanup = (window as unknown as { __motionMutationCleanup?: () => void }).__motionMutationCleanup;
      cleanup?.();
    };
  }, []);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressRef} />
      </div>
      <div className="cursor-aura" ref={auraRef} aria-hidden="true" />
    </>
  );
}
