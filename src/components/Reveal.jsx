import { motion, useReducedMotion } from 'framer-motion';
import { EASE, DURATION, STAGGER, OFFSET_Y, HIGHLIGHT_DURATION, HIGHLIGHT_DELAY } from './motionTokens';

const viewport = { once: true, amount: 0.12, margin: '0px 0px -4% 0px' };

export function Stagger({ as = 'div', className, children }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) {
    return <Tag className={className}>{children}</Tag>;
  }
  return (
    <Tag
      className={className}
      variants={{ hidden: {}, show: { transition: { staggerChildren: STAGGER } } }}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      {children}
    </Tag>
  );
}

export function Item({ as = 'div', className, children, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) {
    return <Tag className={className} {...rest}>{children}</Tag>;
  }
  return (
    <Tag
      className={className}
      variants={{
        hidden: { opacity: 0, y: OFFSET_Y },
        show: { opacity: 1, y: 0, transition: { duration: DURATION, ease: EASE } },
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Reveal({ as = 'div', className, delay = 0, children }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) {
    return <Tag className={className}>{children}</Tag>;
  }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: OFFSET_Y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: DURATION, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

// Entrada intencional para destaques tipográficos (ex.: "14 e 15 anos.", "pública").
// Usa animate direto (sem clipPath) para garantir que nunca fique invisível em load ou scroll rápido.
export function Highlight({ className, delay = HIGHLIGHT_DELAY, children }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <span className={className}>{children}</span>;
  }
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: HIGHLIGHT_DURATION, ease: EASE, delay }}
    >
      {children}
    </motion.span>
  );
}
