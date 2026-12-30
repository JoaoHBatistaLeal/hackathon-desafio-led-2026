import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

export default function Gestores() {
  return (
    <div className="paper-grain flex flex-col justify-center w-full min-h-[calc(100vh-80px)] items-center bg-[#FDFBF7] overflow-x-clip">
      <div className="w-full max-w-7xl px-6 md:px-10 py-14 md:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-start">

        {/* Left Side: Heading and Action */}
        <div className="lg:col-span-6 flex flex-col gap-8 lg:pr-6 min-w-0">
          <h1 className="text-[34px] sm:text-[42px] md:text-[54px] lg:text-[60px] font-extrabold text-[#0A1128] leading-[1.1] tracking-[-0.025em]">
            Adote o EducaHUB na sua rede{' '}
            <span className="text-[#C6EDDF] bg-[#0A1128] px-2 py-0.5 rounded-sm inline-block whitespace-nowrap">
              pública
            </span>{' '}
            ou privada.
          </h1>

          <motion.a
            href="/manual-gestores.pdf"
            download="EducaHUB_Manual_Gestores.pdf"
            whileHover={{ scale: 0.99 }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-fit min-h-[54px] bg-[#EBF5F1] hover:bg-[#D9EFE7] border border-[#C6EDDF] text-[#0A1128] font-extrabold px-7 py-3.5 rounded-full text-[16px] flex items-center justify-center gap-3 transition-colors shadow-none"
          >
            Download da Cartilha PDF <Download size={20} strokeWidth={2.5} className="shrink-0" />
          </motion.a>
        </div>

        {/* Right Side: Copy and Licensing without cards */}
        <div className="lg:col-span-6 flex flex-col gap-12 lg:mt-2 lg:pl-6 min-w-0">

          <div className="flex flex-col gap-6">
            <h2 className="text-[13px] font-extrabold text-[#0A1128]/60 uppercase tracking-widest">
              Viabilidade e Execução
            </h2>
            <div className="text-[18px] sm:text-[20px] md:text-[22px] text-[#0A1128] font-extrabold leading-[1.55] space-y-5">
              <p>Custo de implantação quase zero.</p>
              <p>Uso inteligente do espaço que a escola já tem ocioso no contraturno.</p>
              <p>Metodologia 100% documentada para qualquer gestor conseguir rodar o projeto do zero, independente da região.</p>
            </div>
          </div>

          <div className="flex flex-col gap-5 pt-8 border-t border-[#0A1128]/15">
            <h2 className="text-[13px] font-extrabold text-[#0A1128]/60 uppercase tracking-widest">
              Regra de Licenciamento
            </h2>
            <div className="border-l-[6px] border-[#C6EDDF] pl-5 py-1">
              <p className="text-[17px] md:text-[19px] text-[#0A1128] font-bold md:font-extrabold leading-[1.6]">
                Licença Free: O gestor pode aplicar a metodologia livremente na escola por implementação própria, porém não possui autorização para utilizar o nome, marca ou símbolos do EducaHUB em suas divulgações.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
