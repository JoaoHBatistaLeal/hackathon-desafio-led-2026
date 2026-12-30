import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal, Stagger, Item } from '../components/Reveal';

const routes = [
  { label: 'O Projeto', path: '/projeto' },
  { label: 'Gestores', path: '/gestores' },
  { label: 'Voluntários', path: '/voluntarios' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Idealizador', path: '/idealizador' },
];

export default function NotFound() {
  const { pathname } = useLocation();

  // Página de erro não deve ser indexada.
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    const prev = document.title;
    document.title = 'Página não encontrada | EducaHUB';
    return () => { document.head.removeChild(meta); document.title = prev; };
  }, []);

  return (
    <section className="surface-paper">
      <div className="container-x grid grid-cols-12 lg:gap-x-10 gap-y-12 py-14 md:py-20 lg:py-28 items-center min-h-[calc(100vh-80px-12rem)]">
        <Stagger className="col-span-12 lg:col-span-7 flex flex-col gap-6 order-2 lg:order-1">
          <Item as="p" className="eyebrow text-[#0A1128]/75">Erro 404</Item>
          <Item as="h1" className="display-xl">Página não encontrada.</Item>
          <Item as="p" className="text-[20px] md:text-[26px] font-extrabold leading-[1.35] tracking-tight text-[#0A1128]/90 max-w-2xl">
            O endereço que você tentou abrir não existe no EducaHUB.
          </Item>
          <Item>
            <Link to="/" className="btn btn-sun w-full sm:w-auto shadow-[6px_6px_0_#0A1128]">
              Voltar ao início <ArrowRight size={18} strokeWidth={3} />
            </Link>
          </Item>
          <Item as="nav" aria-label="Ir para" className="flex flex-wrap gap-3 mt-2">
            {routes.map((r) => (
              <Link key={r.path} to={r.path} className="btn btn-ghost !min-h-[48px] !px-5 !w-auto">{r.label}</Link>
            ))}
          </Item>
        </Stagger>

        <Reveal delay={0.1} className="col-span-12 lg:col-span-5 order-1 lg:order-2">
          <div className="relative max-w-[26rem] mx-auto lg:ml-auto lg:mr-[1.25rem] isolate">
            <span aria-hidden="true" className="notebook-sheet" />
            <div className="card-hard taped tilt-r p-7 md:p-9">
              <span aria-hidden="true" className="tape tape-top" />
              <p className="font-extrabold tracking-tighter leading-none text-[clamp(5rem,3rem+8vw,9rem)] text-[#0A1128]">404</p>
              <p className="mt-5 text-[13px] font-extrabold uppercase tracking-widest text-[#0A1128]/75">Endereço procurado</p>
              <p className="mt-1 text-[18px] md:text-[20px] font-extrabold text-[#0A1128] break-all">{pathname}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}