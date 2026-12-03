import React, { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const followerX = useRef(0);
  const followerY = useRef(0);
  const positioned = useRef(false);
  const rafRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Only run on fine-pointer devices — touch devices keep the native cursor
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return undefined;

    setEnabled(true);

    const cursor = cursorRef.current;
    const follower = followerRef.current;

    const onMouseMove = (e) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
      // Snap the follower to the pointer on first move so it never eases in from a corner
      if (!positioned.current) {
        positioned.current = true;
        followerX.current = e.clientX;
        followerY.current = e.clientY;
        follower.style.left = `${e.clientX}px`;
        follower.style.top = `${e.clientY}px`;
      }
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    // Follower reacts to interactive elements + press state
    const setFollowerScale = (scale) => {
      follower.style.transform = `translate(-50%, -50%) scale(${scale})`;
    };

    const onMouseOver = (e) => {
      const interactive = e.target instanceof Element
        && e.target.closest('a, button, [role="button"], input, textarea, select');
      setFollowerScale(interactive ? 1.15 : 1);
    };

    const onMouseDown = () => setFollowerScale(0.9);
    const onMouseUp = () => setFollowerScale(1);

    const animate = () => {
      followerX.current += (mouseX.current - followerX.current) * 0.1;
      followerY.current += (mouseY.current - followerY.current) * 0.1;
      follower.style.left = `${followerX.current}px`;
      follower.style.top = `${followerY.current}px`;
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        id="custom-cursor"
        aria-hidden="true"
        style={enabled ? undefined : { display: 'none' }}
      />
      <div
        ref={followerRef}
        id="custom-cursor-follower"
        aria-hidden="true"
        style={enabled ? undefined : { display: 'none' }}
      />
    </>
  );
};

export default CustomCursor;
