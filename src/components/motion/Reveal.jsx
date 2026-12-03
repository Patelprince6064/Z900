import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_EASE = [0.16, 1, 0.3, 1];

const DIRECTIONS = {
  up: { x: 0, y: 26 },
  down: { x: 0, y: -26 },
  left: { x: 30, y: 0 },
  right: { x: -30, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Scroll-in reveal wrapper. Fades and slides any element into place the
 * first time it enters the viewport. Respects prefers-reduced-motion by
 * rendering static content.
 */
const Reveal = ({
  as: Tag = 'div',
  children,
  className,
  style,
  direction = 'up',
  delay = 0,
  duration = 0.85,
  once = true,
  amount = 0.25,
  ...rest
}) => {
  const reduced = useReducedMotion();
  const offset = DIRECTIONS[direction] || DIRECTIONS.up;

  if (reduced) {
    const Plain = Tag;
    return (
      <Plain className={className} style={style} {...rest}>
        {children}
      </Plain>
    );
  }

  const MotionTag = motion[Tag] || motion.div;

  return (
    <MotionTag
      className={className}
      style={style}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: DEFAULT_EASE }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};

export default Reveal;
