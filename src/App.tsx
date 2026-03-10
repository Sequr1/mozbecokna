import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import OknaPage from './pages/OknaPage';
import MontazhPage from './pages/MontazhPage';
import CenyPage from './pages/CenyPage';
import ProjectsPage from './pages/ProjectsPage';
import BlogPage from './pages/BlogPage';
import KontaktyPage from './pages/KontaktyPage';

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/okna" element={<OknaPage />} />
          <Route path="/okna-rehau" element={<OknaPage />} />
          <Route path="/plastikovye-okna" element={<OknaPage />} />
          <Route path="/okna-dlya-kvartiry" element={<OknaPage />} />
          <Route path="/okna-dlya-doma" element={<OknaPage />} />
          <Route path="/montazh-okon" element={<MontazhPage />} />
          <Route path="/ceny-na-okna" element={<CenyPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/kontakty" element={<KontaktyPage />} />
          <Route path="/privacy" element={<PlaceholderPage title="Политика конфиденциальности" />} />
          <Route path="/offer" element={<PlaceholderPage title="Договор оферты" />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
        <p className="text-gray-500 text-lg mb-8">Страница в разработке</p>
        <a
          href="#/"
          className="inline-flex items-center justify-center rounded-xl bg-[#E2001A] px-6 py-3 text-base font-semibold text-white transition hover:bg-[#c50017]"
        >
          На главную
        </a>
      </div>
    </div>
  );
}

export function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}
