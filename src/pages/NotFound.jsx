import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE, DURATION } from '../components/motionTokens';

function TapeRoll() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      className="w-[0.78em] h-[0.78em] shrink-0 overflow-visible -mx-[0.04em] translate-y-[0.03em]"
    >
      <defs>
        <radialGradient id="tapeRollBody" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#E9DEC8" />
          <stop offset="55%" stopColor="#D6C7AE" />
          <stop offset="100%" stopColor="#B8A484" />
        </radialGradient>
        <filter id="tapeRollShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="3" dy="7" stdDeviation="6" floodColor="#0A1128" floodOpacity="0.20" />
        </filter>
      </defs>

      {/* Ponta da fita descolando */}
      <path
        d="M 102 18 L 166 4 L 161 14 L 169 22 L 163 31 L 170 39 L 106 52 Z"
        fill="#D6C7AE"
        fillOpacity="0.72"
        stroke="#0A1128"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M 118 22 L 154 14 M 120 34 L 156 26"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Rolo de fita adesiva (lê como "0") */}
      <g filter="url(#tapeRollShadow)">
        <circle cx="84" cy="94" r="68" fill="url(#tapeRollBody)" stroke="#0A1128" strokeWidth="5" />
        <circle cx="84" cy="94" r="56" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2.5" />
        <circle cx="84" cy="94" r="46" fill="none" stroke="#0A1128" strokeOpacity="0.12" strokeWidth="2" />
        <circle cx="84" cy="94" r="34" fill="#F5F1E8" stroke="#0A1128" strokeWidth="5" />
        <circle cx="84" cy="94" r="34" fill="none" stroke="#BFA988" strokeWidth="8" opacity="0.5" />
        <circle cx="84" cy="94" r="30" fill="#F5F1E8" stroke="#0A1128" strokeWidth="3.5" />
        <path
          d="M 38 66 A 54 54 0 0 1 78 40"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.6"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export default function NotFound() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    const prev = document.title;
    document.title = '404 — Página não encontrada | EducaHUB';
    return () => {
      document.head.removeChild(meta);
      document.title = prev;
    };
  }, []);

  return (
    <main className="surface-warm min-h-screen w-full flex items-center justify-center px-6 py-16 overflow-x-clip">
      <div className="flex flex-col items-center text-center max-w-3xl">
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : DURATION, ease: EASE }}
          className="m-0 flex items-center justify-center font-extrabold tracking-tighter leading-none text-[#0A1128] text-[clamp(6.5rem,3rem+16vw,15rem)] select-none"
        >
          <span className="sr-only">Erro 404</span>
          <span aria-hidden="true">4</span>
          <TapeRoll />
          <span aria-hidden="true">4</span>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : DURATION, ease: EASE, delay: 0.08 }}
          className="mt-8 text-[22px] md:text-[28px] font-extrabold tracking-tight text-[#0A1128] leading-snug"
        >
          Página não encontrada.
        </motion.p>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : DURATION, ease: EASE, delay: 0.14 }}
          className="mt-2 text-[15px] md:text-[16px] font-semibold text-[#0A1128]/75 max-w-md text-balance"
        >
          O endereço <span className="font-extrabold text-[#0A1128] break-all">{pathname}</span> não existe aqui.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : DURATION, ease: EASE, delay: 0.2 }}
          className="mt-10"
        >
          <Link
            to="/"
            className="min-h-[54px] px-8 py-3.5 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0A1128] hover:bg-[#162247] text-[#C6EDDF] font-extrabold text-[16px] transition-colors"
          >
            <ArrowLeft size={18} strokeWidth={2.5} /> Voltar ao início
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
