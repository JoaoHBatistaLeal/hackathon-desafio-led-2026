import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion, animate } from 'framer-motion';

// Conta de 0 até o valor real, uma única vez ao entrar na viewport. Texto final nunca muda (sem layout shift: largura reservada com tabular-nums).
export default function CountUp({ to, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.1, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return <span ref={ref} className="tabular-nums" aria-label={`${prefix}${to}${suffix}`}>{prefix}{inView || reduce ? n : to}{suffix}</span>;
}