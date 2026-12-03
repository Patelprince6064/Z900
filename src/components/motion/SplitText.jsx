import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_EASE = [0.16, 1, 0.3, 1];

// Clip region for each masked unit. Padding + negative margin keeps glyph
// ascenders/descenders inside the mask without changing layout height.
const maskStyle = {
  display: 'inline-block',
  overflow: 'hidden',
  paddingTop: '0.14em',
  paddingBottom: '0.14em',
  marginTop: '-0.14em',
  marginBottom: '-0.14em',
};

const Masked = ({ variants, children }) => (
  <span style={maskStyle}>
    <motion.span
      style={{ display: 'inline-block', willChange: 'transform' }}
      variants={variants}
    >
      {children}
    </motion.span>
  </span>
);

const splitIntoUnits = (text, mode, variants) =>
  text.split(/(\s+)/).map((token, i) => {
    if (!token) return null;
    // Preserve whitespace as plain text nodes so spacing (and screen
    // readers) see the original string.
    if (/^\s+$/.test(token)) return token;
    if (mode === 'chars') {
      return Array.from(token).map((char, j) => (
        <Masked key={`${i}-${j}`} variants={variants}>
          {char}
        </Masked>
      ));
    }
    return (
      <Masked key={i} variants={variants}>
        {token}
      </Masked>
    );
  });

const processNode = (node, mode, variants) =>
  React.Children.map(node, (child) => {
    if (typeof child === 'string') return splitIntoUnits(child, mode, variants);
    if (React.isValidElement(child)) {
      // Fragments are transparent — recurse so their text splits too.
      if (child.type === React.Fragment) {
        return processNode(child.props.children, mode, variants);
      }
      // Styled segments (e.g. the gradient span) animate as one masked
      // unit so background-clip: text keeps working untouched.
      return <Masked variants={variants}>{child}</Masked>;
    }
    return child;
  });

/**
 * Masked split-text reveal. Splits children into words (or characters),
 * each sliding up from behind its own clip mask when scrolled into view.
 *
 * Styled child elements (spans with classes) are kept whole and animate
 * as a single unit, so gradient/colored text segments render exactly as
 * they do without the animation.
 */
const SplitText = ({
  as: Tag = 'div',
  children,
  className,
  style,
  mode = 'words',
  delay = 0,
  stagger = 0.055,
  duration = 0.7,
  ease = DEFAULT_EASE,
  once = true,
  amount = 0.3,
  ...rest
}) => {
  const reduced = useReducedMotion();

  if (reduced) {
    const Plain = Tag;
    return (
      <Plain className={className} style={style} {...rest}>
        {children}
      </Plain>
    );
  }

  const childVariants = {
    hidden: { y: '140%' },
    visible: { y: 0, transition: { duration, ease } },
  };

  const MotionTag = motion[Tag] || motion.div;

  return (
    <MotionTag
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: { transition: { delayChildren: delay, staggerChildren: stagger } },
      }}
      {...rest}
    >
      {processNode(children, mode, childVariants)}
    </MotionTag>
  );
};

export default SplitText;
