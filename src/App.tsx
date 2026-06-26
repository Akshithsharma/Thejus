import React, { useState } from 'react';
import { 
  School, 
  LogIn, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Lock, 
  User, 
  X, 
  Check, 
  Award,
  BookOpen,
  ArrowRight,
  ShieldAlert,
  Loader2
} from 'lucide-react';
import Navbar from './components/Navbar';
import PublicWebsite from './pages/PublicWebsite';
import AdminPortal from './pages/AdminPortal';
import ParentPortal from './pages/ParentPortal';
import { Student, Fee, Notice, AdminUser } from './types';

export default function App() {
  // Navigation active state
  const [activeTab, setActiveTab] = useState<string>('home');

  // Portal Authentication states
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [parentStudent, setParentStudent] = useState<Student | null>(null);
  const [parentFees, setParentFees] = useState<Fee[]>([]);
  const [parentNotices, setParentNotices] = useState<Notice[]>([]);
  const [parentAttendance, setParentAttendance] = useState<any[]>([]);

  // Overlays visibility flags
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  const [showParentLoginModal, setShowParentLoginModal] = useState(false);

  // Admin login credential inputs
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminLoginLoading, setAdminLoginLoading] = useState(false);
  const [adminLoginError, setAdminLoginError] = useState('');

  // Parent login states
  const [parentPhone, setParentPhone] = useState('');
  const [parentPin, setParentPin] = useState('');
  const [parentLoginLoading, setParentLoginLoading] = useState(false);
  const [parentLoginError, setParentLoginError] = useState('');

  // Admin login submit handler
  const handleAdminLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminLoginLoading(true);
    setAdminLoginError('');

    try {
      const response = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: adminUsername, password: adminPassword })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setAdminUser(data.user);
        setShowAdminLoginModal(false);
        setActiveTab('admin-dashboard');
        // Clear forms
        setAdminUsername('');
        setAdminPassword('');
      } else {
        setAdminLoginError(data.message || 'Invalid admin credentials.');
      }
    } catch (err) {
      setAdminLoginError('Network connection error.');
    } finally {
      setAdminLoginLoading(false);
    }
  };

  // Parent login submit handler
  const handleParentLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setParentLoginLoading(true);
    setParentLoginError('');

    try {
      const response = await fetch('/api/auth/parent-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: parentPhone, password: parentPin })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setParentStudent(data.student);
        setParentFees(data.fees);
        setParentNotices(data.notices);
        setParentAttendance(data.attendance || []);
        setShowParentLoginModal(false);
        setActiveTab('parent-dashboard');
        // Clear forms
        setParentPhone('');
        setParentPin('');
      } else {
        setParentLoginError(data.message || 'Invalid phone or access PIN.');
      }
    } catch (err) {
      setParentLoginError('Network connection error.');
    } finally {
      setParentLoginLoading(false);
    }
  };

  // Logouts
  const handleAdminLogout = () => {
    setAdminUser(null);
    setActiveTab('home');
  };

  const handleParentLogout = () => {
    setParentStudent(null);
    setParentFees([]);
    setParentNotices([]);
    setParentAttendance([]);
    setActiveTab('home');
  };

  const handleParentLoginSuccessDirect = (student: Student, fees: Fee[], notices: Notice[], attendance: any[]) => {
    setParentStudent(student);
    setParentFees(fees);
    setParentNotices(notices);
    setParentAttendance(attendance || []);
    setActiveTab('parent-dashboard');
  };

  const isPublicPage = ![
    'admin-dashboard',
    'parent-dashboard'
  ].includes(activeTab);

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F2E9]">
      
      {/* 1. Navbar Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenParentPortal={() => { setShowParentLoginModal(true); setShowAdminLoginModal(false); }}
        onOpenAdminPortal={() => { setShowAdminLoginModal(true); setShowParentLoginModal(false); }}
        isAdminLoggedIn={!!adminUser}
        isParentLoggedIn={!!parentStudent}
        onLogoutAdmin={handleAdminLogout}
        onLogoutParent={handleParentLogout}
      />

      {/* 2. Main Page Render Core */}
      <div className="flex-grow">
        
        {/* Render Public Website sections */}
        {isPublicPage && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <PublicWebsite 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
              onOpenParentPortal={() => setShowParentLoginModal(true)}
            />
          </div>
        )}

        {/* Render Parent Portal Dashboard */}
        {activeTab === 'parent-dashboard' && (
          <ParentPortal
            onLoginSuccess={handleParentLoginSuccessDirect}
            student={parentStudent}
            fees={parentFees}
            notices={parentNotices}
            attendance={parentAttendance}
            onLogout={handleParentLogout}
          />
        )}

        {/* Render Admin Portal Panel */}
        {activeTab === 'admin-dashboard' && adminUser && (
          <AdminPortal
            user={adminUser}
            onLogout={handleAdminLogout}
          />
        )}

      </div>

      {/* 3. Global Scholastic Footer (Only shown on public pages) */}
      {isPublicPage && (
        <footer className="bg-white border-t border-[#1B2A4A]/15 py-12 px-4 sm:px-6 lg:px-8 mt-16 font-sans">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Column 1: School Identity */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1B2A4A] flex items-center justify-center text-[#E8A33D] shadow-sm">
                  <School className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-serif text-base font-bold text-[#1B2A4A] block">Thejus English</span>
                  <span className="text-[9px] tracking-[0.15em] text-[#8B2635] uppercase font-bold block">Medium School</span>
                </div>
              </div>
              <p className="text-xs text-[#1B2A4A]/70 leading-relaxed font-semibold">
                An institution of elite scholarly instruction preparing student cohorts for board metrics in Kerala.
              </p>
              <div className="pt-2 border-t border-dashed border-[#1B2A4A]/10 text-[10px] text-[#835400] font-black uppercase tracking-wider flex items-center gap-1">
                <Award className="w-4 h-4 shrink-0" /> CBSE Affiliation No. 930145
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="font-serif text-[#1B2A4A] font-bold text-sm mb-4">Scholastic Chapters</h4>
              <ul className="space-y-2 text-xs font-bold uppercase tracking-wider text-[#1B2A4A]/70">
                <li><button onClick={() => setActiveTab('home')} className="hover:text-[#835400]">Core Philosophy</button></li>
                <li><button onClick={() => setActiveTab('about')} className="hover:text-[#835400]">Faculty Registry</button></li>
                <li><button onClick={() => setActiveTab('academics')} className="hover:text-[#835400]">CBSE Syllabus</button></li>
                <li><button onClick={() => setActiveTab('facilities')} className="hover:text-[#835400]">Infrastructure</button></li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div>
              <h4 className="font-serif text-[#1B2A4A] font-bold text-sm mb-4">Official Register</h4>
              <ul className="space-y-2 text-xs font-semibold text-[#1B2A4A]/80">
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#8B2635] shrink-0 mt-0.5" />
                  <span>Scholar's Avenue, Kottayam, Kerala</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#8B2635] shrink-0" />
                  <span>+91 481 234 5678</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#8B2635] shrink-0" />
                  <span>admin@thejusschool.edu.in</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Portals Access */}
            <div className="space-y-4">
              <h4 className="font-serif text-[#1B2A4A] font-bold text-sm">Registry Access</h4>
              <p className="text-xs text-[#1B2A4A]/70 leading-relaxed font-semibold">
                Authorized families and personnel may access digital records ledger modules directly.
              </p>
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => setShowParentLoginModal(true)}
                  className="text-left w-full border border-[#835400]/40 bg-[#835400]/5 hover:bg-[#835400]/10 text-[#835400] text-xs font-bold uppercase tracking-wider px-3 py-2 rounded flex items-center justify-between"
                >
                  <span>Parent Portal Login</span>
                  <LogIn className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => setShowAdminLoginModal(true)}
                  className="text-left w-full border border-[#1B2A4A]/30 bg-[#1B2A4A]/5 hover:bg-[#1B2A4A]/10 text-[#1B2A4A] text-xs font-bold uppercase tracking-wider px-3 py-2 rounded flex items-center justify-between"
                >
                  <span>Staff Office Portal</span>
                  <ShieldAlert className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto border-t border-[#1B2A4A]/15 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] text-[#1B2A4A]/60 font-black uppercase tracking-wider">
            <span>© 1999-2026 Thejus English Medium School. All Rights Reserved.</span>
            <span className="mt-2 sm:mt-0">Verified Registry System • Kerala, India</span>
          </div>
        </footer>
      )}


      {/* 4. ADMIN LOGIN OVERLAY MODAL */}
      {showAdminLoginModal && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#F7F2E9] border border-[#1B2A4A]/25 rounded-lg p-6 sm:p-8 max-w-sm w-full shadow-2xl relative">
            <button 
              onClick={() => setShowAdminLoginModal(false)}
              className="absolute top-4 right-4 text-[#1B2A4A] hover:text-[#8B2635]"
              id="btn-close-admin-login"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center pb-4 border-b border-dashed border-[#1B2A4A]/15 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#1B2A4A] text-[#E8A33D] flex items-center justify-center mx-auto mb-2 shadow">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1B2A4A]">Staff Office Portal</h3>
              <p className="font-sans text-xs text-[#1B2A4A]/60 mt-0.5 uppercase tracking-widest font-black">Authorized personnel verification</p>
            </div>

            {adminLoginError && (
              <div className="p-2.5 bg-[#8B2635]/5 border border-[#8B2635]/25 rounded text-xs text-[#8B2635] font-semibold mb-4 text-center">
                {adminLoginError}
              </div>
            )}

            <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
              <div>
                <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Username *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#1B2A4A]/40 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    required
                    value={adminUsername}
                    onChange={e => setAdminUsername(e.target.value)}
                    className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded py-2 pl-9 pr-4 text-sm font-bold text-[#1B2A4A] outline-none"
                    placeholder="admin or teacher"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Password *</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#1B2A4A]/40 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="password" 
                    required
                    value={adminPassword}
                    onChange={e => setAdminPassword(e.target.value)}
                    className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded py-2 pl-9 pr-4 text-sm font-bold text-[#1B2A4A] outline-none"
                    placeholder="admin or teacher"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={adminLoginLoading}
                className="w-full bg-[#1B2A4A] hover:bg-[#1c2e50] text-[#E8A33D] font-sans text-xs uppercase tracking-wider font-bold py-3 rounded shadow flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                id="btn-admin-login-submit"
              >
                {adminLoginLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    Verify Access
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-4 pt-3 border-t border-[#1B2A4A]/10 text-center text-[10px] text-[#1B2A4A]/50 font-bold block leading-normal">
              Sign In Roles:<br/>
              Admin: username <strong className="text-[#835400]">admin</strong> / pass <strong className="text-[#835400]">admin</strong><br/>
              Teacher: username <strong className="text-[#835400]">teacher</strong> / pass <strong className="text-[#835400]">teacher</strong>
            </div>
          </div>
        </div>
      )}


      {/* 5. PARENT LOGIN OVERLAY MODAL */}
      {showParentLoginModal && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#F7F2E9] border border-[#1B2A4A]/25 rounded-lg p-6 sm:p-8 max-w-sm w-full shadow-2xl relative">
            <button 
              onClick={() => setShowParentLoginModal(false)}
              className="absolute top-4 right-4 text-[#1B2A4A] hover:text-[#8B2635]"
              id="btn-close-parent-login"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center pb-4 border-b border-dashed border-[#1B2A4A]/15 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#1B2A4A] text-[#E8A33D] flex items-center justify-center mx-auto mb-2 shadow">
                <School className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1B2A4A]">Parent Registry</h3>
              <p className="font-sans text-xs text-[#1B2A4A]/60 mt-0.5 uppercase tracking-widest font-black">Tuition & circular records access</p>
            </div>

            {parentLoginError && (
              <div className="p-2.5 bg-[#8B2635]/5 border border-[#8B2635]/25 rounded text-xs text-[#8B2635] font-semibold mb-4 text-center">
                {parentLoginError}
              </div>
            )}

            <form onSubmit={handleParentLoginSubmit} className="space-y-4">
              <div>
                <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Parent Phone Number *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#1B2A4A]/40 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="tel" 
                    required
                    value={parentPhone}
                    onChange={e => setParentPhone(e.target.value)}
                    className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded py-2 pl-9 pr-4 text-sm font-bold text-[#1B2A4A] outline-none"
                    placeholder="e.g. 9876543210"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Access PIN (Default: 123456) *</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#1B2A4A]/40 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="password" 
                    required
                    value={parentPin}
                    onChange={e => setParentPin(e.target.value)}
                    className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded py-2 pl-9 pr-4 text-sm font-bold text-[#1B2A4A] outline-none"
                    placeholder="PIN Code e.g. 123456"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={parentLoginLoading}
                className="w-full bg-[#1B2A4A] hover:bg-[#1c2e50] text-[#E8A33D] font-sans text-xs uppercase tracking-wider font-bold py-3 rounded shadow flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                id="btn-parent-login-submit"
              >
                {parentLoginLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Opening Ledger...
                  </>
                ) : (
                  <>
                    Open Portal
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-4 pt-3 border-t border-[#1B2A4A]/10 text-center text-[10px] text-[#1B2A4A]/50 font-bold block leading-normal">
              Registered Test accounts:<br/>
              Student 1: Phone <strong className="text-[#835400]">9876543210</strong> / PIN <strong className="text-[#835400]">123456</strong><br/>
              Student 2: Phone <strong className="text-[#835400]">9876543211</strong> / PIN <strong className="text-[#835400]">123456</strong>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
