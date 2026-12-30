import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { Reveal, Stagger, Item } from '../components/Reveal';
import { EASE, DURATION } from '../components/motionTokens';

const faqs = [
  { q: 'Para quem é o hub de micro renda?', a: 'Alunos matriculados do 9º ao 3º ano do Ensino Médio, não cursando ensino técnico.' },
  { q: 'Quem pode se voluntariar?', a: 'Empreendedores locais, ensinando ofícios rápidos em sessões de 2 a 4 horas.' },
  { q: 'Como funciona a retenção?', a: 'Regra de 85% como blindagem, não punição. Há flexibilidade empática para imprevistos documentados (saúde, família). O foco é a retenção como acesso, não exclusão.' },
  { q: 'Como adotar o programa?', a: 'Diretamente com a gestão escolar. Fornecemos os manuais sem custo inicial.' },
  { q: 'Os custos de implantação e manutenção são elevados?', a: 'Não. Aproveita-se a infraestrutura ociosa, exigindo apenas kits básicos. O modelo é autossustentável: um fundo de reinvestimento mantido por uma pequena taxa das operações repõe os materiais.' },
  { q: 'Como o aluno ganha renda?', a: 'Recebe a porcentagem do lucro de seus serviços. Torna-se produtivo e cria portfólio para Jovem Aprendiz.' },
  { q: 'A quem os serviços são oferecidos?', a: 'Comunidade, a preços populares.' },
];

function AccordionItem({ index, question, answer, isOpen, onToggle }) {
  const id = `faq-${index}`;
  return (
    <li className={`border-t-2 border-[#0A1128] last:border-b-2 transition-colors ${isOpen ? 'bg-[#E3F5EE]' : 'hover:bg-[#0A1128]/[0.03]'}`}>
      <h2 className="m-0">
        <button
          onClick={onToggle}
          className="w-full min-h-[64px] flex items-center gap-4 md:gap-8 text-left py-5 md:py-7 px-3 md:px-6"
          aria-expanded={isOpen}
          aria-controls={id}
        >
          <span className={`hidden sm:block shrink-0 w-10 text-[15px] font-extrabold tabular-nums ${isOpen ? 'text-[#0A1128]' : 'text-[#0A1128]/60'}`}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="flex-1 text-[18px] md:text-[24px] font-extrabold text-[#0A1128] tracking-tight leading-snug text-balance">
            {question}
          </span>
          <span
            aria-hidden="true"
            className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-[#C6EDDF] text-[#0A1128] border-2 border-[#0A1128]' : 'bg-[#0A1128] text-[#C6EDDF]'}`}
          >
            {isOpen ? <Minus size={22} strokeWidth={3} /> : <Plus size={22} strokeWidth={3} />}
          </span>
        </button>
      </h2>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={id}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: DURATION * 0.7, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="pl-[3.25rem] md:pl-[6.5rem] pr-4 md:pr-20 pb-7 md:pb-9 text-[17px] md:text-[20px] text-[#0A1128]/85 leading-[1.6] font-semibold max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <section className="surface-paper">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-8 py-14 md:py-20 items-end">
          <Stagger className="col-span-12 lg:col-span-9 flex flex-col gap-6">
            <Item as="p" className="eyebrow text-[#0A1128]/75">FAQ</Item>
            <Item as="h1" className="display-xl">
              Perguntas <span className="text-[#0A1128]/70">Frequentes</span>
            </Item>
          </Stagger>
          <Reveal delay={0.1} className="col-span-12 lg:col-span-3 flex lg:justify-end">
            <p className="flex items-baseline gap-3">
              <span className="text-[clamp(3rem,2rem+3vw,4.5rem)] font-extrabold leading-none tracking-tight text-[#0A1128] border-b-[4px] border-[#C9A46B]">
                {String(faqs.length).padStart(2, '0')}
              </span>
              <span className="text-[16px] font-extrabold uppercase tracking-widest text-[#0A1128]/75">perguntas</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#FDFBF7]">
        <div className="container-x py-12 md:py-20">
          <Reveal as="ul" className="list-none p-0 m-0 w-full">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                index={i}
                question={faq.q}
                answer={faq.a}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
