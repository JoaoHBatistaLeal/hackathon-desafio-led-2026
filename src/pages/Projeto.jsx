import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { ExternalLink, ArrowRight, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal, Stagger, Item } from '../components/Reveal';
import { EASE, DURATION } from '../components/motionTokens';
import StatList from '../components/StatList';

const heroStats = [
  { value: '85%', count: { to: 85, suffix: '%' }, label: 'de presença nas aulas regulares para participar do Hub' },
  { value: '2 a 4 h', label: 'por bloco de voluntariado' },
];

const evidences = [
  { n: 1, href: 'https://www.instagram.com/reel/C3-gzSTr_OL/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
  { n: 2, href: 'https://www.instagram.com/reel/DA1A1MaxjIP/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
  { n: 3, href: 'https://www.instagram.com/reel/DIjedNAx_J1/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
];

const projections = [
  { text: 'Como o jovem ainda não tem idade para o ensino técnico formal, o Hub de Micro-Renda Escolar utiliza o espaço da escola no contraturno como um polo de serviços.' },
  { text: 'Profissionais da vizinhança ensinam ofícios rápidos aos alunos, como aplicação de película de celular ou design de sobrancelha.' },
  { text: 'Os estudantes aplicam esse aprendizado cobrando preços populares na própria comunidade, gerando renda lícita imediata.' },
  { text: 'As matérias regulares ganham aplicação imediata. A matemática serve para estruturar o fluxo de caixa e precificar o trabalho, enquanto o português melhora o atendimento e a divulgação digital.' },
  { text: 'Para blindar o jovem contra o aliciamento e a evasão, a participação no Hub exige 85% de presença nas aulas regulares.', hi: true },
  { text: 'A regra de retenção prevê flexibilidade. Faltas justificadas por saúde ou urgências familiares graves são acolhidas para garantir que o aluno não perca sua fonte de renda lícita quando mais precisa.' },
  { text: 'O foco central é manter o aluno estudando, sem excluí-lo.', hi: true },
];

const chip = 'bg-[#C6EDDF] text-[#0A1128] hover:bg-[#0A1128] hover:text-[#C6EDDF] transition-colors px-1.5 py-0.5 rounded-sm underline decoration-2 underline-offset-4';

function Projection({ text, hi }) {
  const ref = useRef(null);
  const focus = useInView(ref, { margin: '-42% 0px -42% 0px' });
  return (
    <Item as="li" className="relative">
      <span aria-hidden="true" className={`absolute -left-5 lg:-left-[3.4rem] top-[0.55em] h-[2px] bg-[#F2B134] origin-left transition-all duration-500 ease-out ${focus ? 'w-4 lg:w-10 opacity-100' : 'w-1.5 opacity-50'}`} />
      <p ref={ref} className={`text-[20px] md:text-[26px] leading-[1.5] font-bold ${hi ? 'text-[#C6EDDF] font-extrabold' : 'text-[#FDFBF7]'}`}>{text}</p>
    </Item>
  );
}

export default function Projeto() {
  const { scrollYProgress } = useScroll();
  // Fio condutor: barra de progresso (âmbar), suavizada.
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  // Dica de scroll some cedo, sem escala (só opacidade).
  const hintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <div className="w-full relative">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed top-[80px] left-0 h-1 bg-[#F2B134] w-full z-40 origin-left will-change-transform"
      />

      <motion.div
        aria-hidden="true"
        style={{ opacity: hintOpacity }}
        className="hidden md:flex fixed bottom-8 right-8 z-30 items-center gap-2 pointer-events-none"
      >
        <span className="text-[#0A1128] font-extrabold text-[13px] uppercase tracking-widest bg-white/90 px-3 py-2 backdrop-blur-sm rounded-md shadow-sm">
          Role para Explorar
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="text-[#0A1128] bg-white p-2 rounded-full shadow-md"
        >
          <ArrowDown size={18} strokeWidth={3} />
        </motion.span>
      </motion.div>

      {/* 1. Abertura */}
      <section className="surface-paper">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-10 py-14 md:py-20 lg:py-24 items-end">
          <Stagger className="col-span-12 lg:col-span-7 flex flex-col gap-6">
            <Item as="p" className="eyebrow text-[#0A1128]/75">O Projeto</Item>
            <Item as="h1" className="display-xl">Conheça o Projeto</Item>
          </Stagger>
          <Reveal delay={0.15} className="col-span-12 lg:col-span-5">
            <div className="card-hard px-6 sm:px-8 py-4">
              <StatList stats={heroStats} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Inspiração + evidências */}
      <section className="bg-[#FDFBF7]">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-12 py-16 md:py-24">
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            <Reveal as="h2" className="eyebrow text-[#0A1128]/75">Inspiração</Reveal>
            <Reveal as="p" delay={0.05} className="text-[20px] lg:text-[28px] text-[#0A1128] font-extrabold leading-[1.55]">
              A inspiração para o LED surgiu da minha vivência como aluno no Ensino Médio do{' '}
              <a href="https://www.colegioeducar.org/" target="_blank" rel="noopener noreferrer" className={`${chip} whitespace-nowrap inline-flex items-center gap-1`}>
                Colégio Educar <ExternalLink size={20} strokeWidth={2.5} />
              </a>, em Guarulhos. Na época, utilizamos a eletiva de empreendedorismo para estruturar campanhas e vender doces em prol do{' '}
              <a href="https://nucleobatuira.org.br/" target="_blank" rel="noopener noreferrer" className={`${chip} whitespace-nowrap inline-flex items-center gap-1`}>
                Núcleo Batuíra <ExternalLink size={20} strokeWidth={2.5} />
              </a>. Ver o valor que nós mesmos arrecadamos se transformar em doações na Páscoa Solidária e no Dia das Crianças trouxe uma nova perspectiva sobre mobilização. Essa dinâmica evidenciou que a estrutura escolar, somada à dedicação dos alunos, gera resultados concretos. Como{' '}
              <Link to="/idealizador" className={chip}>idealizador</Link>
              , essa experiência me impulsionou a desenhar um novo formato de apoio à comunidade, estruturando um ecossistema que movimenta toda a vizinhança, seja por meio da prestação de serviços ou pelo{' '}
              <Link to="/voluntarios" className={chip}>voluntariado</Link>
              , mantendo sempre o empreendedorismo como pilar central.
            </Reveal>
          </div>

          <Reveal delay={0.1} className="col-span-12 lg:col-span-4 lg:mt-14">
            <div className="card-hard taped tilt-l">
              <span aria-hidden="true" className="tape tape-top" />
              <div className="relative overflow-hidden rounded-t-[1.1rem] p-6 md:p-7 border-b-2 border-[#0A1128] bg-[#C6EDDF]">
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: DURATION, ease: EASE }}
                  className="absolute left-0 top-0 bottom-0 w-2 bg-[#F2B134] origin-top"
                />
                <p className="eyebrow text-[#0A1128]">Evidências Visuais de como foi validado</p>
              </div>
              <ul className="list-none p-0 m-0 rounded-b-[1.1rem] overflow-hidden">
                {evidences.map((e) => (
                  <li key={e.n} className="border-t-2 border-[#0A1128]/15 first:border-t-0">
                    <a
                      href={e.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[60px] px-6 md:px-7 flex items-center justify-between gap-3 text-[18px] font-extrabold text-[#0A1128] hover:bg-[#0A1128] hover:text-[#C6EDDF] transition-colors"
                    >
                      Ver Evidência {e.n} <ExternalLink size={20} strokeWidth={3} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Contexto e projeção */}
      <section className="surface-navy">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-14 py-16 md:py-24">
          <Reveal className="col-span-12 lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28 self-start">
            <h2 className="eyebrow text-[#C6EDDF]">Contexto e Dados</h2>
            <p className="text-[20px] text-[#FDFBF7] font-bold leading-[1.6]">
              Segundo o IBGE, a necessidade de trabalhar e o desinteresse são os principais motivos para o abandono do ensino público. A solução precisa resolver o aspecto financeiro e dar sentido prático aos estudos simultaneamente.
            </p>
            <a
              href="https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/28286-necessidade-de-trabalhar-e-desinteresse-sao-principais-motivos-para-abandono-escolar"
              target="_blank" rel="noopener noreferrer"
              className="btn btn-sun w-fit"
            >
              Matéria do IBGE <ArrowRight size={16} strokeWidth={3} />
            </a>
          </Reveal>

          <div className="col-span-12 lg:col-span-8 lg:border-l-4 lg:border-[#F2B134] lg:pl-12">
            <Reveal as="h2" className="eyebrow text-[#C6EDDF] mb-8">O que projetamos?</Reveal>
            <Stagger as="ol" className="list-none p-0 m-0 flex flex-col gap-6 md:gap-8">
              {projections.map((p, i) => <Projection key={i} text={p.text} hi={p.hi} />)}
            </Stagger>
          </div>
        </div>
      </section>

      {/* 4. Desafio LED */}
      <section className="bg-[#C6EDDF]">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-10 py-16 md:py-24 items-end">
          <Stagger className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            <Item as="h2" className="eyebrow text-[#0A1128]">Desafio LED</Item>
            <Item as="p" className="font-extrabold text-[#0A1128] tracking-tighter leading-[0.92] text-[clamp(3.5rem,1.5rem+9vw,9rem)]">
              Top 20<br />GLOBO
            </Item>
            <Item as="p" className="lede text-[20px] md:text-[24px] text-[#0A1128] font-bold max-w-2xl">
              De mais de 3.820 inscrições a um dos 20 projetos selecionados no Desafio LED 2026 promovido pela Fundação Roberto Marinho e Grupo Globo.
            </Item>
          </Stagger>

          <Reveal delay={0.1} className="col-span-12 lg:col-span-4 flex flex-col gap-6 lg:items-end">
            <a
              href="https://somos.globo.com/movimento-led/desafio-led/noticia/desafio-led-globo-2026-divulga-os-20-projetos-selecionados-para-a-proxima-etapa.ghtml"
              target="_blank" rel="noopener noreferrer"
              className="btn btn-navy w-full text-[18px] py-5 shadow-[6px_6px_0_#F2B134]"
            >
              Ver Top 20 <ExternalLink size={22} strokeWidth={3} />
            </a>
            <div className="flex flex-col gap-1 lg:items-end w-full">
              <span className="text-[13px] font-extrabold text-[#0A1128]/80 uppercase tracking-widest">Ver Fases Anteriores no G1</span>
              <div className="flex gap-6">
                <a
                  href="https://somos.globo.com/movimento-led/desafio-led/noticia/desafio-led-globo-2026-divulga-os-40-projetos-selecionados-para-a-proxima-etapa.ghtml"
                  target="_blank" rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center gap-1.5 text-[16px] font-bold text-[#0A1128] hover:underline"
                >
                  Top 40 <ExternalLink size={16} strokeWidth={3} />
                </a>
                <a
                  href="https://somos.globo.com/movimento-led-luz-na-educacao/desafio-led/noticia/desafio-led-globo-2026-recebe-mais-de-3820-inscricoes-e-avanca-para-a-proxima-fase.ghtml"
                  target="_blank" rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center gap-1.5 text-[16px] font-bold text-[#0A1128] hover:underline"
                >
                  Top 80 <ExternalLink size={16} strokeWidth={3} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
