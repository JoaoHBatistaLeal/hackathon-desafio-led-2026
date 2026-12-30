import { motion, useReducedMotion } from 'framer-motion';
import { EASE, DURATION, STAGGER } from './motionTokens';

const viewport = { once: true, amount: 0.15, margin: '0px 0px -6% 0px' };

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
        hidden: { opacity: 0, y: 16 },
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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: DURATION, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}
