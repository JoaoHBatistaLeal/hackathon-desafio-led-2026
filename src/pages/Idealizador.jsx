import { Github, Linkedin, ExternalLink } from 'lucide-react';
import fotoJoao from '../assets/jhbl-pic.png';
import { Reveal, Stagger, Item } from '../components/Reveal';
import './idealizador-polaroid.css';

const TOP20_URL = 'https://somos.globo.com/movimento-led/desafio-led/noticia/desafio-led-globo-2026-divulga-os-20-projetos-selecionados-para-a-proxima-etapa.ghtml';
const TOP40_URL = 'https://somos.globo.com/movimento-led/desafio-led/noticia/desafio-led-globo-2026-divulga-os-40-projetos-selecionados-para-a-proxima-etapa.ghtml';
const TOP80_URL = 'https://somos.globo.com/movimento-led-luz-na-educacao/desafio-led/noticia/desafio-led-globo-2026-recebe-mais-de-3820-inscricoes-e-avanca-para-a-proxima-fase.ghtml';

const funnel = [
  { n: '3.820', label: 'inscrições', stage: 'Fase inicial', href: TOP80_URL },
  { n: '80', label: 'selecionados', stage: 'Top 80', href: TOP80_URL },
  { n: '40', label: 'selecionados', stage: 'Top 40', href: TOP40_URL },
  { n: '20', label: 'selecionados', stage: 'Top 20 · Globo', href: TOP20_URL, last: true },
];

const facts = [
  { label: 'Atuação', value: 'Desenvolvedor de Software' },
  { label: 'Formação', value: 'Análise e Desenvolvimento de Sistemas (FIAP)' },
  { label: 'Base', value: 'Guarulhos, SP' },
];

export default function Idealizador() {
  return (
    <div className="w-full bg-[#FDFBF7]">
      {/* 1. Abertura: texto institucional à esquerda + Polaroid (único gesto manual) à direita */}
      <section className="surface-mint-subtle w-full border-b border-[#0A1128]/10">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12 items-center">
          <Stagger className="lg:col-span-7 flex flex-col gap-6 order-2 lg:order-1">
            <Item as="h1" className="text-[40px] sm:text-[52px] lg:text-[64px] font-extrabold text-[#0A1128] leading-[1.06] tracking-[-0.025em]">
              João Leal
            </Item>
            <Item as="p" className="text-[20px] md:text-[24px] font-bold text-[#0A1128]/80 leading-[1.45] max-w-2xl">
              19 anos · Desenvolvedor de Software · Idealizador do EducaHUB, top 20 entre mais de 3.820 inscrições no Desafio LED Globo 2026.
            </Item>
            <Item className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://github.com/JoaoHBatistaLeal"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 inline-flex items-center gap-2 rounded-full border-2 border-[#0A1128] text-[15px] font-extrabold text-[#0A1128] hover:bg-[#0A1128] hover:text-[#C6EDDF] transition-colors"
              >
                <Github size={18} strokeWidth={2.5} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/joão-leal-8ba769307/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 inline-flex items-center gap-2 rounded-full border-2 border-[#0A1128] text-[15px] font-extrabold text-[#0A1128] hover:bg-[#0A1128] hover:text-[#C6EDDF] transition-colors"
              >
                <Linkedin size={18} strokeWidth={2.5} /> LinkedIn
              </a>
            </Item>
          </Stagger>

          <Reveal delay={0.1} className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="id-polaroid-wrap">
              <span aria-hidden="true" className="id-tape" />
              <figure className="id-polaroid m-0">
                <img
                  src={fotoJoao}
                  alt="João Batista Leal"
                  className="w-full aspect-[4/5] object-cover rounded-[2px] block"
                />
                <figcaption className="id-polaroid-note">
                  João Leal · top 20 entre 3.820
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
        </div>
      </section>

      {/* 2. Funil de prova: 3.820 → 80 → 40 → 20 (institucional, sem textura nem âmbar) */}
      <section className="w-full bg-[#0A1128]">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <Reveal as="h2" className="text-[13px] font-extrabold text-[#C6EDDF]/85 uppercase tracking-widest mb-8">
            Desafio LED Globo 2026
          </Reveal>
          <Stagger as="ol" className="list-none p-0 m-0 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {funnel.map((step) => (
              <Item as="li" key={step.n}>
                <a
                  href={step.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`h-full min-h-[140px] flex flex-col justify-between gap-6 p-5 md:p-7 rounded-xl border transition-colors ${
                    step.last
                      ? 'bg-[#EBF5F1] border-[#C6EDDF] text-[#0A1128] hover:bg-[#D9EFE7]'
                      : 'border-[#FDFBF7]/20 text-[#FDFBF7] hover:border-[#C6EDDF]'
                  }`}
                >
                  <span className="font-extrabold tracking-tight leading-none text-[clamp(2.25rem,1.4rem+3.5vw,4rem)] tabular-nums">
                    {step.n}
                  </span>
                  <span className="flex items-end justify-between gap-2 text-[15px] font-extrabold leading-snug">
                    <span>
                      {step.label}
                      <span className="block text-[13px] font-bold opacity-80">{step.stage}</span>
                    </span>
                    <ExternalLink size={16} strokeWidth={2.5} className="shrink-0 mb-0.5" />
                  </span>
                </a>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 3. Biografia original + dados institucionais */}
      <section className="paper-grain w-full max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12 items-start">
          <Stagger as="dl" className="lg:col-span-4 flex flex-col m-0">
            {facts.map((f) => (
              <Item key={f.label} className="py-5 border-t border-[#0A1128]/15 first:border-t-0 lg:first:border-t">
                <dt className="text-[13px] font-extrabold text-[#0A1128]/60 uppercase tracking-widest mb-1">
                  {f.label}
                </dt>
                <dd className="m-0 text-[18px] md:text-[20px] font-extrabold text-[#0A1128] leading-snug">
                  {f.value}
                </dd>
              </Item>
            ))}
          </Stagger>

          <Stagger className="lg:col-span-8 flex flex-col gap-6 lg:border-l-4 lg:border-[#C6EDDF] lg:pl-10">
            <Item as="p" className="text-[22px] md:text-[30px] text-[#0A1128] font-extrabold leading-[1.45] tracking-tight">
              Uso o desenvolvimento e o empreendedorismo como ferramentas para contar histórias. Gosto de criar projetos autênticos e com personalidade, buscando a mesma presença de uma arquitetura brutalista ou a intensidade de{' '}
              <span className="bg-[#0A1128] text-[#C6EDDF] px-2 py-0.5 rounded-sm box-decoration-clone">
                um filme do Tarantino.
              </span>
            </Item>
            <Item as="p" className="text-[17px] md:text-[20px] text-[#0A1128]/80 font-medium leading-[1.65]">
              Tudo começa na curiosidade. Sou fascinado em entender as pequenas engrenagens que ditam o tique-taque de um relógio, a engenharia milimétrica e audível de um Fórmula 1 e a lógica por trás do mercado financeiro. Para equilibrar o ritmo, alterno tudo isso com a filosofia e o foco do Zen. É exatamente esse repertório vivo e fora das telas que me define como desenvolvedor.
            </Item>
          </Stagger>
        </div>
      </section>
    </div>
  );
}
