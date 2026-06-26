import React from 'react';
import { School, LogIn, Menu, X, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenParentPortal: () => void;
  onOpenAdminPortal: () => void;
  isAdminLoggedIn: boolean;
  isParentLoggedIn: boolean;
  onLogoutAdmin: () => void;
  onLogoutParent: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  onOpenParentPortal,
  onOpenAdminPortal,
  isAdminLoggedIn,
  isParentLoggedIn,
  onLogoutAdmin,
  onLogoutParent
}: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About & Staff' },
    { id: 'academics', label: 'Academics' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'gallery', label: 'Visual Record' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact Us' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F7F2E9]/95 backdrop-blur-sm border-b border-[#1B2A4A]/15 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => { setActiveTab('home'); setIsOpen(false); }}
            id="brand-logo"
          >
            <div className="w-12 h-12 rounded-full bg-[#1B2A4A] flex items-center justify-center text-[#E8A33D] shadow-md">
              <School className="w-6 h-6" />
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl font-bold text-[#1B2A4A] block leading-tight">
                Thejus
              </span>
              <span className="font-sans text-[10px] tracking-[0.2em] text-[#8B2635] uppercase font-bold block">
                English Medium School
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`font-sans text-xs tracking-wider uppercase font-semibold transition-colors duration-200 border-b-2 py-1 ${
                  activeTab === link.id
                    ? 'border-[#835400] text-[#835400]'
                    : 'border-transparent text-[#1B2A4A]/70 hover:text-[#835400]'
                }`}
                id={`nav-${link.id}`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop Portals Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {isParentLoggedIn ? (
              <button
                onClick={() => { setActiveTab('parent-dashboard'); }}
                className="bg-[#835400] hover:bg-[#835400]/95 text-white text-xs font-semibold px-4 py-2 rounded shadow-sm font-sans uppercase tracking-wider transition-all"
                id="btn-parent-portal-dashboard"
              >
                My Parent Portal
              </button>
            ) : (
              <button
                onClick={onOpenParentPortal}
                className="border border-[#835400] hover:bg-[#835400]/5 text-[#835400] text-xs font-semibold px-4 py-2 rounded font-sans uppercase tracking-wider transition-all flex items-center gap-1.5"
                id="btn-parent-portal"
              >
                <LogIn className="w-3.5 h-3.5" />
                Parent Portal
              </button>
            )}

            {isAdminLoggedIn ? (
              <button
                onClick={() => { setActiveTab('admin-dashboard'); }}
                className="bg-[#1B2A4A] hover:bg-[#1B2A4A]/95 text-white text-xs font-semibold px-4 py-2 rounded shadow-sm font-sans uppercase tracking-wider transition-all"
                id="btn-admin-portal-dashboard"
              >
                Admin Panel
              </button>
            ) : (
              <button
                onClick={onOpenAdminPortal}
                className="border border-[#1B2A4A] hover:bg-[#1B2A4A]/5 text-[#1B2A4A] text-xs font-semibold px-4 py-2 rounded font-sans uppercase tracking-wider transition-all flex items-center gap-1.5"
                id="btn-admin-portal"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Staff Portal
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#1B2A4A] hover:text-[#835400] focus:outline-none"
              id="btn-mobile-menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#F7F2E9] border-t border-[#1B2A4A]/10 py-4 px-6 flex flex-col gap-3 shadow-inner">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => { setActiveTab(link.id); setIsOpen(false); }}
              className={`text-left font-sans text-sm font-semibold py-2 border-l-4 pl-3 uppercase tracking-wider ${
                activeTab === link.id
                  ? 'border-[#835400] text-[#835400] bg-[#835400]/5'
                  : 'border-transparent text-[#1B2A4A]/70 hover:text-[#835400]'
              }`}
              id={`mobile-nav-${link.id}`}
            >
              {link.label}
            </button>
          ))}
          <div className="h-px bg-[#1B2A4A]/10 my-2"></div>
          <div className="flex flex-col gap-2 pt-2">
            {isParentLoggedIn ? (
              <button
                onClick={() => { setActiveTab('parent-dashboard'); setIsOpen(false); }}
                className="w-full text-center bg-[#835400] text-white py-2.5 rounded font-sans text-xs font-semibold uppercase tracking-wider shadow-sm"
              >
                My Parent Portal
              </button>
            ) : (
              <button
                onClick={() => { onOpenParentPortal(); setIsOpen(false); }}
                className="w-full text-center border border-[#835400] text-[#835400] py-2.5 rounded font-sans text-xs font-semibold uppercase tracking-wider"
              >
                Parent Portal Log In
              </button>
            )}

            {isAdminLoggedIn ? (
              <button
                onClick={() => { setActiveTab('admin-dashboard'); setIsOpen(false); }}
                className="w-full text-center bg-[#1B2A4A] text-white py-2.5 rounded font-sans text-xs font-semibold uppercase tracking-wider shadow-sm"
              >
                Admin Panel
              </button>
            ) : (
              <button
                onClick={() => { onOpenAdminPortal(); setIsOpen(false); }}
                className="w-full text-center border border-[#1B2A4A] text-[#1B2A4A] py-2.5 rounded font-sans text-xs font-semibold uppercase tracking-wider"
              >
                Staff Portal Log In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
