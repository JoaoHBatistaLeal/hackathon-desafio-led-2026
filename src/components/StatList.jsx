import { Stagger, Item } from './Reveal';
import CountUp from './CountUp';

// Dados já existentes no conteúdo do projeto (nada novo). Número = acento âmbar.
export default function StatList({ stats, tone = 'light' }) {
  const dark = tone === 'dark';
  return (
    <Stagger as="ul" className="flex flex-col">
      {stats.map((s) => (
        <Item
          as="li"
          key={s.value}
          className={`grid grid-cols-[minmax(0,9.5rem)_1fr] sm:grid-cols-[minmax(0,12rem)_1fr] items-center gap-4 py-5 border-t first:border-t-0 ${
            dark ? 'border-[#C6EDDF]/20' : 'border-[#0A1128]/15'
          }`}
        >
          <span
            className={`font-extrabold tracking-tight leading-none text-[clamp(2rem,1.4rem+2vw,3rem)] ${
              dark ? 'text-[#C9A46B]' : 'text-[#0A1128]'
            }`}
          >
            {!dark && <span className="block h-[4px] w-10 bg-[#C9A46B] mb-3" aria-hidden="true" />}
            {s.count ? <CountUp to={s.count.to} prefix={s.count.prefix} suffix={s.count.suffix} /> : s.value}
          </span>
          <span className={`text-[16px] font-bold leading-snug ${dark ? 'text-[#FDFBF7]' : 'text-[#0A1128]/80'}`}>
            {s.label}
          </span>
        </Item>
      ))}
    </Stagger>
  );
}
