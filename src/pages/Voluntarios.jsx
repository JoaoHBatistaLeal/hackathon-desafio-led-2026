import { Download } from 'lucide-react';
import { Reveal, Stagger, Item } from '../components/Reveal';

const mark = 'bg-[#0A1128] text-[#C6EDDF] px-2 py-0.5 rounded-sm box-decoration-clone';

export default function Voluntarios() {
  return (
    <>
      <section className="surface-paper">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-10 py-14 md:py-20 lg:py-24 items-end">
          <Stagger className="col-span-12 lg:col-span-7 flex flex-col gap-6">
            <Item as="p" className="eyebrow text-[#0A1128]/75">Voluntários</Item>
            <Item as="h1" className="display-xl">Por que ser voluntário?</Item>
          </Stagger>
          <Reveal delay={0.15} className="col-span-12 lg:col-span-5">
            <div className="card-hard taped tilt-r bg-[#C6EDDF] p-6 md:p-8">
              <span aria-hidden="true" className="tape tape-top" />
              <h2 className="eyebrow text-[#0A1128]/80 mb-4">O Papel da Comunidade</h2>
              <p className="text-[22px] md:text-[28px] font-extrabold leading-[1.3] tracking-tight text-[#0A1128]">
                A comunidade investindo tempo nela mesma.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#FDFBF7]">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-10 py-14 md:py-20 items-start">
          <Reveal as="p" className="col-span-12 lg:col-span-7 text-[22px] md:text-[32px] lg:text-[36px] text-[#0A1128] font-extrabold leading-[1.55] tracking-tight">
            Com blocos de <span className={mark}>2 a 4 horas</span>, qualquer empreendedor local pode ensinar um ofício rápido, <span className={mark}>que não pese na sua receita principal.</span> É um formato ágil, pensado para não atrapalhar a rotina de quem já tem um negócio para tocar.
          </Reveal>

          <Reveal delay={0.1} className="col-span-12 lg:col-span-5 lg:mt-12">
            <div className="surface-navy rounded-[1.25rem] p-6 md:p-9 flex flex-col gap-8">
              <p className="text-[18px] md:text-[20px] text-[#FDFBF7] font-bold leading-[1.6]">
                O resultado prático vem na hora. O jovem continua estudando, passa a gerar renda lícita e fica blindado contra o aliciamento das ruas. De quebra, o comerciante capacita alguém que amanhã pode virar seu próprio Jovem Aprendiz.
              </p>
              <a href="/guia-voluntario.pdf" download="EducaHUB_Guia_Voluntario.pdf" className="btn btn-sun">
                Baixe o Guia do Voluntário <Download size={20} strokeWidth={2.5} className="shrink-0" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
