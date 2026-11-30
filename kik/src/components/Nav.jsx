
import { Menu } from 'lucide-react';
import defaultLogo from '../assets/Logo_sekolah.png';

const Nav = ({
  logo = defaultLogo,
  schoolName = 'SMK NEGERI 5 TELKOM',
  location = 'BANDA ACEH',
  className = '',
  show
  
}) => {
  return (
    <header className={`sticky top-0  z-30 w-full px-4 pt-4 ${className}`}>
      <nav className=" max-w-6xl mx-auto bg-[#1B1942] text-white rounded-2xl px-6 py-4 shadow-md flex items-center justify-between">
        {/* Bagian Kiri: Logo & Nama Sekolah */}
        <div className="flex items-center gap-4">
          <img
            src={logo}
            alt={`Logo ${schoolName}`}
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain shrink-0"
          />
          <div className="flex flex-col">
            <h1 className="font-bold text-base sm:text-xl tracking-wide uppercase leading-tight">
              {schoolName}
            </h1>
            <span className="text-xs sm:text-sm text-slate-200 tracking-wider uppercase mt-0.5">
              {location}
            </span>
          </div>
        </div>

        {/* Bagian Kanan: Ikon Hamburger dari Lucide */}
        <button
          type="button"
          aria-label="Menu"
          className="p-2 rounded-lg text-2xl hover:bg-white/10 transition-colors"
          onClick={show}
        >
          <Menu className="w-12 h-12 text-white  hover:text-blue-600 transition-all duration-200 cursor-pointer transform hover:scale-105 active:scale-95" strokeWidth={2.5} />
        </button>
      </nav>
    </header>
  );
};

export default Nav;