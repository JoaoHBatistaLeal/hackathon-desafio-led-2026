import { BrowserRouter as Router, Routes, Route, Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';
import { MotionConfig, motion } from 'framer-motion';

import Home from './pages/Home';
import Projeto from './pages/Projeto';
import Gestores from './pages/Gestores';
import Voluntarios from './pages/Voluntarios';
import FAQ from './pages/FAQ';
import Idealizador from './pages/Idealizador';
import NotFound from './pages/NotFound';

const navLinks = [
  { label: 'O Projeto', path: '/projeto' },
  { label: 'Gestores', path: '/gestores' },
  { label: 'Voluntários', path: '/voluntarios' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Idealizador', path: '/idealizador' },
];

const PORTAL = 'https://educahub-portal.vercel.app/';

function Header() {
  const [openAt, setOpenAt] = useState(null);
  const location = useLocation();
  const menuOpen = openAt === location.pathname;
  const setMenuOpen = (v) => setOpenAt(v ? location.pathname : null);

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-[#FDFBF7]/92 backdrop-blur-md border-b border-[#0A1128]/10 transition-shadow duration-300 ${scrolled ? 'header-solid' : ''}`}>
      <div className="container-x h-[80px] flex items-center justify-between gap-6">
        <Link to="/" className="text-[22px] font-extrabold tracking-tight text-[#0A1128] min-h-[44px] flex items-center">
          Educa<span className="relative">HUB<span aria-hidden="true" className="absolute left-0 right-0 -bottom-0.5 h-[3px] bg-[#F2B134]" /></span>
        </Link>

        <nav aria-label="Principal" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={active ? 'page' : undefined}
                className={`nav-link min-h-[44px] px-3 lg:px-4 inline-flex items-center gap-2 rounded-full text-[14px] lg:text-[15px] font-extrabold tracking-tight transition-colors whitespace-nowrap ${
                  active ? 'text-[#C6EDDF] bg-[#0A1128]' : 'text-[#0A1128]/75 hover:text-[#0A1128] hover:bg-[#0A1128]/5'
                }`}
              >
                {active && <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#F2B134]" />}
                {link.label}
              </Link>
            );
          })}

          <div className="flex items-center gap-4 ml-2 lg:ml-4 pl-4 lg:pl-6 border-l border-[#0A1128]/20">
            <span className="text-[13px] font-bold text-[#0A1128]/70 hidden xl:block uppercase tracking-widest">
              Já é parceiro?
            </span>
            <a
              href={PORTAL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F2B134] text-[#0A1128] min-h-[44px] px-5 rounded-full text-[14px] font-extrabold hover:bg-[#0A1128] hover:text-[#C6EDDF] transition-colors whitespace-nowrap inline-flex items-center gap-2"
            >
              Acessar Portal <ExternalLink size={16} strokeWidth={2.5} />
            </a>
          </div>
        </nav>

        <button
          className="lg:hidden w-12 h-12 -mr-2 flex items-center justify-center text-[#0A1128]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden absolute top-[80px] left-0 w-full bg-[#FDFBF7] border-b border-[#0A1128]/10 px-5 py-4 flex flex-col shadow-xl">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={active ? 'page' : undefined}
                className="min-h-[56px] flex items-center justify-between text-[20px] font-extrabold text-[#0A1128] tracking-tight border-b border-[#0A1128]/10"
              >
                {link.label}
                {active && <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#F2B134]" />}
              </Link>
            );
          })}
          <a
            href={PORTAL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sun mt-5"
          >
            Já sou parceiro: Acessar Portal <ExternalLink size={20} strokeWidth={2.5} />
          </a>
        </div>
      )}
    </header>
  );
}

const footerLinks = [{ label: 'Início', path: '/' }, ...navLinks];

function Footer() {
  const linkCls = 'min-h-[44px] min-w-[44px] inline-flex items-center text-[15px] font-bold text-[#FDFBF7] hover:text-[#C6EDDF] transition-colors w-fit';
  return (
    <footer className="surface-navy border-t-[6px] border-[#F2B134]">
      <div className="container-x py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <p className="text-[22px] font-extrabold text-[#FDFBF7] tracking-tight">EducaHUB</p>
          <p className="text-[16px] text-[#FDFBF7]/75 font-medium max-w-md leading-relaxed">
            Hub de Micro-Renda Escolar. Reduzindo evasão através de pertencimento econômico.
          </p>
        </div>

        <div className="lg:col-span-3 lg:col-start-7 flex flex-col gap-1">
          <p className="text-[13px] text-[#C6EDDF]/80 font-extrabold uppercase tracking-widest mb-2">Mapa do Site</p>
          <nav aria-label="Rodapé" className="flex flex-col">
            {footerLinks.map((link) => (
              <Link key={link.path} to={link.path} className={linkCls}>{link.label}</Link>
            ))}
          </nav>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-1 lg:items-end">
          <p className="text-[13px] text-[#C6EDDF]/80 font-extrabold uppercase tracking-widest mb-2 lg:text-right">Reconhecimento</p>
          <a
            href="https://somos.globo.com/movimento-led/desafio-led/noticia/desafio-led-globo-2026-divulga-os-20-projetos-selecionados-para-a-proxima-etapa.ghtml"
            target="_blank" rel="noopener noreferrer"
            className={`${linkCls} lg:text-right`}
          >
            Top 20 Desafio LED Globo 2026
          </a>
          <a
            href="https://somos.globo.com/movimento-led/desafio-led/noticia/desafio-led-globo-2026-divulga-os-40-projetos-selecionados-para-a-proxima-etapa.ghtml"
            target="_blank" rel="noopener noreferrer"
            className={`${linkCls} !text-[#FDFBF7]/75 lg:text-right`}
          >
            Fase Anterior (Top 40)
          </a>
          <a
            href="https://somos.globo.com/movimento-led-luz-na-educacao/desafio-led/noticia/desafio-led-globo-2026-recebe-mais-de-3820-inscricoes-e-avanca-para-a-proxima-fase.ghtml"
            target="_blank" rel="noopener noreferrer"
            className={`${linkCls} !text-[#FDFBF7]/75 lg:text-right`}
          >
            Fase Inicial (Top 80)
          </a>
        </div>
      </div>
    </footer>
  );
}

function Layout() {
  return (
    <div className="min-h-screen font-sans selection:bg-[#C6EDDF] selection:text-[#0A1128] overflow-x-clip">
      <Header />
      <main className="pt-[80px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function Pages() {
  const location = useLocation();
  return (
    <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
      <Routes location={location}>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/projeto" element={<Projeto />} />
          <Route path="/gestores" element={<Gestores />} />
          <Route path="/voluntarios" element={<Voluntarios />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/idealizador" element={<Idealizador />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </motion.div>
  );
}

export default function App() {
  return (
    <Router>
      <MotionConfig reducedMotion="user">
        <Pages />
      </MotionConfig>
    </Router>
  );
}