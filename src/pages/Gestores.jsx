import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { Reveal, Stagger, Item, Highlight } from '../components/Reveal';

export default function Gestores() {
  return (
    <div className="w-full min-h-[calc(100vh-80px)] flex flex-col overflow-x-clip">
      {/* Faixa 1: título + ação em branco quente (#FDFBF7) */}
      <section className="paper-grain section-divider w-full bg-[#FDFBF7]">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-end">
          <Reveal as="h1" className="lg:col-span-8 text-[34px] sm:text-[42px] md:text-[54px] lg:text-[62px] font-extrabold text-[#0A1128] leading-[1.1] tracking-[-0.025em] min-w-0">
            Adote o EducaHUB na sua rede{' '}
            <Highlight className="text-[#C6EDDF] bg-[#0A1128] px-2.5 py-0.5 rounded-sm inline-block whitespace-nowrap">
              pública
            </Highlight>{' '}
            ou privada.
          </Reveal>

          <Reveal delay={0.18} className="lg:col-span-4 flex lg:justify-end">
            <motion.a
              href="/manual-gestores.pdf"
              download="EducaHUB_Manual_Gestores.pdf"
              whileHover={{ scale: 0.99 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-fit min-h-[54px] bg-[#EBF5F1] hover:bg-[#D9EFE7] border border-[#C6EDDF] text-[#0A1128] font-extrabold px-7 py-3.5 rounded-full text-[16px] flex items-center justify-center gap-3 transition-colors shadow-none"
            >
              Download da Cartilha PDF <Download size={20} strokeWidth={2.5} className="shrink-0" />
            </motion.a>
          </Reveal>
        </div>
      </section>

      {/* Faixa 2: viabilidade e licenciamento em verde-água diluído (#EBF5F1) */}
      <section className="surface-mint-soft w-full flex-1">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12 items-start">
          <Stagger className="lg:col-span-7 flex flex-col gap-6 min-w-0">
            <Item as="h2" className="text-[13px] font-extrabold text-[#0A1128]/60 uppercase tracking-widest">
              Viabilidade e Execução
            </Item>
            <div className="text-[18px] sm:text-[20px] md:text-[22px] text-[#0A1128] font-extrabold leading-[1.55] space-y-5 max-w-[54ch]">
              <Item as="p">Custo de implantação quase zero.</Item>
              <Item as="p">Uso inteligente do espaço que a escola já tem ocioso no contraturno.</Item>
              <Item as="p">Metodologia 100% documentada para qualquer gestor conseguir rodar o projeto do zero, independente da região.</Item>
            </div>
          </Stagger>

          <Reveal delay={0.14} className="lg:col-span-5 pt-8 border-t border-[#0A1128]/14 lg:pt-0 lg:border-t-0 lg:border-l lg:border-[#0A1128]/14 lg:pl-12 flex flex-col gap-5 min-w-0">
            <h2 className="text-[13px] font-extrabold text-[#0A1128]/65 uppercase tracking-widest">
              Regra de Licenciamento
            </h2>
            <div className="border-l-[6px] border-[#C6EDDF] pl-5 py-1">
              <p className="text-[17px] md:text-[18px] text-[#0A1128] font-bold leading-[1.6]">
                Licença Free: O gestor pode aplicar a metodologia livremente na escola por implementação própria, porém não possui autorização para utilizar o nome, marca ou símbolos do EducaHUB em suas divulgações.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
