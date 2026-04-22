import { useEffect, useRef } from 'react';

export default function Cursor() {
  const cursorRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const trail = trailRef.current;
    let mx = 0, my = 0, tx = 0, ty = 0;
    let animId;

    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (cursor) {
        cursor.style.left = mx + 'px';
        cursor.style.top = my + 'px';
      }
    };

    function animateTrail() {
      tx += (mx - tx) * 0.12;
      ty += (my - ty) * 0.12;
      if (trail) {
        trail.style.left = tx + 'px';
        trail.style.top = ty + 'px';
      }
      animId = requestAnimationFrame(animateTrail);
    }

    document.addEventListener('mousemove', handleMouseMove);
    animateTrail();

    // Hover effects for interactive elements
    const interactiveSelector = 'a, button, .skill-tag, .project-card, .cert-card';
    const handleEnter = () => {
      if (cursor) cursor.style.transform = 'translate(-50%,-50%) scale(2)';
      if (trail) { trail.style.width = '60px'; trail.style.height = '60px'; }
    };
    const handleLeave = () => {
      if (cursor) cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      if (trail) { trail.style.width = '36px'; trail.style.height = '36px'; }
    };

    const attachEvents = () => {
      document.querySelectorAll(interactiveSelector).forEach(el => {
        el.addEventListener('mouseenter', handleEnter);
        el.addEventListener('mouseleave', handleLeave);
      });
    };

    // Attach with slight delay to ensure DOM is ready
    const timeout = setTimeout(attachEvents, 500);

    // Re-attach on DOM changes
    const observer = new MutationObserver(attachEvents);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
      clearTimeout(timeout);
      observer.disconnect();
      document.querySelectorAll(interactiveSelector).forEach(el => {
        el.removeEventListener('mouseenter', handleEnter);
        el.removeEventListener('mouseleave', handleLeave);
      });
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={cursorRef} id="cursor"></div>
      <div className="cursor-trail" ref={trailRef} id="cursorTrail"></div>
    </>
  );
}
