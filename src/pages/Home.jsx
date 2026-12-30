import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal, Stagger, Item } from '../components/Reveal';
import StatList from '../components/StatList';

const stats = [
  { value: '85%', count: { to: 85, suffix: '%' }, label: 'de presença nas aulas regulares para participar do Hub' },
  { value: '2 a 4 h', label: 'por bloco: o voluntário ensina um ofício rápido' },
  { value: 'Top 20', count: { to: 20, prefix: 'Top ' }, label: 'de mais de 3.820 inscrições no Desafio LED Globo 2026' },
];

export default function Home() {
  return (
    <>
      <section className="surface-paper">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-12 py-14 md:py-20 lg:py-24 items-start">
          <Stagger className="col-span-12 lg:col-span-8 flex flex-col gap-8">
            <Item as="p" className="eyebrow text-[#0A1128]/75">Hub de Micro-Renda Escolar</Item>
            <Item as="h1" className="display-xl">
              O pico de evasão escolar no Brasil acontece aos{' '}
              <span className="text-[#C6EDDF] bg-[#0A1128] px-2 rounded-sm whitespace-nowrap">14 e 15 anos.</span>
            </Item>
            <div className="grid md:grid-cols-2 gap-6 md:gap-10 max-w-5xl">
              <Item as="p" className="lede text-[18px] md:text-[20px] text-[#0A1128]/85 font-medium leading-[1.6]">
                A urgência de ajudar na renda familiar e a falta de interesse em um ensino distante da realidade afastam os jovens das salas de aula durante a transição para o Ensino Médio.
              </Item>
              <Item as="p" className="lede text-[18px] md:text-[20px] text-[#0A1128]/85 font-medium leading-[1.6]">
                O crime organizado acaba se tornando o maior concorrente da escola ao oferecer pertencimento e dinheiro rápido. A promessa de futuro pelos estudos dificilmente compete com a urgência financeira do presente.
              </Item>
            </div>
          </Stagger>

          <Reveal delay={0.15} className="col-span-12 lg:col-span-4 lg:mt-24">
            <div className="card-hard taped px-6 sm:px-8 py-4">
              <span aria-hidden="true" className="tape tape-top" />
              <StatList stats={stats} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="surface-navy">
        <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-10 py-16 md:py-24 items-center">
          <Reveal as="p" className="col-span-12 lg:col-span-7 display-lg text-[#FDFBF7]">
            A proposta é utilizar o contraturno para estruturar o{' '}
            <span className="text-[#C6EDDF] underline decoration-[#C9A46B] decoration-[3px] underline-offset-[10px]">Hub de Micro-Renda</span>.
          </Reveal>

          <Stagger className="col-span-12 lg:col-span-5 lg:col-start-8 flex flex-col gap-4">
            <Item>
              <Link to="/gestores" className="btn btn-mint w-full">
                Quero adotar na minha escola <ArrowRight size={18} strokeWidth={3} />
              </Link>
            </Item>
            <Item>
              <Link to="/voluntarios" className="btn border-2 border-[#C6EDDF]/70 text-[#FDFBF7] hover:bg-[#C6EDDF] hover:text-[#0A1128] w-full">Por que ser voluntário?</Link>
            </Item>
            <Item>
              <Link to="/projeto" className="btn border-2 border-[#FDFBF7]/35 text-[#FDFBF7] hover:bg-[#FDFBF7] hover:text-[#0A1128] w-full">
                Conhecer o projeto <ArrowRight size={18} strokeWidth={3} />
              </Link>
            </Item>
          </Stagger>
        </div>
      </section>
    </>
  );
}
