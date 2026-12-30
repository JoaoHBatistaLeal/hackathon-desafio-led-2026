import { Github, Linkedin, ExternalLink } from 'lucide-react';
import fotoJoao from '../assets/jhbl-pic.png';
import { Reveal, Stagger, Item } from '../components/Reveal';

const mark = 'bg-[#0A1128] text-[#C6EDDF] px-2 py-0.5 rounded-sm box-decoration-clone';
const social = 'btn btn-ghost !min-h-[48px] !px-5 !w-auto';

const facts = [
  { label: 'Atuação', value: 'Desenvolvedor de Software' },
  { label: 'Formação', value: 'Análise e Desenvolvimento de Sistemas (FIAP)' },
  { label: 'Base', value: 'Guarulhos, SP' },
];

// Prova real: funil do Desafio LED Globo 2026 (links já usados no site).
const funnel = [
  { n: '3.820', t: 'inscrições', href: 'https://somos.globo.com/movimento-led-luz-na-educacao/desafio-led/noticia/desafio-led-globo-2026-recebe-mais-de-3820-inscricoes-e-avanca-para-a-proxima-fase.ghtml', cta: 'Fase inicial' },
  { n: '80', t: 'selecionados', href: 'https://somos.globo.com/movimento-led-luz-na-educacao/desafio-led/noticia/desafio-led-globo-2026-recebe-mais-de-3820-inscricoes-e-avanca-para-a-proxima-fase.ghtml', cta: 'Top 80' },
  { n: '40', t: 'selecionados', href: 'https://somos.globo.com/movimento-led/desafio-led/noticia/desafio-led-globo-2026-divulga-os-40-projetos-selecionados-para-a-proxima-etapa.ghtml', cta: 'Top 40' },
  { n: '20', t: 'selecionados', href: 'https://somos.globo.com/movimento-led/desafio-led/noticia/desafio-led-globo-2026-divulga-os-20-projetos-selecionados-para-a-proxima-etapa.ghtml', cta: 'Top 20', last: true },
];

// Trajetória: apenas fatos já presentes no conteúdo do site.
const path = [
  { t: 'Ensino Médio no Colégio Educar, Guarulhos', d: 'Eletiva de empreendedorismo: campanhas e venda de doces em prol do Núcleo Batuíra, com doações na Páscoa Solidária e no Dia das Crianças.' },
  { t: 'Análise e Desenvolvimento de Sistemas (FIAP)', d: 'Desenvolvedor de Software, usando código e empreendedorismo para contar histórias.' },
  { t: 'EducaHUB — Desafio LED Globo 2026', d: 'Hub de Micro-Renda Escolar: top 20 entre mais de 3.820 inscrições.' },
];

export default function Idealizador() {
  return (
    <>
      <section className="surface-paper">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-10 py-14 md:py-20 lg:py-24 items-center">
          <Stagger className="col-span-12 lg:col-span-7 flex flex-col gap-6 order-2 lg:order-1">
            <Item as="p" className="eyebrow text-[#0A1128]/75">Idealizador</Item>
            <Item as="h1" className="display-xl">João Leal</Item>
            <Item as="p" className="text-[22px] md:text-[30px] font-extrabold leading-[1.3] tracking-tight text-[#0A1128]/90 max-w-2xl">
              Desenvolvedor de Software, 19 anos, de Guarulhos. Idealizador do EducaHUB, top 20 entre mais de 3.820 inscrições no Desafio LED Globo 2026.
            </Item>
            <Item className="flex flex-wrap gap-3 mt-2">
              <a href="https://github.com/JoaoHBatistaLeal" target="_blank" rel="noopener noreferrer" className={social}>
                <Github size={20} strokeWidth={2.5} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/joão-leal-8ba769307/" target="_blank" rel="noopener noreferrer" className={social}>
                <Linkedin size={20} strokeWidth={2.5} /> LinkedIn
              </a>
            </Item>
          </Stagger>

          <Reveal delay={0.1} className="col-span-12 lg:col-span-5 order-1 lg:order-2">
            <div className="relative max-w-[26rem] mx-auto lg:ml-auto lg:mr-[1.25rem] isolate">
              <span aria-hidden="true" className="notebook-sheet" />
              <div className="taped photo-taped">
              <span aria-hidden="true" className="tape tape-top" />
              <img
                src={fotoJoao}
                alt="João Batista Leal"
                className="w-full aspect-[4/5] object-cover rounded-[2px]"
              />
              <p className="polaroid-note">João Leal · top 20 entre 3.820</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="surface-navy">
        <div className="container-x py-14 md:py-20">
          <Reveal className="mb-8 md:mb-12">
            <h2 className="eyebrow text-[#C6EDDF]">Prova: Desafio LED Globo 2026</h2>
          </Reveal>
          <Stagger as="ol" className="list-none p-0 m-0 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {funnel.map((f) => (
              <Item as="li" key={f.n}>
                <a
                  href={f.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group h-full min-h-[44px] flex flex-col justify-between gap-6 rounded-2xl p-5 md:p-7 border-2 transition-colors ${
                    f.last ? 'taped bg-[#F2B134] border-[#F2B134] text-[#0A1128]' : 'border-[#C6EDDF]/30 text-[#FDFBF7] hover:border-[#C6EDDF]'
                  }`}
                >
                  {f.last && <span aria-hidden="true" className="tape tape-top !bg-[#C6EDDF]/80" />}                  <span className="font-extrabold tracking-tighter leading-none text-[clamp(2.75rem,1.5rem+5vw,5.5rem)] tabular-nums">{f.n}</span>
                  <span className="flex items-center justify-between gap-2 text-[15px] font-extrabold">
                    <span>{f.t}<span className="block text-[13px] font-bold opacity-80">{f.cta}</span></span>
                    <ExternalLink size={18} strokeWidth={3} className="shrink-0" />
                  </span>
                </a>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-[#FDFBF7]">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-12 py-14 md:py-20">
          <Reveal className="col-span-12 lg:col-span-5">
            <h2 className="eyebrow text-[#0A1128]/75 mb-8">Trajetória</h2>
            <ol className="list-none p-0 m-0 border-l-[3px] border-[#0A1128] ml-1.5">
              {path.map((p) => (
                <li key={p.t} className="relative pl-7 pb-9 last:pb-0">
                  <span aria-hidden="true" className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-[#F2B134] border-2 border-[#0A1128]" />
                  <p className="text-[19px] md:text-[21px] font-extrabold leading-snug text-[#0A1128]">{p.t}</p>
                  <p className="mt-2 text-[16px] md:text-[17px] font-semibold leading-[1.6] text-[#0A1128]/80">{p.d}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="col-span-12 lg:col-span-7 flex flex-col gap-10">
            <Reveal as="p" className="text-[22px] md:text-[32px] text-[#0A1128] font-extrabold leading-[1.45] tracking-tight">
              Uso o desenvolvimento e o empreendedorismo como ferramentas para contar histórias. Gosto de criar projetos autênticos e com personalidade, buscando a mesma presença de uma arquitetura brutalista ou a intensidade de <span className={mark}>um filme do Tarantino.</span>
            </Reveal>
            <Reveal as="p" className="text-[18px] md:text-[21px] text-[#0A1128]/85 font-bold leading-[1.65]">
              Tudo começa na curiosidade. Sou fascinado em entender as pequenas engrenagens que ditam o tique-taque de um relógio, a engenharia milimétrica e audível de um Fórmula 1 e a lógica por trás do mercado financeiro. Para equilibrar o ritmo, alterno tudo isso com a filosofia e o foco do Zen. É exatamente esse repertório vivo e fora das telas que me define como desenvolvedor.
            </Reveal>
            <Stagger as="dl" className="grid sm:grid-cols-3 gap-x-6 m-0 border-t-2 border-[#0A1128]">
              {facts.map((f) => (
                <Item key={f.label} className="py-5">
                  <dt className="eyebrow text-[#0A1128]/75 mb-2">{f.label}</dt>
                  <dd className="m-0 text-[18px] md:text-[19px] font-extrabold text-[#0A1128] leading-snug">{f.value}</dd>
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </section>
    </>
  );
}
