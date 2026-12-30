import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { Reveal, Stagger, Item } from '../components/Reveal';

export default function Voluntarios() {
  return (
    <div className="w-full min-h-[calc(100vh-80px)] flex flex-col overflow-x-clip">
      {/* Faixa 1: título em branco quente (#FDFBF7) */}
      <section className="paper-grain section-divider w-full bg-[#FDFBF7]">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-end">
          <Reveal as="h1" className="lg:col-span-7 text-[36px] sm:text-[46px] md:text-[58px] lg:text-[64px] font-extrabold text-[#0A1128] leading-[1.08] tracking-[-0.025em]">
            Por que ser voluntário?
          </Reveal>
          <Reveal delay={0.14} className="lg:col-span-5 border-l-[6px] border-[#C6EDDF] pl-5 py-1">
            <h2 className="text-[13px] font-extrabold text-[#0A1128]/60 uppercase tracking-widest mb-2">
              O Papel da Comunidade
            </h2>
            <p className="text-[20px] md:text-[24px] text-[#0A1128] font-bold leading-[1.45]">
              A comunidade investindo tempo nela mesma.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Faixa 2: conteúdo e ação em verde-água diluído (#EBF5F1) */}
      <section className="surface-mint-soft w-full flex-1">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start">
          <Stagger className="lg:col-span-7 flex flex-col gap-6">
            <Item as="p" className="text-[22px] md:text-[30px] text-[#0A1128] font-extrabold leading-[1.5] tracking-tight">
              Com blocos de <span className="bg-[#0A1128] text-[#C6EDDF] px-2 py-0.5 rounded-sm box-decoration-clone">2 a 4 horas</span>, qualquer empreendedor local pode ensinar um ofício rápido, <span className="bg-[#0A1128] text-[#C6EDDF] px-2 py-0.5 rounded-sm box-decoration-clone">que não pese na sua receita principal.</span> É um formato ágil, pensado para não atrapalhar a rotina de quem já tem um negócio para tocar.
            </Item>
          </Stagger>

          <Stagger className="lg:col-span-5 flex flex-col gap-8">
            <Item as="p" className="text-[17px] md:text-[20px] text-[#0A1128]/80 font-medium leading-[1.65]">
              O resultado prático vem na hora. O jovem continua estudando, passa a gerar renda lícita e fica blindado contra o aliciamento das ruas. De quebra, o comerciante capacita alguém que amanhã pode virar seu próprio Jovem Aprendiz.
            </Item>
            <Item>
              <motion.a
                href="/guia-voluntario.pdf"
                download="EducaHUB_Guia_Voluntario.pdf"
                whileHover={{ scale: 0.99 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-fit min-h-[54px] bg-[#0A1128] hover:bg-[#162247] text-[#C6EDDF] font-extrabold px-8 py-3.5 rounded-full text-[16px] flex items-center justify-center gap-3 transition-colors shadow-none"
              >
                <span className="text-center">Baixe o Guia do Voluntário</span> <Download size={20} strokeWidth={2.5} className="shrink-0" />
              </motion.a>
            </Item>
          </Stagger>
        </div>
      </section>
    </div>
  );
}
