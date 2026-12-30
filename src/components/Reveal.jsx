import { motion } from 'framer-motion';

import { EASE, DURATION, STAGGER } from './motionTokens';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION, ease: EASE } },
};

// Entra uma única vez (nunca re-esconde conteúdo), só transform/opacity (sem layout shift).
// prefers-reduced-motion é tratado por <MotionConfig reducedMotion="user"> no App.
const viewport = { once: true, amount: 0.15, margin: '0px 0px -6% 0px' };

export function Stagger({ as = 'div', className, children }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={container} initial="hidden" whileInView="show" viewport={viewport}>
      {children}
    </Tag>
  );
}

export function Item({ as = 'div', className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={item} {...rest}>
      {children}
    </Tag>
  );
}

export function Reveal({ as = 'div', className, delay = 0, children }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: DURATION, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}
