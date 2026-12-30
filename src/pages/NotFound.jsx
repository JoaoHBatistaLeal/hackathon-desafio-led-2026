import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASE, DURATION } from '../components/motionTokens';

function TapeRoll() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      className="w-[0.78em] h-[0.78em] shrink-0 overflow-visible -mx-[0.04em] translate-y-[0.03em]"
    >
      <defs>
        <radialGradient id="tapeBody" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#E4CEAA" />
          <stop offset="55%" stopColor="#C9A46B" />
          <stop offset="100%" stopColor="#A6824B" />
        </radialGradient>
        <filter id="tapeShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="4" dy="8" stdDeviation="6" floodColor="#0A1128" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* Ponta da fita descolando (atrás do aro, saindo pra cima/direita) */}
      <g className="origin-[122px_36px]">
        <path
          d="M 102 18 L 166 4 L 161 14 L 169 22 L 163 31 L 170 39 L 106 52 Z"
          fill="#C9A46B"
          fillOpacity="0.58"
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
      </g>

      {/* Rolo de fita adesiva (forma o "0") */}
      <g filter="url(#tapeShadow)">
        {/* Aro externo translúcido */}
        <circle cx="84" cy="94" r="68" fill="url(#tapeBody)" stroke="#0A1128" strokeWidth="5" />
        {/* Textura sutil de camadas enroladas */}
        <circle cx="84" cy="94" r="56" fill="none" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="2.5" />
        <circle cx="84" cy="94" r="46" fill="none" stroke="#0A1128" strokeOpacity="0.14" strokeWidth="2" />
        {/* Tubo interno de papelão */}
        <circle cx="84" cy="94" r="34" fill="#FDFBF7" stroke="#0A1128" strokeWidth="5" />
        {/* Borda kraft do miolo */}
        <circle cx="84" cy="94" r="34" fill="none" stroke="#C9A27C" strokeWidth="8" strokeDasharray="0" opacity="0.55" />
        <circle cx="84" cy="94" r="30" fill="#FDFBF7" stroke="#0A1128" strokeWidth="3.5" />
        {/* Brilho superior esquerdo */}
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
    <main className="surface-paper min-h-screen w-full flex items-center justify-center px-6 py-16 overflow-x-clip">
      <div className="flex flex-col items-center text-center max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION, ease: EASE }}
          className="m-0 flex items-center justify-center font-extrabold tracking-tighter leading-none text-[#0A1128] text-[clamp(6.5rem,3rem+16vw,15rem)] select-none"
        >
          <span className="sr-only">Erro 404</span>
          <span aria-hidden="true">4</span>
          <TapeRoll />
          <span aria-hidden="true">4</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION, ease: EASE, delay: 0.08 }}
          className="mt-8 text-[22px] md:text-[28px] font-extrabold tracking-tight text-[#0A1128] leading-snug"
        >
          Página não encontrada.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION, ease: EASE, delay: 0.14 }}
          className="mt-2 text-[15px] md:text-[16px] font-semibold text-[#0A1128]/70 max-w-md text-balance"
        >
          O endereço <span className="font-extrabold text-[#0A1128] break-all">{pathname}</span> não existe aqui.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION, ease: EASE, delay: 0.2 }}
          className="mt-10"
        >
          <Link to="/" className="btn btn-navy !w-auto min-w-[200px] shadow-[6px_6px_0_#C6EDDF]">
            <ArrowLeft size={18} strokeWidth={3} /> Voltar ao início
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
