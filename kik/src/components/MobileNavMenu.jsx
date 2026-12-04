import { NavLink, Link } from 'react-router';
import {
    BookOpen,
    X,
    Home,
    Image as ImageIcon,
    Users,
    Phone,
    UserPlus,
    ArrowUpRight,
    MapPin,
} from 'lucide-react';
import AnimatedContent from './AnimatedContent';

export default function MobileNavMenu({ isOpen = true, onClose }) {
    if (!isOpen) return null;

    const navItems = [
        { path: '/', label: 'Beranda', icon: Home, end: true },
        { path: '/galeri', label: 'Galeri', icon: ImageIcon },
        { path: '/info-guru', label: 'Info Guru', icon: Users },
        { path: '/kontak', label: 'Kontak', icon: Phone },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
            <AnimatedContent
                distance={50}
                direction="vertical"
                duration={0.3}
                ease="power3.out"
                blur={0}
                stagger={0.08}
                threshold={0.1}
            >
                <div className="w-full max-w-90 rounded-4xl border border-slate-200/80 bg-white p-6 shadow-2xl">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-blue-700 shadow-xs">
                                <BookOpen className="h-5 w-5 stroke-[2]" />
                            </div>
                            <div>
                                <h1 className="font-inter text-[15px] font-bold tracking-tight text-slate-900">
                                    SMK NEGERI 5 TELKOM
                                </h1>
                                <p className="text-[9px] font-semibold tracking-wider text-slate-400 uppercase">
                                    UNGGUL • BERKARAKTER • BERDAYA
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={onClose}
                            aria-label="Tutup Menu"
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100/80 text-slate-500 transition-all hover:bg-slate-200/80 hover:text-slate-800 active:scale-95"
                        >
                            <X className="h-4 w-4 stroke-[2.2]" />
                        </button>
                    </div>

                    {/* Title Section */}
                    <div className="mt-6 mb-4">
                        <h2 className="font-ptc text-lg font-bold text-slate-900">
                            Menu Utama
                        </h2>
                        <p className="text-xs text-slate-400">
                            Jelajahi informasi sekolah
                        </p>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex flex-col gap-1.5">
                        {navItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.end}
                                    onClick={onClose}
                                    className={({ isActive }) =>
                                        `group flex items-center rounded-2xl p-2 transition-all duration-200 ${
                                            isActive
                                                ? 'bg-blue-800 text-white shadow-md shadow-blue-900/20'
                                                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            <div
                                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                                                    isActive
                                                        ? 'bg-white text-blue-800 shadow-xs'
                                                        : 'bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-700'
                                                }`}
                                            >
                                                <Icon className="h-4 w-4 stroke-[2]" />
                                            </div>

                                            <span
                                                className={`flex-1 font-ptc text-sm font-semibold transition-all ${
                                                    isActive
                                                        ? 'pr-9 text-center'
                                                        : 'pl-3.5 text-left'
                                                }`}
                                            >
                                                {item.label}
                                            </span>
                                        </>
                                    )}
                                </NavLink>
                            );
                        })}
                    </nav>

                    {/* CTA Button PPDB */}
                    <Link
                        to="/daftar-ppdb"
                        onClick={onClose}
                        className="group mt-6 flex items-center justify-between rounded-2xl bg-gradient-to-r from-blue-800 to-blue-700 p-3.5 text-white shadow-lg shadow-blue-900/25 transition-all hover:brightness-105 active:scale-[0.98]"
                    >
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-blue-700 shadow-xs">
                                <UserPlus className="h-5 w-5 stroke-[2]" />
                            </div>
                            <div>
                                <p className="text-sm font-bold leading-tight">
                                    Daftar PPDB Sekarang
                                </p>
                                <p className="mt-0.5 text-[11px] text-blue-100">
                                    Tahun Ajaran Baru
                                </p>
                            </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-white/90 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>

                    {/* Footer Address */}
                    <div className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-3.5 text-[11px] text-slate-400">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-600/70" />
                        <span className="truncate">
                            Jl. Stadion H. Dimurthala No. 5, Banda Aceh.
                        </span>
                    </div>
                </div>
            </AnimatedContent>
        </div>
    );
}