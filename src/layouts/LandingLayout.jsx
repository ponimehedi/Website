import { Outlet, Link } from 'react-router-dom';
import logoImg from '../assets/images/logo.png';

export default function LandingLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-gray-100 font-sans">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/50 backdrop-blur-md">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            {/* FinTech Point Exact Logo */}
            <img src={logoImg} alt="FinTech Point Logo" className="h-10 md:h-12 w-auto object-contain drop-shadow-md" />
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Services</a>
            <a href="#case-studies" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Case Studies</a>
            <a href="#process" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Process</a>
            <Link to="/login" className="text-sm font-semibold bg-primary text-white px-5 py-2.5 rounded-lg hover:bg-primary-hover shadow-[0_0_15px_rgba(26,86,219,0.5)] transition-all hover:scale-105">
              Client Portal
            </Link>
          </nav>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      
      <footer className="border-t border-border py-12 mt-24 bg-surface/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <img src={logoImg} alt="FinTech Point Logo" className="h-6 w-auto object-contain" />
            </div>
            <div className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} FinTech Point. Software Solutions & Payment Scheme Services.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
