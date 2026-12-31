'use client';

// One scroll-reveal for the whole site: same distance, timing and easing
// everywhere. Respects "reduce motion".
import { motion, useReducedMotion } from 'framer-motion';

export const REVEAL_EASE = [0.22, 1, 0.36, 1];
export const REVEAL_DURATION = 0.6;
const DISTANCE = 24;
const VIEWPORT = { once: true, amount: 0.15, margin: '0px 0px -8% 0px' };

const tags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  li: motion.li,
  ul: motion.ul,
};

/** Fades and lifts its content in when it scrolls into view. */
export function Reveal({ as = 'div', delay = 0, y = DISTANCE, className, children, ...rest }) {
  const reduce = useReducedMotion();
  const M = tags[as] || motion.div;
  if (reduce) return <M className={className} {...rest}>{children}</M>;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: REVEAL_DURATION, ease: REVEAL_EASE, delay }}
      {...rest}>
      {children}
    </M>
  );
}

/** Grid/list wrapper: its <RevealItem> children appear one after another. */
export function RevealStagger({ as = 'div', stagger = 0.08, className, children, ...rest }) {
  const reduce = useReducedMotion();
  const M = tags[as] || motion.div;
  if (reduce) return <M className={className} {...rest}>{children}</M>;
  return (
    <M
      className={className}
      initial='hidden'
      whileInView='show'
      viewport={VIEWPORT}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      {...rest}>
      {children}
    </M>
  );
}

export function RevealItem({ as = 'div', className, children, ...rest }) {
  const M = tags[as] || motion.div;
  return (
    <M
      className={className}
      variants={{
        hidden: { opacity: 0, y: DISTANCE },
        show: { opacity: 1, y: 0, transition: { duration: REVEAL_DURATION, ease: REVEAL_EASE } },
      }}
      {...rest}>
      {children}
    </M>
  );
}

export default Reveal;
