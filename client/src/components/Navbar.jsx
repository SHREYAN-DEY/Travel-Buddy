import React, { useEffect, useState } from 'react'
import {
    Activity,
    Briefcase,
    Compass,
    Cpu,
    Globe,
    LayoutDashboard,
    Wallet,
    User,
    LogOut,
    Menu,
    X,
} from 'lucide-react';

import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from '../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';





const navLinks = [
    { path: "/dashboard", label: "OVERVIEW", icon: <LayoutDashboard size={14} /> },
    { path: "/plan", label: "PLANNER", icon: <Compass size={14} /> },
    { path: "/budget", label: "AUDIT", icon: <Wallet size={14} /> },
    { path: "/trips", label: "JOURNEYS", icon: <Briefcase size={14} /> },
];

export default function Navbar() {
    const { user } = useAuth();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [])

    const isActive = (path) => location.pathname === path;



    return (
        <nav className="fixed top-0 left-0 z-100 w-full px-4 sm:px-6 py-4 pointer-events-none">
            <div className={`w-full max-w-360 mx-auto px-3 sm:px-6 h-15 rounded-2xl transition-all duration-500 border border-transparent pointer-events-auto bg-transparent ${scrolled ? "bg-black/80 backdrop-blur-xl border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]" : "bg-transparent border-transparent"}`}>
                <div className="flex items-center justify-between gap-2 sm:gap-4 h-full">

                    {/* Logo */}
                    <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-3 sm:gap-4 shrink-0 group">
                        <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.3)] group-hover:rotate-90 transition-transform duration-500">
                            <Globe className="text-white" size={18} />
                        </div>

                        <div className="flex flex-col">
                            <span className="text-base sm:text-lg font-black text-white tracking-tight leading-none italic uppercase">
                                Pathik{" "}
                                <span className="text-blue-500">AI</span>
                            </span>

                            <div className="flex items-center gap-1 mt-1">
                                <Cpu size={8} className="text-blue-500/50" />
                                <span className="text-[7px] font-black text-blue-500/50 tracking-[0.3em] sm:tracking-[0.4em] uppercase">
                                    OS_CORE_V0.5
                                </span>
                            </div>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    {user && (
                        <div className="hidden md:flex items-center gap-1 bg-white/3 p-1 rounded-xl border border-white/5 backdrop-blur-sm">
                            {navLinks.map(({ path, label, icon }) => (
                                <Link key={path} to={path} className={`flex items-center gap-2 px-4 lg:px-5 py-3 rounded-lg text-[9px] font-black text-gray-400 transition-all duration-500 tracking-[0.15em] hover:bg-white/5 hover:text-white ${isActive(path) ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]" : "text-gray-500 hover:text-white hover:bg-white/5"}`} >
                                    {icon}
                                    {label}
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* User Actions */}
                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">

                        {user ? (
                            <>

                                {/* Admin Profile */}
                                <div className="hidden lg:flex items-center justify-between gap-4 min-w-25 bg-white/2 backdrop-blur-sm border border-white/5 py-1.5 px-2.5 rounded-xl hover:bg-white/5 transition-all cursor-pointer group/user">
                                    <div className="w-8 h-8 shrink-0 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                                        <User size={14} className="text-gray-400 group-hover/user:text-blue-500 transition-colors" />
                                    </div>

                                    <div className="flex items-center">
                                        <p className="text-[10px] font-black text-white leading-none uppercase tracking-wide whitespace-nowrap">
                                            {user.name}
                                        </p>
                                    </div>
                                </div>

                                {/* Session Logout */}
                                <button type="button" aria-label="Terminate Session" title="Terminate Session" className="hidden sm:flex w-10 h-10 shrink-0 rounded-xl bg-white/2 backdrop-blur-sm text-gray-500 hover:text-rose-500 hover:bg-rose-500/10 border border-white/5 hover:border-rose-500/20 transition-all items-center justify-center">
                                    <LogOut size={16} />
                                </button>

                                {/* Mobile Toggle */}
                                <button
                                    type="button"
                                    onClick={() => setMenuOpen(!menuOpen)}
                                    aria-label="Open menu"
                                    className="md:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center"
                                >
                                    {menuOpen ? <X size={18} /> : <Menu size={18} />}
                                </button>

                            </>
                        ) : (
                            // {/* Login */ }
                            < Link to="/login" className="bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] flex items-center gap-2 sm:gap-3 shrink-0">
                                LOGIN
                                <Activity size={12} className="animate-pulse" />
                            </Link>
                        )}

                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="md:hidden absolute top-20 left-4 right-4 sm:left-6 sm:right-6 rounded-2xl bg-black/90 backdrop-blur-2xl border border-white/10 p-4 shadow-2xl pointer-events-auto">

                        <div className="flex flex-col gap-1">
                            {navLinks.map(({ path, label, icon }) => (
                                <a key={path} href={path} onClick={() => setMenuOpen(false)} className="flex items-center gap-4 p-4 rounded-xl text-[11px] font-black uppercase tracking-widest text-gray-300 transition-all hover:bg-white/5">
                                    {icon}
                                    {label}
                                </a>
                            ))}
                        </div>

                        <div className="h-px bg-white/5 my-2 mx-2" />

                        <button
                            type="button"
                            className="w-full flex items-center gap-4 p-4 rounded-xl text-[11px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-500/10 transition-all">
                            <LogOut size={16} />
                            Terminate Session
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav >
    )
}