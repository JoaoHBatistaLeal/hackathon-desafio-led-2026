import { Download } from 'lucide-react';
import { Reveal, Stagger, Item } from '../components/Reveal';

const viability = [
  'Custo de implantação quase zero.',
  'Uso inteligente do espaço que a escola já tem ocioso no contraturno.',
  'Metodologia 100% documentada para qualquer gestor conseguir rodar o projeto do zero, independente da região.',
];

export default function Gestores() {
  return (
    <>
      <section className="surface-paper">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-10 py-14 md:py-20 lg:py-24 items-end">
          <Stagger className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            <Item as="p" className="eyebrow text-[#0A1128]/75">Gestores</Item>
            <Item as="h1" className="display-xl">
              Adote o EducaHUB na sua rede{' '}
              <span className="text-[#C6EDDF] bg-[#0A1128] px-2 rounded-sm box-decoration-clone">pública</span> ou privada.
            </Item>
          </Stagger>
          <Reveal delay={0.15} className="col-span-12 lg:col-span-4 flex lg:justify-end">
            <a
              href="/manual-gestores.pdf"
              download="EducaHUB_Manual_Gestores.pdf"
              className="btn btn-sun w-full lg:w-auto shadow-[6px_6px_0_#0A1128]"
            >
              Download da Cartilha PDF <Download size={20} strokeWidth={2.5} className="shrink-0" />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#FDFBF7]">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-10 py-14 md:py-20">
          <Reveal className="col-span-12 lg:col-span-3">
            <h2 className="eyebrow text-[#0A1128]/75 lg:sticky lg:top-28">Viabilidade e Execução</h2>
          </Reveal>
          <Stagger as="ol" className="col-span-12 lg:col-span-9 grid md:grid-cols-3 items-start gap-5 md:gap-6 list-none p-0 m-0">
            {viability.map((text, i) => (
              <Item
                as="li"
                key={i}
                className={`card-hard taped p-6 md:p-7 flex flex-col gap-5 ${i === 0 ? 'tilt-l' : ''} ${i === 1 ? 'md:mt-8' : ''} ${i === 2 ? 'md:mt-16 tilt-r' : ''}`}
              >
                {i === 1 && <span aria-hidden="true" className="tape tape-top" />}
                <span className="self-start bg-[#F2B134] text-[#0A1128] text-[15px] font-extrabold tabular-nums px-3 py-1 rounded-full">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-[19px] md:text-[21px] font-extrabold leading-[1.45] text-[#0A1128]">{text}</p>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="surface-navy">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-6 py-14 md:py-20">
          <Reveal className="col-span-12 lg:col-span-3">
            <h2 className="eyebrow text-[#C6EDDF]">Regra de Licenciamento</h2>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-9">
            <p className="border-l-8 border-[#F2B134] pl-6 md:pl-10 text-[20px] md:text-[28px] lg:text-[32px] font-extrabold leading-[1.45] text-[#FDFBF7] max-w-5xl">
              Licença Free: O gestor pode aplicar a metodologia livremente na escola por implementação própria, porém não possui autorização para utilizar o nome, marca ou símbolos do EducaHUB em suas divulgações.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
