import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Reveal, Stagger, Item, Highlight } from '../components/Reveal';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-[calc(100vh-80px)] flex flex-col">
      {/* Faixa 1: título em tint bem leve de verde-água (#F3FAF7) com grão de papel */}
      <section className="surface-mint-subtle w-full border-b border-[#0A1128]/10">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20 lg:py-24">
          <Reveal as="h1" className="max-w-5xl text-[34px] sm:text-[44px] md:text-[58px] lg:text-[68px] font-extrabold text-[#0A1128] leading-[1.14] tracking-[-0.025em]">
            O pico de evasão escolar no Brasil acontece aos{' '}
            <Highlight className="inline-block text-[#C6EDDF] bg-[#0A1128] px-2.5 py-0.5 rounded-sm whitespace-nowrap mt-1">
              14 e 15 anos.
            </Highlight>
          </Reveal>
        </div>
      </section>

      {/* Faixa 2: leitura e ação em creme (#FDFBF7) com grão de papel */}
      <section className="paper-grain w-full flex-1 bg-[#FDFBF7]">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start">
          {/* Coluna de leitura: contexto */}
          <Stagger className="lg:col-span-6 xl:col-span-6 flex flex-col gap-6 max-w-[60ch]">
            <Item as="p" className="text-[17px] md:text-[20px] text-[#0A1128]/80 font-medium leading-[1.65]">
              A urgência de ajudar na renda familiar e a falta de interesse em um ensino distante da realidade afastam os jovens das salas de aula durante a transição para o Ensino Médio.
            </Item>
            <Item as="p" className="text-[17px] md:text-[20px] text-[#0A1128]/80 font-medium leading-[1.65]">
              O crime organizado acaba se tornando o maior concorrente da escola ao oferecer pertencimento e dinheiro rápido. A promessa de futuro pelos estudos dificilmente compete com a urgência financeira do presente.
            </Item>
          </Stagger>

          {/* Coluna de ação: proposta e caminhos */}
          <Stagger className="lg:col-span-5 lg:col-start-8 flex flex-col gap-8">
            <Item className="border-l-[6px] border-[#C6EDDF] pl-5 py-1">
              <p className="text-[20px] md:text-[24px] font-extrabold text-[#0A1128] leading-[1.38] tracking-tight">
                A proposta é utilizar o contraturno para estruturar o{' '}
                <span className="text-[#0A1128] underline decoration-[#C6EDDF] decoration-4 underline-offset-4 whitespace-nowrap">
                  Hub de Micro-Renda
                </span>.
              </p>
            </Item>

            <div className="flex flex-col gap-3">
              <Item>
                <motion.button
                  whileHover={{ scale: 0.99 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/gestores')}
                  className="w-full min-h-[54px] bg-[#0A1128] hover:bg-[#162247] text-[#C6EDDF] font-extrabold px-7 py-3.5 rounded-full text-[16px] text-center shadow-none transition-colors whitespace-nowrap"
                >
                  Quero adotar na minha escola
                </motion.button>
              </Item>

              <Item>
                <motion.button
                  whileHover={{ scale: 0.99 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/voluntarios')}
                  className="w-full min-h-[54px] bg-[#EBF5F1] hover:bg-[#D9EFE7] border border-[#C6EDDF] text-[#0A1128] font-extrabold px-7 py-3.5 rounded-full text-[16px] text-center shadow-none transition-colors whitespace-nowrap"
                >
                  Por que ser voluntário?
                </motion.button>
              </Item>

              <Item>
                <motion.button
                  whileHover={{ scale: 0.99 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/projeto')}
                  className="w-full min-h-[54px] bg-transparent border-2 border-[#0A1128] hover:bg-[#0A1128] hover:text-[#C6EDDF] text-[#0A1128] font-extrabold px-7 py-3.5 rounded-full text-[16px] flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  Conhecer o projeto <ArrowRight size={18} strokeWidth={2.5} />
                </motion.button>
              </Item>
            </div>
          </Stagger>
        </div>
      </section>
    </div>
  );
}
