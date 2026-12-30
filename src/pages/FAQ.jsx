import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { EASE, DURATION } from '../components/motionTokens';
import { Reveal, Stagger, Item } from '../components/Reveal';

const faqs = [
  { q: 'Para quem é o hub de micro renda?', a: 'Alunos matriculados do 9º ao 3º ano do Ensino Médio, não cursando ensino técnico.' },
  { q: 'Quem pode se voluntariar?', a: 'Empreendedores locais, ensinando ofícios rápidos em sessões de 2 a 4 horas.' },
  { q: 'Como funciona a retenção?', a: 'Regra de 85% como blindagem, não punição. Há flexibilidade empática para imprevistos documentados (saúde, família). O foco é a retenção como acesso, não exclusão.' },
  { q: 'Como adotar o programa?', a: 'Diretamente com a gestão escolar. Fornecemos os manuais sem custo inicial.' },
  { q: 'Os custos de implantação e manutenção são elevados?', a: 'Não. Aproveita-se a infraestrutura ociosa, exigindo apenas kits básicos. O modelo é autossustentável: um fundo de reinvestimento mantido por uma pequena taxa das operações repõe os materiais.' },
  { q: 'Como o aluno ganha renda?', a: 'Recebe a porcentagem do lucro de seus serviços. Torna-se produtivo e cria portfólio para Jovem Aprendiz.' },
  { q: 'A quem os serviços são oferecidos?', a: 'Comunidade, a preços populares.' },
];

function AccordionItem({ index, question, answer, isOpen, isLast, onToggle }) {
  const reduce = useReducedMotion();
  const panelId = `faq-panel-${index}`;
  const btnId = `faq-trigger-${index}`;

  return (
    <div
      className={`border-t border-[#0A1128]/15 ${isLast ? 'border-b' : ''} border-l-[3px] shadow-none transition-colors ${
        isOpen
          ? 'border-l-[#C6EDDF] bg-[#EBF5F1]/75'
          : 'border-l-transparent hover:border-l-[#0A1128]/25 hover:bg-[#0A1128]/[0.025]'
      }`}
    >
      <h2 className="m-0">
        <button
          id={btnId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className={`w-full min-h-[68px] flex items-center justify-between gap-4 md:gap-6 text-left py-5 md:py-6 shadow-none transition-[padding] duration-200 focus:outline-none focus-visible:outline-2 focus-visible:outline-[#C6EDDF] focus-visible:outline-offset-[-2px] cursor-pointer ${
            isOpen ? 'px-3.5 md:px-5' : 'px-0 md:px-2'
          }`}
        >
          <span className="text-[18px] md:text-[21px] font-bold md:font-extrabold text-[#0A1128] leading-[1.35] tracking-tight">
            {question}
          </span>
          <span
            aria-hidden="true"
            className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center border shadow-none transition-all duration-300 ${
              isOpen
                ? 'bg-[#0A1128] border-[#0A1128] text-[#C6EDDF] rotate-45'
                : 'bg-transparent border-[#0A1128]/25 text-[#0A1128] rotate-0'
            }`}
          >
            <Plus size={18} strokeWidth={2.5} />
          </span>
        </button>
      </h2>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            key="content"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : DURATION * 0.65, ease: EASE }}
            className="overflow-hidden shadow-none"
          >
            <div className="px-3.5 md:px-5 pb-6 md:pb-7 pr-6 md:pr-16">
              <p className="text-[16px] md:text-[18px] text-[#0A1128]/80 leading-[1.65] font-medium max-w-[70ch]">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="w-full min-h-[calc(100vh-80px)] flex flex-col">
      <section className="surface-mint-subtle w-full border-b border-[#0A1128]/10">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16 lg:py-20">
          <Reveal as="h1" className="text-[36px] sm:text-[44px] lg:text-[56px] xl:text-[64px] font-extrabold text-[#0A1128] leading-[1.06] tracking-[-0.025em]">
            <span className="whitespace-nowrap">Perguntas</span>{' '}
            <span className="whitespace-nowrap text-[#0A1128]/65">Frequentes</span>
          </Reveal>
        </div>
      </section>

      <section className="paper-grain w-full flex-1 bg-[#FDFBF7] py-10 md:py-16 pb-20 md:pb-28">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10">
          <Stagger className="w-full flex flex-col">
            {faqs.map((faq, i) => (
              <Item key={faq.q}>
                <AccordionItem
                  index={i}
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openIndex === i}
                  isLast={i === faqs.length - 1}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              </Item>
            ))}
          </Stagger>
        </div>
      </section>
    </div>
  );
}
