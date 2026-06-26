import React, { useState } from 'react';
import { 
  Lock, 
  Phone, 
  Loader2, 
  User, 
  CreditCard, 
  AlertTriangle, 
  Check, 
  Bell, 
  Calendar, 
  LogOut, 
  BookOpen,
  ArrowRight,
  School,
  Sparkles,
  Award
} from 'lucide-react';
import { Student, Fee, Notice, Attendance } from '../types';

interface ParentPortalProps {
  onLoginSuccess: (student: Student, fees: Fee[], notices: Notice[], attendance: any[]) => void;
  student: Student | null;
  fees: Fee[];
  notices: Notice[];
  attendance: any[];
  onLogout: () => void;
}

export default function ParentPortal({
  onLoginSuccess,
  student,
  fees,
  notices,
  attendance = [],
  onLogout
}: ParentPortalProps) {
  // Login Form States
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !pin) return;
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/auth/parent-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password: pin })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        onLoginSuccess(data.student, data.fees, data.notices, data.attendance || []);
      } else {
        setErrorMessage(data.message || 'Invalid credentials.');
      }
    } catch (err: any) {
      setErrorMessage('Network connection failure. Please retry.');
    } finally {
      setIsLoading(false);
    }
  };

  // If not logged in, render the credential form
  if (!student) {
    return (
      <div className="pt-28 min-h-[85vh] flex items-center justify-center px-4 font-sans" id="parent-login-view">
        <div className="bg-[#fefcf9] border border-[#1B2A4A]/15 rounded-lg max-w-md w-full p-6 sm:p-8 shadow-md relative overflow-hidden">
          {/* Header design elements */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#835400]"></div>
          
          <div className="text-center pb-6 border-b border-dashed border-[#1B2A4A]/15 mb-6">
            <div className="w-12 h-12 rounded-full bg-[#1B2A4A] flex items-center justify-center text-[#E8A33D] mx-auto mb-3 shadow">
              <School className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#1B2A4A]">Parent Registry Portal</h2>
            <p className="font-sans text-xs text-[#1B2A4A]/60 mt-1 uppercase tracking-widest font-black">Official login to view tuition ledgers & circulars</p>
          </div>

          {errorMessage && (
            <div className="p-3 bg-[#8B2635]/5 border border-[#8B2635]/25 rounded text-xs text-[#8B2635] font-semibold mb-4 leading-relaxed">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Registered Parent Phone *</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#1B2A4A]/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="tel" 
                  required
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full bg-[#F7F2E9]/30 border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded py-2.5 pl-9 pr-4 text-sm font-bold text-[#1B2A4A] outline-none"
                  placeholder="e.g. 9876543210"
                />
              </div>
            </div>

            <div>
              <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Parent Access PIN (Default: 123456) *</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#1B2A4A]/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="password" 
                  required
                  value={pin}
                  onChange={e => setPin(e.target.value)}
                  className="w-full bg-[#F7F2E9]/30 border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded py-2.5 pl-9 pr-4 text-sm font-bold text-[#1B2A4A] outline-none"
                  placeholder="6-digit access PIN"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#1B2A4A] hover:bg-[#1c2e50] text-[#E8A33D] font-sans text-xs uppercase tracking-wider font-bold py-3.5 rounded shadow flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  Access Parent Dashboard
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 border-t border-[#1B2A4A]/10 pt-4 text-center">
            <span className="text-[10px] text-[#1B2A4A]/50 font-bold block">
              Tip: Test with Phone <span className="text-[#835400]">9876543210</span> and PIN <span className="text-[#835400]">123456</span>
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Calculate fees summations
  const pendingFees = fees.filter(f => f.status !== 'Paid');
  const outstandingSum = pendingFees.reduce((acc, f) => acc + f.amount, 0);

  // Calculate attendance rates
  const totalDays = attendance.length;
  const presents = attendance.filter(a => a.status === 'Present').length;
  const absents = attendance.filter(a => a.status === 'Absent').length;
  const lates = attendance.filter(a => a.status === 'Late').length;
  const rate = totalDays > 0 ? Math.round(((presents + lates) / totalDays) * 100) : 100;

  return (
    <div className="pt-24 min-h-screen px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 font-sans pb-16" id="parent-dashboard-view">
      
      {/* Top Welcome Profile Banner */}
      <div className="bg-white border border-[#1B2A4A]/15 rounded-lg p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#835400]"></div>
        
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#1B2A4A] text-white flex items-center justify-center">
            <User className="w-7 h-7" />
          </div>
          <div>
            <span className="font-sans text-[10px] font-black text-[#835400] uppercase tracking-widest block">Scholar Ward profile</span>
            <h2 className="font-serif text-2xl font-bold text-[#1B2A4A]">{student.name}</h2>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs text-[#1B2A4A]/70 font-semibold">
              <span>Roll Number: <strong className="font-mono">{student.roll_number}</strong></span>
              <span>•</span>
              <span>Grade {student.class_name} - Section {student.section}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <div className="bg-[#F7F2E9] border border-[#1B2A4A]/10 px-4 py-2.5 rounded text-xs font-semibold uppercase tracking-wider">
            <span className="text-[#1B2A4A]/60 block text-[9px] font-black">Parent Registered</span>
            <span className="text-[#1B2A4A] block">{student.parent_name}</span>
          </div>
          <button 
            onClick={onLogout}
            className="border border-[#8B2635]/30 hover:bg-[#8B2635]/5 text-[#8B2635] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded flex items-center gap-1.5 transition-all"
            id="btn-parent-logout"
          >
            <LogOut className="w-3.5 h-3.5" /> Log Out
          </button>
        </div>
      </div>

      {/* Main split: Tuition Ledger, Attendance Logs, & Notices Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Tuition billing ledger (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="border-b border-[#1B2A4A]/15 pb-2 flex justify-between items-end">
            <h3 className="font-serif text-xl font-bold text-[#1B2A4A] flex items-center gap-1.5">
              <CreditCard className="w-5 h-5 text-[#835400]" /> Tuition Fee Ledger Account
            </h3>
            {outstandingSum > 0 ? (
              <span className="text-xs bg-[#8B2635]/10 text-[#8B2635] px-2.5 py-1 rounded font-bold uppercase tracking-wide">
                Due Amount: ₹{outstandingSum.toLocaleString()}
              </span>
            ) : (
              <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-300 px-2.5 py-1 rounded font-bold uppercase tracking-wide">
                All Settled
              </span>
            )}
          </div>

          <div className="space-y-4">
            {fees.map(fee => (
              <div 
                key={fee.id} 
                className={`report-card p-5 rounded-lg relative overflow-hidden flex justify-between items-center ${
                  fee.status === 'Overdue' ? 'border-[#8B2635]/40 bg-[#8B2635]/5' : ''
                }`}
              >
                {/* Stamp visual representation */}
                <div className="absolute top-1/2 right-48 -translate-y-1/2 pointer-events-none opacity-40">
                  <span className={`inline-block px-4 py-1 rounded text-xl font-extrabold uppercase tracking-widest stamp-effect border-2 ${
                    fee.status === 'Paid' 
                      ? 'border-emerald-500 text-emerald-500' 
                      : fee.status === 'Overdue'
                      ? 'border-red-500 text-red-500 rotate-[-8deg]'
                      : 'border-[#835400] text-[#835400] rotate-[3deg]'
                  }`}>
                    {fee.status}
                  </span>
                </div>

                <div className="space-y-1 relative z-10">
                  <span className="text-[9px] font-black text-[#835400] uppercase tracking-widest block">Term billing details</span>
                  <h4 className="font-serif text-lg font-bold text-[#1B2A4A]">{fee.term} Tuition Fees</h4>
                  <p className="font-sans text-xs text-[#1B2A4A]/70 font-semibold">
                    Payment Due Date: <strong className="font-mono text-[#8B2635]">{fee.due_date}</strong>
                  </p>
                  {fee.status === 'Paid' && fee.paid_date && (
                    <p className="text-[10px] text-emerald-700 font-bold">
                      Settled on {new Date(fee.paid_date).toLocaleDateString()}
                    </p>
                  )}
                </div>

                <div className="text-right relative z-10">
                  <span className="font-serif text-2xl font-bold text-[#1B2A4A] block font-mono">₹{fee.amount.toLocaleString()}</span>
                  <span className={`inline-block text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded mt-1.5 border ${
                    fee.status === 'Paid' 
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-700' 
                      : fee.status === 'Overdue'
                      ? 'bg-red-50 border-red-300 text-red-700'
                      : 'bg-[#835400]/10 border-[#835400]/20 text-[#835400]'
                  }`}>
                    {fee.status}
                  </span>
                </div>
              </div>
            ))}
            
            {fees.length === 0 && (
              <div className="p-8 text-center bg-white border border-dashed border-[#1B2A4A]/15 rounded text-[#1B2A4A]/50 font-semibold">
                No active tuition ledger records assigned to this ward student ID.
              </div>
            )}
          </div>
        </div>

        {/* Attendance Ledger Widget (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="border-b border-[#1B2A4A]/15 pb-2">
            <h3 className="font-serif text-xl font-bold text-[#1B2A4A] flex items-center gap-1.5">
              <Calendar className="w-5 h-5 text-[#835400]" /> Attendance Ledger
            </h3>
          </div>

          <div className="bg-white border border-[#1B2A4A]/12 p-5 rounded-lg shadow-sm space-y-4">
            {/* Rates banner */}
            <div className="bg-[#F7F2E9] rounded-lg p-4 border border-[#1B2A4A]/10 text-center">
              <span className="text-[9px] font-black text-[#1B2A4A]/60 uppercase tracking-widest block mb-1">Scholar Attendance Rate</span>
              <span className="font-serif text-3xl font-extrabold text-[#1b4332]">{rate}%</span>
              <div className="flex justify-center gap-3 mt-2 text-[10px] uppercase font-bold text-[#1B2A4A]/80">
                <span className="text-[#1b4332]">{presents} Present</span>
                <span className="text-[#8B2635]">{absents} Absent</span>
                <span className="text-[#835400]">{lates} Late</span>
              </div>
            </div>

            {/* Attendance checklist flow */}
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {attendance.map(log => (
                <div key={log.id} className="border-b border-[#1B2A4A]/10 pb-2.5 last:border-0 last:pb-0">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs font-bold text-[#1B2A4A]">{log.date}</span>
                    <span className={`px-2 py-0.5 rounded text-[8px] uppercase font-black tracking-wide border ${
                      log.status === 'Present'
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                        : log.status === 'Absent'
                          ? 'bg-red-50 border-red-300 text-red-700'
                          : 'bg-amber-50 border-amber-300 text-amber-700'
                    }`}>
                      {log.status}
                    </span>
                  </div>
                  {log.remarks && (
                    <p className="text-[10px] text-[#1c2333]/70 italic mt-1 bg-[#F7F2E9]/40 p-1.5 rounded border border-[#1B2A4A]/5">
                      Comment: {log.remarks}
                    </p>
                  )}
                </div>
              ))}

              {attendance.length === 0 && (
                <div className="p-6 text-center text-[#1B2A4A]/50 text-xs font-semibold leading-relaxed">
                  No registered attendance logs compiled for this ward yet.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Notices Board circulars (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="border-b border-[#1B2A4A]/15 pb-2">
            <h3 className="font-serif text-xl font-bold text-[#1B2A4A] flex items-center gap-1.5">
              <Bell className="w-5 h-5 text-[#8B2635]" /> Circular Notices
            </h3>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
            {notices.map(notice => (
              <div key={notice.id} className="bg-white border border-[#1B2A4A]/12 p-5 rounded-lg shadow-sm space-y-2 relative">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-mono font-bold text-[#1B2A4A]/60">{new Date(notice.created_at || '').toLocaleDateString()}</span>
                  <span className="text-[8px] font-black text-[#835400] uppercase tracking-widest border border-[#835400]/30 px-1.5 py-0.5 rounded">
                    {notice.target_audience}
                  </span>
                </div>
                <h4 className="font-serif text-base font-bold text-[#1B2A4A] leading-tight">{notice.title}</h4>
                <p className="font-sans text-xs text-[#1B2A4A]/80 leading-relaxed font-semibold whitespace-pre-wrap">{notice.content}</p>
              </div>
            ))}

            {notices.length === 0 && (
              <div className="p-8 text-center bg-white border border-dashed border-[#1B2A4A]/15 rounded text-[#1B2A4A]/50 font-semibold">
                No active notice circulars published currently.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
