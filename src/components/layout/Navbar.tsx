import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={[
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#1E3E85]/95 backdrop-blur-sm shadow-lg py-3'
          : 'pt-5',
      ].join(' ')}
    >
      <div className="max-w-container mx-auto px-5 lg:px-8 flex items-center justify-between">
        <Link to="/" aria-label="RemoteRecruit home">
          <img
            src="/logo.svg"
            alt="RemoteRecruit"
            width={110}
            height={44}
            className="h-10 w-auto"
          />
        </Link>

        <div className="hidden sm:flex items-center gap-5">
          <Link
            to="/sign-in"
            className="text-white text-[14px] font-medium hover:opacity-80 transition-opacity duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            Sign In
          </Link>
          <Link
            to="/sign-up"
            className="bg-[#4DA8CC] text-white text-[14px] font-semibold px-6 py-[9px] rounded-xl hover:scale-105 hover:shadow-lg transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
          >
            Sign Up
          </Link>
        </div>

        <button
          className="sm:hidden text-white p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="sm:hidden bg-[#1E3E85] px-5 pt-4 pb-6 flex flex-col gap-4">
          <Link to="/sign-in" className="text-white text-[15px] font-medium hover:opacity-80 transition-opacity">
            Sign In
          </Link>
          <Link
            to="/sign-up"
            className="bg-white text-brand-blue text-[15px] font-semibold px-6 py-2 rounded-full text-center border-2 border-white hover:shadow-md transition-all duration-300"
          >
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
}
