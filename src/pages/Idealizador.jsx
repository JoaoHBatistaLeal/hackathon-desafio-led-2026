import { Github, Linkedin } from 'lucide-react';
import fotoJoao from '../assets/jhbl-pic.png';
import { Reveal, Stagger, Item } from '../components/Reveal';

const mark = 'bg-[#0A1128] text-[#C6EDDF] px-2 py-0.5 rounded-sm box-decoration-clone';
const social = 'w-11 h-11 flex items-center justify-center text-[#0A1128] bg-[#0A1128]/5 rounded-full hover:bg-[#0A1128] hover:text-[#C6EDDF] transition-colors';

const facts = [
  { label: 'Atuação', value: 'Desenvolvedor de Software' },
  { label: 'Formação', value: 'Análise e Desenvolvimento de Sistemas (FIAP)' },
  { label: 'Base', value: 'Guarulhos, SP' },
];

export default function Idealizador() {
  return (
    <>
      <section className="surface-paper">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-10 py-14 md:py-20 lg:py-24 items-center">
          <Reveal className="col-span-12 lg:col-span-5">
            <div className="card-hard p-6 md:p-8 flex items-center gap-5 md:gap-6">
              <img
                src={fotoJoao}
                alt="João Batista Leal"
                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-[#F2B134] shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <p className="eyebrow text-[#0A1128]/75 mb-2">Idealizador</p>
                <h1 className="display-lg">João Leal</h1>
                <p className="text-[16px] font-bold text-[#0A1128]/75 mt-1">19 anos</p>
                <div className="flex gap-2 mt-3">
                  <a href="https://github.com/JoaoHBatistaLeal" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={social}>
                    <Github size={20} strokeWidth={2.5} />
                  </a>
                  <a href="https://www.linkedin.com/in/joão-leal-8ba769307/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={social}>
                    <Linkedin size={20} strokeWidth={2.5} />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} as="p" className="col-span-12 lg:col-span-7 text-[22px] md:text-[32px] lg:text-[36px] text-[#0A1128] font-extrabold leading-[1.45] tracking-tight">
            Uso o desenvolvimento e o empreendedorismo como ferramentas para contar histórias. Gosto de criar projetos autênticos e com personalidade, buscando a mesma presença de uma arquitetura brutalista ou a intensidade de <span className={mark}>um filme do Tarantino.</span>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#FDFBF7]">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-12 py-14 md:py-20">
          <Stagger as="dl" className="col-span-12 lg:col-span-4 flex flex-col m-0">
            {facts.map((f) => (
              <Item key={f.label} className="py-5 border-t-2 border-[#0A1128] first:border-t-0 lg:first:border-t-2">
                <dt className="eyebrow text-[#0A1128]/75 mb-2">{f.label}</dt>
                <dd className="m-0 text-[19px] md:text-[21px] font-extrabold text-[#0A1128] leading-snug">{f.value}</dd>
              </Item>
            ))}
          </Stagger>
          <Reveal as="p" className="col-span-12 lg:col-span-8 text-[18px] md:text-[22px] text-[#0A1128]/85 font-bold leading-[1.65] max-w-4xl">
            Tudo começa na curiosidade. Sou fascinado em entender as pequenas engrenagens que ditam o tique-taque de um relógio, a engenharia milimétrica e audível de um Fórmula 1 e a lógica por trás do mercado financeiro. Para equilibrar o ritmo, alterno tudo isso com a filosofia e o foco do Zen. É exatamente esse repertório vivo e fora das telas que me define como desenvolvedor.
          </Reveal>
        </div>
      </section>
    </>
  );
}
