import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { 
  Users, 
  CreditCard, 
  AlertTriangle, 
  Send, 
  Search, 
  Plus, 
  Trash2, 
  Edit3, 
  Download, 
  Sparkles, 
  Check, 
  AlertCircle,
  FileText,
  Mail,
  Loader2,
  Filter,
  CheckCircle,
  Megaphone,
  BookOpen,
  X,
  Calendar,
  Clock,
  ClipboardList,
  FileSpreadsheet,
  Activity,
  CheckSquare
} from 'lucide-react';
import { Student, Fee, Broadcast, Notice, AdminUser, Attendance } from '../types';

interface AdminPortalProps {
  user: AdminUser;
  onLogout: () => void;
}

export default function AdminPortal({ user, onLogout }: AdminPortalProps) {
  // Navigation tabs for Admin Portal - dynamic based on user role
  const [activeSubTab, setActiveSubTab] = useState<'dashboard' | 'students' | 'attendance' | 'fees' | 'broadcast' | 'notices'>(
    user.role === 'Teacher' ? 'students' : 'dashboard'
  );

  // Schema configuration status from backend
  const [dbStatus, setDbStatus] = useState<any>(null);

  // Core Data Lists
  const [students, setStudents] = useState<Student[]>([]);
  const [fees, setFees] = useState<Fee[]>([]);
  const [broadcasts, setBroadcasts] = useState<Broadcast[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);

  // --- Attendance States ---
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [attendanceTab, setAttendanceTab] = useState<'roll-call' | 'reports'>('roll-call');
  const [attendanceDate, setAttendanceDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [attendanceClass, setAttendanceClass] = useState<string>('10');
  const [attendanceSection, setAttendanceSection] = useState<string>('A');
  const [rollCall, setRollCall] = useState<Record<string, { status: 'Present' | 'Absent' | 'Late'; remarks: string }>>({});

  // Reports Filters
  const [reportStartDate, setReportStartDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return d.toISOString().split('T')[0];
  });
  const [reportEndDate, setReportEndDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [reportClass, setReportClass] = useState<string>('All');
  const [reportSection, setReportSection] = useState<string>('All');
  const [reportStudentQuery, setReportStudentQuery] = useState<string>('');

  // Selection states
  const [selectedClass, setSelectedClass] = useState<string>('All Classes');
  const [selectedSection, setSelectedSection] = useState<string>('All');
  const [selectedFeeStatus, setSelectedFeeStatus] = useState<string>('All Status');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Loading states
  const [isActionLoading, setIsActionLoading] = useState<boolean>(false);
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string>('');

  // Modals & New Form States
  const [showAddStudentModal, setShowAddStudentModal] = useState<boolean>(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [newStudentForm, setNewStudentForm] = useState<Partial<Student>>({
    roll_number: '',
    name: '',
    parent_name: '',
    parent_phone: '',
    parent_email: '',
    class_name: '10',
    section: 'A',
    status: 'Confirmed',
    parent_pin: '123456'
  });

  // Bulk Import state
  const [bulkCsvText, setBulkImportText] = useState<string>('');
  const [bulkPreview, setBulkPreview] = useState<any[]>([]);
  const [showBulkImport, setShowBulkImport] = useState<boolean>(false);

  // Fee templates & structures batch creation state
  const [showBatchFeeModal, setShowBatchFeeModal] = useState<boolean>(false);
  const [batchFeeForm, setBatchFeeForm] = useState({
    class_name: '10',
    term: 'Term 2' as const,
    amount: 15000,
    due_date: '2024-01-10'
  });

  // Broadcast Messaging Composer State
  const [broadcastForm, setBroadcastForm] = useState({
    recipient_group: 'all',
    subject: '',
    content: ''
  });
  const [broadcastResult, setBroadcastResult] = useState<any>(null);

  // Notice board form state
  const [showNoticeModal, setShowNoticeModal] = useState<boolean>(false);
  const [editingNotice, setEditingNotice] = useState<Notice | null>(null);
  const [noticeForm, setNoticeForm] = useState<Partial<Notice>>({
    title: '',
    content: '',
    target_audience: 'All Parents',
    status: 'Published'
  });

  // Load status and lists initially
  useEffect(() => {
    fetchStatus();
    loadAllData();
  }, []);

  // Sync roll-call checklist based on selected parameters
  useEffect(() => {
    const matchingStudents = students.filter(
      s => s.class_name === attendanceClass && s.section === attendanceSection
    );
    
    const newRollCall: Record<string, { status: 'Present' | 'Absent' | 'Late'; remarks: string }> = {};
    
    matchingStudents.forEach(student => {
      const existing = attendances.find(
        att => att.student_id === student.id && att.date === attendanceDate
      );
      
      if (existing) {
        newRollCall[student.id!] = {
          status: existing.status,
          remarks: existing.remarks || ''
        };
      } else {
        newRollCall[student.id!] = {
          status: 'Present',
          remarks: ''
        };
      }
    });
    
    setRollCall(newRollCall);
  }, [attendanceDate, attendanceClass, attendanceSection, students, attendances]);

  const fetchStatus = async () => {
    try {
      const response = await fetch('/api/status');
      const data = await response.json();
      setDbStatus(data);
    } catch (e) {
      console.error('Failed to get schema status', e);
    }
  };

  const loadAllData = async () => {
    try {
      const [resS, resF, resB, resN, resA] = await Promise.all([
        fetch('/api/students'),
        fetch('/api/fees'),
        fetch('/api/broadcasts'),
        fetch('/api/notices'),
        fetch('/api/attendance')
      ]);

      const [dataS, dataF, dataB, dataN, dataA] = await Promise.all([
        resS.json(),
        resF.json(),
        resB.json(),
        resN.json(),
        resA.json()
      ]);

      if (Array.isArray(dataS)) setStudents(dataS);
      if (Array.isArray(dataF)) setFees(dataF);
      if (Array.isArray(dataB)) setBroadcasts(dataB);
      if (Array.isArray(dataN)) setNotices(dataN);
      if (Array.isArray(dataA)) setAttendances(dataA);
    } catch (e) {
      console.error('Failed to fetch roster records', e);
    }
  };

  // Helper trigger for action notifications
  const triggerSuccessAlert = (msg: string) => {
    setActionSuccessMessage(msg);
    setTimeout(() => {
      setActionSuccessMessage('');
    }, 4000);
  };

  // Attendance Action
  const handleSaveAttendance = async () => {
    setIsActionLoading(true);
    try {
      const recordsToSave = Object.entries(rollCall).map(([studentId, info]: [string, any]) => {
        return {
          student_id: studentId,
          class_name: attendanceClass,
          section: attendanceSection,
          date: attendanceDate,
          status: info.status,
          remarks: info.remarks
        };
      });

      const response = await fetch('/api/attendance/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ records: recordsToSave })
      });

      const result = await response.json();
      if (response.ok && result.success) {
        triggerSuccessAlert(`Attendance registry saved successfully for Class ${attendanceClass}-${attendanceSection} on ${attendanceDate}.`);
        // Reload all logs
        const resA = await fetch('/api/attendance');
        const dataA = await resA.json();
        if (Array.isArray(dataA)) setAttendances(dataA);
      } else {
        alert(result.message || 'Failed to save attendance records.');
      }
    } catch (e) {
      console.error('Error saving attendance registry:', e);
      alert('Network error saving attendance registry.');
    } finally {
      setIsActionLoading(false);
    }
  };

  // Student Actions
  const handleSaveStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsActionLoading(true);
    try {
      let response;
      if (editingStudent) {
        response = await fetch(`/api/students/${editingStudent.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newStudentForm)
        });
      } else {
        response = await fetch('/api/students', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newStudentForm)
        });
      }

      if (response.ok) {
        triggerSuccessAlert(editingStudent ? 'Student details updated.' : 'Student registered and Term 2 Fees generated.');
        setShowAddStudentModal(false);
        setEditingStudent(null);
        setNewStudentForm({
          roll_number: '',
          name: '',
          parent_name: '',
          parent_phone: '',
          parent_email: '',
          class_name: '10',
          section: 'A',
          status: 'Confirmed',
          parent_pin: '123456'
        });
        loadAllData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleEditStudentClick = (student: Student) => {
    setEditingStudent(student);
    setNewStudentForm(student);
    setShowAddStudentModal(true);
  };

  const handleDeleteStudent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this student and their corresponding fee history? This action is irreversible.')) return;
    try {
      const response = await fetch(`/api/students/${id}`, { method: 'DELETE' });
      if (response.ok) {
        triggerSuccessAlert('Student record permanently deleted.');
        loadAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Bulk Import handler
  const handleBulkImportParse = () => {
    if (!bulkCsvText.trim()) return;
    Papa.parse(bulkCsvText, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setBulkPreview(results.data);
      }
    });
  };

  const handleBulkImportSubmit = async () => {
    if (bulkPreview.length === 0) return;
    setIsActionLoading(true);
    try {
      const response = await fetch('/api/students/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ students: bulkPreview })
      });
      if (response.ok) {
        const resData = await response.json();
        triggerSuccessAlert(`Bulk import completed successfully. ${resData.count} students registered.`);
        setShowBulkImport(false);
        setBulkImportText('');
        setBulkPreview([]);
        loadAllData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsActionLoading(false);
    }
  };

  // Fee Structure & Billing Actions
  const handleCreateBatchFee = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsActionLoading(true);
    try {
      const response = await fetch('/api/fees/batch-create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(batchFeeForm)
      });
      if (response.ok) {
        const resData = await response.json();
        triggerSuccessAlert(`Batch fees structure applied. Generated ${resData.count} records for Class ${batchFeeForm.class_name}.`);
        setShowBatchFeeModal(false);
        loadAllData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleMarkAsPaid = async (id: string) => {
    try {
      const response = await fetch(`/api/fees/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Paid', paid_date: new Date().toISOString() })
      });
      if (response.ok) {
        triggerSuccessAlert('Record marked as Paid. Receipt structure archived.');
        loadAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkAsOverdue = async (id: string) => {
    try {
      const response = await fetch(`/api/fees/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Overdue' })
      });
      if (response.ok) {
        triggerSuccessAlert('Fee record status set to Overdue.');
        loadAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Parent Broadcast Dispatch
  const handleSendBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastForm.subject || !broadcastForm.content) return;
    setIsActionLoading(true);
    setBroadcastResult(null);
    try {
      const response = await fetch('/api/broadcasts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(broadcastForm)
      });
      if (response.ok) {
        const resData = await response.json();
        setBroadcastResult(resData);
        triggerSuccessAlert('Broadcast transmission completed.');
        setBroadcastForm({ recipient_group: 'all', subject: '', content: '' });
        loadAllData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleApplyTemplate = (subject: string, content: string) => {
    setBroadcastForm({
      ...broadcastForm,
      subject,
      content
    });
  };

  // Notice Actions
  const handleSaveNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsActionLoading(true);
    try {
      let response;
      if (editingNotice) {
        response = await fetch(`/api/notices/${editingNotice.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(noticeForm)
        });
      } else {
        response = await fetch('/api/notices', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(noticeForm)
        });
      }

      if (response.ok) {
        triggerSuccessAlert(editingNotice ? 'Circular notice updated.' : 'Notice published to Parent feed.');
        setShowNoticeModal(false);
        setEditingNotice(null);
        setNoticeForm({
          title: '',
          content: '',
          target_audience: 'All Parents',
          status: 'Published'
        });
        loadAllData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleEditNoticeClick = (notice: Notice) => {
    setEditingNotice(notice);
    setNoticeForm(notice);
    setShowNoticeModal(true);
  };

  const handleDeleteNotice = async (id: string) => {
    if (!confirm('Delete this notice circular permanently?')) return;
    try {
      const response = await fetch(`/api/notices/${id}`, { method: 'DELETE' });
      if (response.ok) {
        triggerSuccessAlert('Circular notice deleted.');
        loadAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };


  // Filtering Logic
  const filteredStudents = students.filter(student => {
    const matchesClass = selectedClass === 'All Classes' || student.class_name === selectedClass;
    const matchesSection = selectedSection === 'All' || student.section === selectedSection;
    const matchesSearch = searchQuery === '' || 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.roll_number.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesClass && matchesSection && matchesSearch;
  });

  const filteredFees = fees.filter(fee => {
    const matchesClass = selectedClass === 'All Classes' || fee.student_name?.toLowerCase().includes(`class ${selectedClass.toLowerCase()}`) || true; // simple filter helper
    const matchesStatus = selectedFeeStatus === 'All Status' || fee.status === selectedFeeStatus;
    const matchesSearch = searchQuery === '' || 
      fee.student_name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
      fee.student_roll?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Calculate Statistical Summaries
  const totalStudentsCount = students.length;
  const overdueFeesSum = fees.filter(f => f.status === 'Overdue').reduce((acc, f) => acc + f.amount, 0);
  const paidFeesSum = fees.filter(f => f.status === 'Paid').reduce((acc, f) => acc + f.amount, 0);
  const totalBroadcastsSent = broadcasts.length;

  return (
    <div className="flex min-h-screen bg-[#F7F2E9] text-[#1c2333]">
      
      {/* SideNavBar Menu */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-[#1B2A4A]/15 py-8 px-6 flex flex-col justify-between shadow-sm z-30">
        <div>
          {/* Header */}
          <div className="mb-8 border-b border-[#1B2A4A]/10 pb-4">
            <span className="font-serif text-lg font-bold text-[#1B2A4A] block">Thejus School</span>
            <span className="text-[10px] tracking-widest text-[#8B2635] uppercase font-bold">Admin Portal</span>
            <div className="mt-4 p-2 bg-[#F7F2E9] rounded text-xs border border-[#1B2A4A]/10 font-semibold">
              <span className="text-[#1B2A4A]/60 block">Acting Role:</span>
              <span className="text-[#1B2A4A] block truncate">{user.name}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2">
            {(user.role === 'Teacher' ? [
              { id: 'students', label: 'Student List', icon: <Users className="w-4 h-4" /> },
              { id: 'attendance', label: 'Attendance Roll', icon: <ClipboardList className="w-4 h-4" /> }
            ] : [
              { id: 'dashboard', label: 'Dashboard', icon: <Megaphone className="w-4 h-4" /> },
              { id: 'students', label: 'Student List', icon: <Users className="w-4 h-4" /> },
              { id: 'attendance', label: 'Attendance Roll', icon: <ClipboardList className="w-4 h-4" /> },
              { id: 'fees', label: 'Fee Ledger', icon: <CreditCard className="w-4 h-4" /> },
              { id: 'broadcast', label: 'Broadcast Message', icon: <Send className="w-4 h-4" /> },
              { id: 'notices', label: 'Notice Board circulars', icon: <FileText className="w-4 h-4" /> }
            ]).map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveSubTab(tab.id as any); setBroadcastResult(null); }}
                className={`flex items-center gap-2.5 px-4 py-3 rounded text-xs uppercase tracking-wider font-bold transition-all border-l-4 ${
                  activeSubTab === tab.id
                    ? 'bg-[#1B2A4A]/5 border-[#835400] text-[#1B2A4A]'
                    : 'border-transparent text-[#1B2A4A]/70 hover:bg-[#1B2A4A]/5'
                }`}
                id={`subtab-${tab.id}`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Footer actions */}
        <div className="border-t border-[#1B2A4A]/10 pt-4 flex flex-col gap-2">
          {user.role !== 'Teacher' && (
            <button 
              onClick={() => setActiveSubTab('dashboard')}
              className="text-left px-4 py-2 hover:bg-[#1B2A4A]/5 text-xs text-[#1B2A4A]/70 font-semibold uppercase tracking-wider rounded"
            >
              System Status
            </button>
          )}
          <button 
            onClick={onLogout}
            className="w-full text-center bg-[#8B2635] text-white hover:bg-[#8B2635]/95 text-xs font-bold uppercase tracking-wider py-2.5 rounded shadow-sm"
            id="btn-admin-logout"
          >
            Log Out Portal
          </button>
        </div>
      </aside>

      {/* Main Content Space */}
      <main className="ml-64 flex-grow p-6 sm:p-10 max-w-7xl">
        
        {/* Banner Action Success alert */}
        {actionSuccessMessage && (
          <div className="fixed top-24 right-8 bg-[#1B2A4A] border-l-4 border-[#E8A33D] text-[#F7F2E9] px-6 py-4 rounded shadow-2xl z-[80] flex items-center gap-3 font-sans font-bold text-sm tracking-wide">
            <CheckCircle className="w-5 h-5 text-[#E8A33D]" />
            {actionSuccessMessage}
          </div>
        )}

        {/* 1. DASHBOARD TAB */}
        {activeSubTab === 'dashboard' && (
          <div id="admin-dashboard-tab" className="space-y-8">
            {/* Header info */}
            <div className="border-b border-[#1B2A4A]/15 pb-4">
              <h2 className="font-serif text-3xl font-extrabold text-[#1B2A4A]">Daily Academic Overview</h2>
              <p className="font-sans text-xs text-[#1B2A4A]/60 mt-1 uppercase tracking-widest font-bold">Thejus English Medium School Register Index</p>
            </div>

            {/* Supabase Status Alert Card */}
            {dbStatus && (
              <div className={`p-4 border rounded flex items-center justify-between gap-4 font-sans text-xs font-semibold tracking-wide ${
                dbStatus.usingFallback 
                  ? 'bg-[#835400]/5 border-[#835400]/20 text-[#835400]' 
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
              }`}>
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <div>
                    <span className="block font-bold">
                      {dbStatus.usingFallback 
                        ? 'Operational in local persistent mode. Supabase environment secrets not loaded.' 
                        : 'Supabase real-time database connected! Synchronized with external Postgres & Auth.'}
                    </span>
                    <span className="block opacity-75 font-medium mt-0.5">
                      {dbStatus.usingFallback 
                        ? 'To configure external Supabase: add SUPABASE_URL and SUPABASE_ANON_KEY in your platform Secrets panel.' 
                        : `Host URL: ${dbStatus.supabaseUrl}`}
                    </span>
                  </div>
                </div>
                {dbStatus.usingFallback && (
                  <button 
                    onClick={() => {
                      alert(dbStatus.sqlSchema);
                    }}
                    className="bg-[#835400] text-white hover:bg-[#835400]/95 px-3 py-1.5 rounded text-[10px] uppercase font-bold shrink-0 tracking-wider shadow-sm"
                  >
                    View Setup SQL
                  </button>
                )}
              </div>
            )}

            {/* Stat Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="report-card p-6 rounded-lg relative overflow-hidden">
                <span className="font-sans text-[10px] font-black text-[#1B2A4A]/60 uppercase tracking-widest block mb-2">Total Students</span>
                <span className="font-serif text-4xl font-extrabold text-[#1B2A4A] block font-mono">{totalStudentsCount}</span>
                <div className="absolute top-2 right-2 w-8 h-8 rounded-full border border-[#1B2A4A]/10 text-[#1B2A4A]/40 flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
              </div>

              <div className="report-card p-6 rounded-lg relative overflow-hidden">
                <span className="font-sans text-[10px] font-black text-[#835400] uppercase tracking-widest block mb-2">Fees Collected</span>
                <span className="font-serif text-3xl font-extrabold text-[#1B2A4A] block font-mono">₹{paidFeesSum.toLocaleString()}</span>
                <div className="absolute top-2 right-2 w-8 h-8 rounded-full border border-[#835400]/15 text-[#835400]/60 flex items-center justify-center">
                  <CreditCard className="w-4 h-4" />
                </div>
              </div>

              <div className="report-card p-6 rounded-lg relative overflow-hidden">
                <span className="font-sans text-[10px] font-black text-[#8B2635] uppercase tracking-widest block mb-2">Outstanding Fees</span>
                <span className="font-serif text-3xl font-extrabold text-[#8B2635] block font-mono">₹{overdueFeesSum.toLocaleString()}</span>
                <div className="absolute top-2 right-2 w-8 h-8 rounded-full border border-[#8B2635]/15 text-[#8B2635]/60 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </div>
              </div>

              <div className="report-card p-6 rounded-lg relative overflow-hidden">
                <span className="font-sans text-[10px] font-black text-[#1B2A4A]/60 uppercase tracking-widest block mb-2">Circulars Sent</span>
                <span className="font-serif text-4xl font-extrabold text-[#1B2A4A] block font-mono">{totalBroadcastsSent}</span>
                <div className="absolute top-2 right-2 w-8 h-8 rounded-full border border-[#1B2A4A]/10 text-[#1B2A4A]/40 flex items-center justify-center">
                  <Send className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Bottom Row split: Recent students & notices summary */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Recent student roster (8 cols) */}
              <div className="lg:col-span-8 bg-white border border-[#1B2A4A]/15 rounded-lg shadow-sm overflow-hidden flex flex-col justify-between">
                <div className="p-4 border-b border-dashed border-[#1B2A4A]/15 flex justify-between items-center bg-[#F7F2E9]/10">
                  <h3 className="font-serif text-lg font-bold text-[#1B2A4A]">Recent Roster Entries</h3>
                  <button 
                    onClick={() => setActiveSubTab('students')}
                    className="text-xs font-bold text-[#835400] uppercase tracking-wider hover:underline"
                  >
                    Manage Roster
                  </button>
                </div>
                
                <div className="overflow-x-auto flex-grow">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F7F2E9]/40 border-b border-[#1B2A4A]/15 font-sans text-[10px] text-[#1B2A4A]/60 uppercase tracking-wider font-bold">
                        <th className="p-4 w-28">Roll No</th>
                        <th className="p-4">Student Name</th>
                        <th className="p-4 w-32">Class &amp; Sec</th>
                        <th className="p-4 w-28 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="font-sans text-xs text-[#1B2A4A]/80 leading-relaxed font-semibold">
                      {students.slice(0, 4).map(s => (
                        <tr key={s.id} className="border-b border-[#1B2A4A]/10 hover:bg-[#F7F2E9]/20 transition-colors">
                          <td className="p-4 font-mono font-bold text-[#1B2A4A]">{s.roll_number}</td>
                          <td className="p-4 text-sm font-bold text-[#1B2A4A]">{s.name}</td>
                          <td className="p-4">Grade {s.class_name} - {s.section}</td>
                          <td className="p-4 text-center">
                            <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                              s.status === 'Confirmed' 
                                ? 'bg-[#1B2A4A]/5 border border-[#1B2A4A]/10 text-[#1B2A4A]' 
                                : 'bg-[#8B2635]/5 border border-[#8B2635]/10 text-[#8B2635]'
                            }`}>
                              {s.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Sidebar Active Notice Feed (4 cols) */}
              <div className="lg:col-span-4 bg-white border border-[#1B2A4A]/15 rounded-lg shadow-sm p-4 sm:p-6 space-y-4">
                <div className="border-b border-dashed border-[#1B2A4A]/15 pb-2 flex justify-between items-center">
                  <h3 className="font-serif text-lg font-bold text-[#1B2A4A]">Notice Feed</h3>
                  <button 
                    onClick={() => setActiveSubTab('notices')}
                    className="text-xs font-bold text-[#835400] uppercase hover:underline"
                  >
                    Editor
                  </button>
                </div>
                
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                  {notices.slice(0, 3).map(n => (
                    <div key={n.id} className="border-b border-[#1B2A4A]/10 pb-2">
                      <span className="text-[9px] font-black text-[#835400] uppercase tracking-wider block">{n.target_audience}</span>
                      <h4 className="font-serif text-sm font-bold text-[#1B2A4A] mt-0.5 leading-tight">{n.title}</h4>
                      <p className="font-sans text-xs text-[#1B2A4A]/70 line-clamp-2 mt-1 leading-relaxed font-medium">{n.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- ATTENDANCE CONTROL ROOM --- */}
        {activeSubTab === 'attendance' && (
          <div id="admin-attendance-tab" className="space-y-8">
            <div className="border-b border-[#1B2A4A]/15 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
              <div>
                <h2 className="font-serif text-3xl font-extrabold text-[#1B2A4A]">Attendance Control Room</h2>
                <p className="font-sans text-xs text-[#1B2A4A]/60 mt-1 uppercase tracking-widest font-bold">Mark daily class registries, view student history logs, and generate metrics</p>
              </div>
              
              {/* Internal Tab Bar */}
              <div className="flex bg-[#1B2A4A]/5 p-1 rounded-lg border border-[#1B2A4A]/10">
                <button
                  onClick={() => setAttendanceTab('roll-call')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs uppercase tracking-wider font-bold transition-all ${
                    attendanceTab === 'roll-call'
                      ? 'bg-white text-[#1B2A4A] shadow-sm'
                      : 'text-[#1B2A4A]/70 hover:text-[#1B2A4A]'
                  }`}
                >
                  <CheckSquare className="w-4 h-4" />
                  Roll-Call Registry
                </button>
                <button
                  onClick={() => setAttendanceTab('reports')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs uppercase tracking-wider font-bold transition-all ${
                    attendanceTab === 'reports'
                      ? 'bg-white text-[#1B2A4A] shadow-sm'
                      : 'text-[#1B2A4A]/70 hover:text-[#1B2A4A]'
                  }`}
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  History & Reports
                </button>
              </div>
            </div>

            {/* SubTab 1: Roll-Call Registry Form */}
            {attendanceTab === 'roll-call' && (
              <div className="space-y-6">
                {/* Search / Config Row */}
                <div className="bg-white p-6 rounded-lg border border-[#1B2A4A]/15 shadow-sm">
                  <h3 className="font-serif text-lg font-bold text-[#1B2A4A] mb-4 border-b border-[#1B2A4A]/10 pb-2">
                    Class Registry Setup
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-[#1B2A4A]/70 mb-1.5">Date of Attendance</label>
                      <input
                        type="date"
                        value={attendanceDate}
                        onChange={(e) => setAttendanceDate(e.target.value)}
                        className="w-full bg-[#F7F2E9] border border-[#1B2A4A]/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#835400]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-[#1B2A4A]/70 mb-1.5">Target Grade/Class</label>
                      <select
                        value={attendanceClass}
                        onChange={(e) => setAttendanceClass(e.target.value)}
                        className="w-full bg-[#F7F2E9] border border-[#1B2A4A]/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#835400]"
                      >
                        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].map(cls => (
                          <option key={cls} value={cls}>Class {cls}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-[#1B2A4A]/70 mb-1.5">Section Division</label>
                      <select
                        value={attendanceSection}
                        onChange={(e) => setAttendanceSection(e.target.value)}
                        className="w-full bg-[#F7F2E9] border border-[#1B2A4A]/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#835400]"
                      >
                        {['A', 'B', 'C', 'D'].map(sec => (
                          <option key={sec} value={sec}>Section {sec}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-end">
                      <div className="text-xs text-[#1B2A4A]/70 bg-[#F7F2E9] border border-[#1B2A4A]/10 p-2.5 rounded w-full text-center">
                        Active Students in Division:{' '}
                        <span className="font-bold text-[#1B2A4A]">
                          {students.filter(s => s.class_name === attendanceClass && s.section === attendanceSection).length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Roll Call Checklist */}
                <div className="bg-white rounded-lg border border-[#1B2A4A]/15 shadow-sm overflow-hidden">
                  <div className="bg-[#1B2A4A] px-6 py-4 text-white flex justify-between items-center">
                    <div>
                      <h4 className="font-serif text-md font-bold">Daily Roll-Call Registry</h4>
                      <p className="text-[10px] text-white/70 uppercase tracking-widest font-bold mt-0.5">
                        Class {attendanceClass}-{attendanceSection} • {attendanceDate}
                      </p>
                    </div>
                    <span className="bg-[#E8A33D] text-[#1B2A4A] text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded">
                      Report-Card System
                    </span>
                  </div>

                  <div className="divide-y divide-[#1B2A4A]/10">
                    {students.filter(s => s.class_name === attendanceClass && s.section === attendanceSection).length === 0 ? (
                      <div className="p-12 text-center">
                        <ClipboardList className="w-12 h-12 text-[#1B2A4A]/25 mx-auto mb-3" />
                        <h5 className="font-serif text-lg font-bold text-[#1B2A4A]">No Students Registered</h5>
                        <p className="font-sans text-xs text-[#1B2A4A]/60 max-w-sm mx-auto mt-1">
                          No registry profiles match Class {attendanceClass}-{attendanceSection}. Add students first under the Student Roster Master tab.
                        </p>
                      </div>
                    ) : (
                      students
                        .filter(s => s.class_name === attendanceClass && s.section === attendanceSection)
                        .map((student, idx) => {
                          const current = rollCall[student.id!] || { status: 'Present', remarks: '' };
                          return (
                            <div key={student.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F7F2E9]/20 transition-colors">
                              <div className="flex items-start gap-4">
                                <span className="font-mono text-xs text-[#1B2A4A]/50 bg-[#1B2A4A]/5 py-1 px-2 rounded font-bold">
                                  {idx + 1}
                                </span>
                                <div>
                                  <span className="font-serif text-base font-bold text-[#1B2A4A] block">
                                    {student.name}
                                  </span>
                                  <span className="text-[10px] text-[#8B2635] uppercase tracking-wider font-bold block mt-0.5">
                                    Roll No: {student.roll_number}
                                  </span>
                                </div>
                              </div>

                              {/* Toggle Buttons & Remarks Row */}
                              <div className="flex flex-wrap items-center gap-4">
                                {/* Toggle Buttons */}
                                <div className="flex bg-[#F7F2E9] p-1 rounded border border-[#1B2A4A]/10">
                                  <button
                                    onClick={() => setRollCall(prev => ({
                                      ...prev,
                                      [student.id!]: { ...prev[student.id!], status: 'Present' }
                                    }))}
                                    className={`px-3 py-1.5 rounded text-xs uppercase tracking-wider font-bold transition-all ${
                                      current.status === 'Present'
                                        ? 'bg-[#1b4332] text-white shadow-sm'
                                        : 'text-[#1b4332] hover:bg-[#1b4332]/5'
                                    }`}
                                  >
                                    Present
                                  </button>
                                  <button
                                    onClick={() => setRollCall(prev => ({
                                      ...prev,
                                      [student.id!]: { ...prev[student.id!], status: 'Absent' }
                                    }))}
                                    className={`px-3 py-1.5 rounded text-xs uppercase tracking-wider font-bold transition-all ${
                                      current.status === 'Absent'
                                        ? 'bg-[#8B2635] text-white shadow-sm'
                                        : 'text-[#8B2635] hover:bg-[#8B2635]/5'
                                    }`}
                                  >
                                    Absent
                                  </button>
                                  <button
                                    onClick={() => setRollCall(prev => ({
                                      ...prev,
                                      [student.id!]: { ...prev[student.id!], status: 'Late' }
                                    }))}
                                    className={`px-3 py-1.5 rounded text-xs uppercase tracking-wider font-bold transition-all ${
                                      current.status === 'Late'
                                        ? 'bg-[#E8A33D] text-[#1B2A4A] shadow-sm'
                                        : 'text-[#835400] hover:bg-[#E8A33D]/10'
                                    }`}
                                  >
                                    Late
                                  </button>
                                </div>

                                {/* Remarks input */}
                                <input
                                  type="text"
                                  placeholder="Add comments / remarks..."
                                  value={current.remarks}
                                  onChange={(e) => setRollCall(prev => ({
                                    ...prev,
                                    [student.id!]: { ...prev[student.id!], remarks: e.target.value }
                                  }))}
                                  className="bg-white border border-[#1B2A4A]/15 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-[#835400] w-52"
                                />
                              </div>
                            </div>
                          );
                        })
                    )}
                  </div>

                  {/* Submit Action */}
                  {students.filter(s => s.class_name === attendanceClass && s.section === attendanceSection).length > 0 && (
                    <div className="bg-[#F7F2E9]/40 border-t border-[#1B2A4A]/15 p-6 flex justify-end">
                      <button
                        onClick={handleSaveAttendance}
                        disabled={isActionLoading}
                        className="bg-[#1B2A4A] hover:bg-[#1B2A4A]/90 text-white font-bold uppercase tracking-wider text-xs px-6 py-3 rounded shadow-sm flex items-center gap-2 transition-all"
                      >
                        {isActionLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Saving Registry...
                          </>
                        ) : (
                          <>
                            <CheckSquare className="w-4 h-4" />
                            Submit Attendance Registry
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SubTab 2: Attendance History & Reports */}
            {attendanceTab === 'reports' && (
              <div className="space-y-6">
                {/* Reports Filtering Bar */}
                <div className="bg-white p-6 rounded-lg border border-[#1B2A4A]/15 shadow-sm">
                  <h3 className="font-serif text-lg font-bold text-[#1B2A4A] mb-4 border-b border-[#1B2A4A]/10 pb-2">
                    Search & Report Filters
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-[#1B2A4A]/70 mb-1.5">Start Date</label>
                      <input
                        type="date"
                        value={reportStartDate}
                        onChange={(e) => setReportStartDate(e.target.value)}
                        className="w-full bg-[#F7F2E9] border border-[#1B2A4A]/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#835400]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-[#1B2A4A]/70 mb-1.5">End Date</label>
                      <input
                        type="date"
                        value={reportEndDate}
                        onChange={(e) => setReportEndDate(e.target.value)}
                        className="w-full bg-[#F7F2E9] border border-[#1B2A4A]/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#835400]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-[#1B2A4A]/70 mb-1.5">Grade Class</label>
                      <select
                        value={reportClass}
                        onChange={(e) => setReportClass(e.target.value)}
                        className="w-full bg-[#F7F2E9] border border-[#1B2A4A]/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#835400]"
                      >
                        <option value="All">All Classes</option>
                        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].map(cls => (
                          <option key={cls} value={cls}>Class {cls}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-[#1B2A4A]/70 mb-1.5">Section Division</label>
                      <select
                        value={reportSection}
                        onChange={(e) => setReportSection(e.target.value)}
                        className="w-full bg-[#F7F2E9] border border-[#1B2A4A]/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#835400]"
                      >
                        <option value="All">All Sections</option>
                        {['A', 'B', 'C', 'D'].map(sec => (
                          <option key={sec} value={sec}>Section {sec}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-[#1B2A4A]/70 mb-1.5">Search Student</label>
                      <input
                        type="text"
                        placeholder="Search name or roll..."
                        value={reportStudentQuery}
                        onChange={(e) => setReportStudentQuery(e.target.value)}
                        className="w-full bg-[#F7F2E9] border border-[#1B2A4A]/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#835400]"
                      />
                    </div>
                  </div>
                </div>

                {/* Statistical Overview Bar */}
                {(() => {
                  const filteredLogs = attendances.filter(att => {
                    if (att.date < reportStartDate || att.date > reportEndDate) return false;
                    if (reportClass !== 'All' && att.class_name !== reportClass) return false;
                    if (reportSection !== 'All' && att.section !== reportSection) return false;
                    if (reportStudentQuery !== '') {
                      const query = reportStudentQuery.toLowerCase();
                      const sName = att.student_name?.toLowerCase() || '';
                      const sRoll = att.student_roll?.toLowerCase() || '';
                      if (!sName.includes(query) && !sRoll.includes(query)) return false;
                    }
                    return true;
                  });

                  const totalCount = filteredLogs.length;
                  const presents = filteredLogs.filter(l => l.status === 'Present').length;
                  const absents = filteredLogs.filter(l => l.status === 'Absent').length;
                  const lates = filteredLogs.filter(l => l.status === 'Late').length;
                  const avgRate = totalCount > 0 ? Math.round(((presents + lates) / totalCount) * 100) : 100;

                  return (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                        <div className="bg-white p-6 rounded-lg border border-[#1B2A4A]/15 shadow-sm">
                          <span className="text-[10px] font-bold text-[#1B2A4A]/60 uppercase tracking-widest block mb-1">Avg Attendance Rate</span>
                          <span className="font-serif text-3xl font-extrabold text-[#1b4332]">{avgRate}%</span>
                        </div>
                        <div className="bg-white p-6 rounded-lg border border-[#1B2A4A]/15 shadow-sm">
                          <span className="text-[10px] font-bold text-[#1B2A4A]/60 uppercase tracking-widest block mb-1">Presents Registered</span>
                          <span className="font-serif text-3xl font-extrabold text-[#1B2A4A]">{presents}</span>
                        </div>
                        <div className="bg-white p-6 rounded-lg border border-[#1B2A4A]/15 shadow-sm">
                          <span className="text-[10px] font-bold text-[#1B2A4A]/60 uppercase tracking-widest block mb-1">Absents Registered</span>
                          <span className="font-serif text-3xl font-extrabold text-[#8B2635]">{absents}</span>
                        </div>
                        <div className="bg-white p-6 rounded-lg border border-[#1B2A4A]/15 shadow-sm">
                          <span className="text-[10px] font-bold text-[#1B2A4A]/60 uppercase tracking-widest block mb-1">Lates Registered</span>
                          <span className="font-serif text-3xl font-extrabold text-[#E8A33D]">{lates}</span>
                        </div>
                      </div>

                      {/* Log Table Card */}
                      <div className="bg-white rounded-lg border border-[#1B2A4A]/15 shadow-sm overflow-hidden">
                        <div className="bg-[#1B2A4A] px-6 py-4 text-white flex justify-between items-center">
                          <h4 className="font-serif text-md font-bold">Registry Logs Ledger ({totalCount} entries)</h4>
                          <span className="text-xs uppercase font-bold tracking-wider text-white/80">Filtered Output</span>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-[#F7F2E9]/50 border-b border-[#1B2A4A]/15 text-[10px] uppercase tracking-wider font-extrabold text-[#1B2A4A]/80">
                                <th className="p-4">Date</th>
                                <th className="p-4">Student Profile</th>
                                <th className="p-4">Class Division</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Remarks / Comments</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#1B2A4A]/10 text-xs text-[#1c2333]/90">
                              {filteredLogs.length === 0 ? (
                                <tr>
                                  <td colSpan={5} className="p-12 text-center text-[#1B2A4A]/50">
                                    No historic attendance logs match the query filter criteria.
                                  </td>
                                </tr>
                              ) : (
                                filteredLogs.map(log => (
                                  <tr key={log.id} className="hover:bg-[#F7F2E9]/10">
                                    <td className="p-4 font-mono font-bold text-[#1B2A4A]">{log.date}</td>
                                    <td className="p-4">
                                      <div className="font-bold text-[#1c2333]">{log.student_name}</div>
                                      <div className="text-[10px] text-[#8B2635] font-bold">{log.student_roll}</div>
                                    </td>
                                    <td className="p-4 font-semibold text-[#1c2333]">Class {log.class_name}-{log.section}</td>
                                    <td className="p-4">
                                      <span className={`px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wide shadow-xs ${
                                        log.status === 'Present'
                                          ? 'bg-emerald-100 text-emerald-800'
                                          : log.status === 'Absent'
                                            ? 'bg-red-100 text-red-800'
                                            : 'bg-amber-100 text-amber-800'
                                      }`}>
                                        {log.status}
                                      </span>
                                    </td>
                                    <td className="p-4 italic text-[#1c2333]/70">{log.remarks || '—'}</td>
                                  </tr>
                                ))
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        )}


        {/* 2. STUDENT ROSTER MANAGEMENT */}
        {activeSubTab === 'students' && (
          <div id="admin-students-tab" className="space-y-8">
            <div className="border-b border-[#1B2A4A]/15 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
              <div>
                <h2 className="font-serif text-3xl font-extrabold text-[#1B2A4A]">Student Roster Master</h2>
                <p className="font-sans text-xs text-[#1B2A4A]/60 mt-1 uppercase tracking-widest font-bold">Add, edit, or bulk import school registry records</p>
              </div>
              
              <div className="flex flex-wrap gap-2.5">
                <button 
                  onClick={() => { setShowBulkImport(true); setShowAddStudentModal(false); }}
                  className="border border-[#1B2A4A]/30 hover:bg-[#1B2A4A]/5 text-[#1B2A4A] text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-all"
                >
                  Bulk Import List
                </button>
                <button 
                  onClick={() => { setEditingStudent(null); setShowAddStudentModal(true); }}
                  className="bg-[#1B2A4A] hover:bg-[#1c2e50] text-[#E8A33D] text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded shadow flex items-center gap-1.5 transition-all"
                >
                  <Plus className="w-4 h-4" /> Add Scholar
                </button>
              </div>
            </div>

            {/* Custom search and quick filtering */}
            <div className="bg-white border border-[#1B2A4A]/15 p-4 rounded-lg flex flex-wrap gap-4 items-center">
              <div className="flex-1 min-w-[200px] relative">
                <Search className="w-4 h-4 text-[#1B2A4A]/50 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-[#F7F2E9]/40 border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded py-2 pl-9 pr-4 text-xs font-semibold text-[#1B2A4A] outline-none"
                  placeholder="Search by student Name or Roll No..."
                />
              </div>
              <div className="flex flex-wrap gap-3 items-center">
                <div className="flex flex-col">
                  <label className="text-[9px] font-black text-[#1B2A4A]/60 uppercase tracking-widest ml-1 mb-0.5">Filter Class</label>
                  <select 
                    value={selectedClass}
                    onChange={e => setSelectedClass(e.target.value)}
                    className="border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] text-xs font-bold uppercase text-[#1B2A4A] rounded px-3 py-2 cursor-pointer outline-none bg-stone-50"
                  >
                    <option>All Classes</option>
                    {['KG', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].map(c => (
                      <option key={c} value={c}>Class {c}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col">
                  <label className="text-[9px] font-black text-[#1B2A4A]/60 uppercase tracking-widest ml-1 mb-0.5">Filter Sec</label>
                  <select 
                    value={selectedSection}
                    onChange={e => setSelectedSection(e.target.value)}
                    className="border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] text-xs font-bold uppercase text-[#1B2A4A] rounded px-3 py-2 cursor-pointer outline-none bg-stone-50"
                  >
                    <option>All</option>
                    {['A', 'B', 'C', 'D'].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Student list view table / ledger style */}
            <div className="bg-white border border-[#1B2A4A]/15 rounded-lg overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F2E9]/40 border-b border-[#1B2A4A]/15 font-sans text-[10px] text-[#1B2A4A]/60 uppercase tracking-wider font-bold">
                    <th className="p-4 w-32 border-r border-[#1B2A4A]/10">Roll No</th>
                    <th className="p-4 border-r border-[#1B2A4A]/10">Student details</th>
                    <th className="p-4 w-32 border-r border-[#1B2A4A]/10">Grade &amp; Section</th>
                    <th className="p-4 w-48 border-r border-[#1B2A4A]/10">Parent Details</th>
                    <th className="p-4 w-28 text-center border-r border-[#1B2A4A]/10">Status</th>
                    <th className="p-4 w-24 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="font-sans text-xs text-[#1B2A4A]/80 leading-relaxed font-semibold">
                  {filteredStudents.map(student => (
                    <tr key={student.id} className="border-b border-[#1B2A4A]/10 hover:bg-[#F7F2E9]/20 transition-colors">
                      <td className="p-4 font-mono font-bold text-[#1B2A4A] border-r border-[#1B2A4A]/10">{student.roll_number}</td>
                      <td className="p-4 border-r border-[#1B2A4A]/10">
                        <span className="block font-serif text-sm font-bold text-[#1B2A4A]">{student.name}</span>
                        <span className="block opacity-65 text-[10px] mt-0.5">Parent PIN Code: {student.parent_pin || '123456'}</span>
                      </td>
                      <td className="p-4 border-r border-[#1B2A4A]/10">Grade {student.class_name} - {student.section}</td>
                      <td className="p-4 border-r border-[#1B2A4A]/10 leading-normal">
                        <span className="block font-bold">{student.parent_name}</span>
                        <span className="block text-[10px] opacity-75">{student.parent_phone}</span>
                        <span className="block text-[10px] opacity-75">{student.parent_email}</span>
                      </td>
                      <td className="p-4 text-center border-r border-[#1B2A4A]/10">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          student.status === 'Confirmed' 
                            ? 'bg-[#1B2A4A]/5 border border-[#1B2A4A]/10 text-[#1B2A4A]' 
                            : 'bg-[#8B2635]/5 border border-[#8B2635]/10 text-[#8B2635]'
                        }`}>
                          {student.status}
                        </span>
                      </td>
                      <td className="p-4 text-right flex items-center justify-end gap-1.5">
                        <button 
                          onClick={() => handleEditStudentClick(student)}
                          className="p-1.5 text-[#1B2A4A]/60 hover:text-[#835400]"
                          title="Edit Student"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteStudent(student.id!)}
                          className="p-1.5 text-[#1B2A4A]/60 hover:text-[#8B2635]"
                          title="Delete Student"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-[#1B2A4A]/50 font-bold">
                        No students matching search criteria found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Add/Edit Student modal overlay */}
            {showAddStudentModal && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-[#F7F2E9] border border-[#1B2A4A]/25 rounded-lg p-6 sm:p-8 max-w-xl w-full shadow-2xl relative">
                  <button 
                    onClick={() => { setShowAddStudentModal(false); setEditingStudent(null); }}
                    className="absolute top-4 right-4 text-[#1B2A4A] hover:text-[#8B2635]"
                  >
                    <X className="w-6 h-6" />
                  </button>
                  
                  <div className="pb-3 border-b border-dashed border-[#1B2A4A]/15 mb-6">
                    <h3 className="font-serif text-xl font-bold text-[#1B2A4A]">
                      {editingStudent ? 'Edit Scholar details' : 'Register New Student'}
                    </h3>
                    <p className="font-sans text-xs text-[#1B2A4A]/60 mt-0.5">Please ensure all required details are accurately filled.</p>
                  </div>

                  <form onSubmit={handleSaveStudent} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Scholar Roll No *</label>
                        <input 
                          type="text" 
                          required
                          value={newStudentForm.roll_number}
                          onChange={e => setNewStudentForm({ ...newStudentForm, roll_number: e.target.value })}
                          className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm outline-none font-bold"
                          placeholder="e.g. S-23-0155"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Scholar Full Name *</label>
                        <input 
                          type="text" 
                          required
                          value={newStudentForm.name}
                          onChange={e => setNewStudentForm({ ...newStudentForm, name: e.target.value })}
                          className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm outline-none font-bold"
                          placeholder="e.g. Devika Menon"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Parent/Guardian Name *</label>
                        <input 
                          type="text" 
                          required
                          value={newStudentForm.parent_name}
                          onChange={e => setNewStudentForm({ ...newStudentForm, parent_name: e.target.value })}
                          className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm outline-none font-semibold"
                          placeholder="e.g. Suresh Menon"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Parent Email Coordinate *</label>
                        <input 
                          type="email" 
                          required
                          value={newStudentForm.parent_email}
                          onChange={e => setNewStudentForm({ ...newStudentForm, parent_email: e.target.value })}
                          className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm outline-none font-semibold"
                          placeholder="e.g. parent@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Parent Phone *</label>
                        <input 
                          type="text" 
                          required
                          value={newStudentForm.parent_phone}
                          onChange={e => setNewStudentForm({ ...newStudentForm, parent_phone: e.target.value })}
                          className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm outline-none font-semibold"
                          placeholder="e.g. 9876543210"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Class Grade *</label>
                        <select 
                          value={newStudentForm.class_name}
                          onChange={e => setNewStudentForm({ ...newStudentForm, class_name: e.target.value })}
                          className="w-full bg-white border border-[#1B2A4A]/15 rounded px-3 py-2.5 text-sm outline-none font-bold"
                        >
                          {['KG', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].map(c => (
                            <option key={c} value={c}>Class {c}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Division Section *</label>
                        <select 
                          value={newStudentForm.section}
                          onChange={e => setNewStudentForm({ ...newStudentForm, section: e.target.value })}
                          className="w-full bg-white border border-[#1B2A4A]/15 rounded px-3 py-2.5 text-sm outline-none font-bold"
                        >
                          {['A', 'B', 'C', 'D'].map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Status</label>
                        <select 
                          value={newStudentForm.status}
                          onChange={e => setNewStudentForm({ ...newStudentForm, status: e.target.value as any })}
                          className="w-full bg-white border border-[#1B2A4A]/15 rounded px-3 py-2.5 text-sm outline-none font-bold"
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="Pending Doc">Pending Doc</option>
                          <option value="Inquiry">Inquiry</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Parent Access PIN/Pass *</label>
                        <input 
                          type="password" 
                          required
                          value={newStudentForm.parent_pin}
                          onChange={e => setNewStudentForm({ ...newStudentForm, parent_pin: e.target.value })}
                          className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm outline-none font-semibold"
                          placeholder="PIN Code e.g. 123456"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-dashed border-[#1B2A4A]/15 flex justify-end gap-3">
                      <button 
                        type="button"
                        onClick={() => { setShowAddStudentModal(false); setEditingStudent(null); }}
                        className="border border-[#1B2A4A]/30 text-[#1B2A4A] font-sans text-xs uppercase tracking-wider font-bold px-4 py-2.5 rounded hover:bg-[#1B2A4A]/5 transition-all"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        disabled={isActionLoading}
                        className="bg-[#1B2A4A] text-[#E8A33D] hover:bg-[#1c2e50] font-sans text-xs uppercase tracking-wider font-bold px-6 py-2.5 rounded shadow-sm flex items-center gap-1.5 transition-all"
                      >
                        {isActionLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        {editingStudent ? 'Apply Changes' : 'Confirm Registration'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Bulk Import list modal overlay */}
            {showBulkImport && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-[#F7F2E9] border border-[#1B2A4A]/25 rounded-lg p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative">
                  <button 
                    onClick={() => { setShowBulkImport(false); setBulkPreview([]); setBulkImportText(''); }}
                    className="absolute top-4 right-4 text-[#1B2A4A] hover:text-[#8B2635]"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  <div className="pb-3 border-b border-dashed border-[#1B2A4A]/15 mb-6">
                    <h3 className="font-serif text-xl font-bold text-[#1B2A4A]">Bulk Excel/CSV Import</h3>
                    <p className="font-sans text-xs text-[#1B2A4A]/60 mt-0.5">Paste comma-separated or tab-delimited roster rows to batch import.</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-2">CSV Text Payload</label>
                      <textarea 
                        rows={6}
                        value={bulkCsvText}
                        onChange={e => setBulkImportText(e.target.value)}
                        className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded p-3 text-xs font-mono outline-none"
                        placeholder="roll_number,name,parent_name,parent_phone,parent_email,class_name,section,status&#10;S-23-0180,Alisha Paul,Varghese Paul,9876543220,varghese@example.com,10,A,Confirmed&#10;S-23-0181,Ben George,George Thomas,9876543221,george@example.com,10,A,Confirmed"
                      />
                    </div>

                    <div className="flex justify-between items-center">
                      <button 
                        onClick={handleBulkImportParse}
                        className="bg-[#835400] hover:bg-[#835400]/95 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded"
                      >
                        Parse Structure
                      </button>
                      <span className="text-xs text-[#1B2A4A]/60 italic font-semibold">
                        {bulkPreview.length} records parsed successfully.
                      </span>
                    </div>

                    {/* Preview Roster Rows */}
                    {bulkPreview.length > 0 && (
                      <div className="border border-[#1B2A4A]/15 rounded bg-white max-h-48 overflow-y-auto">
                        <table className="w-full text-left border-collapse text-[11px]">
                          <thead>
                            <tr className="bg-[#F7F2E9]/40 border-b border-[#1B2A4A]/15 font-bold uppercase text-[#1B2A4A]/70">
                              <th className="p-2">Roll No</th>
                              <th className="p-2">Name</th>
                              <th className="p-2">Phone</th>
                              <th className="p-2">Class</th>
                            </tr>
                          </thead>
                          <tbody>
                            {bulkPreview.slice(0, 5).map((row, idx) => (
                              <tr key={idx} className="border-b border-[#1B2A4A]/10">
                                <td className="p-2 font-mono">{row.roll_number}</td>
                                <td className="p-2 font-bold">{row.name}</td>
                                <td className="p-2">{row.parent_phone}</td>
                                <td className="p-2">Class {row.class_name}-{row.section}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    <div className="pt-4 border-t border-dashed border-[#1B2A4A]/15 flex justify-end gap-3">
                      <button 
                        type="button"
                        onClick={() => { setShowBulkImport(false); setBulkPreview([]); setBulkImportText(''); }}
                        className="border border-[#1B2A4A]/30 text-[#1B2A4A] font-sans text-xs uppercase tracking-wider font-bold px-4 py-2 rounded"
                      >
                        Cancel
                      </button>
                      <button 
                        type="button"
                        onClick={handleBulkImportSubmit}
                        disabled={isActionLoading || bulkPreview.length === 0}
                        className="bg-[#1B2A4A] text-[#E8A33D] hover:bg-[#1c2e50] font-sans text-xs uppercase tracking-wider font-bold px-6 py-2 rounded shadow-sm flex items-center gap-1.5 transition-all"
                      >
                        {isActionLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        Confirm Import ({bulkPreview.length})
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}


        {/* 3. FEE MANAGEMENT TAB */}
        {activeSubTab === 'fees' && (
          <div id="admin-fees-tab" className="space-y-8">
            <div className="border-b border-[#1B2A4A]/15 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
              <div>
                <h2 className="font-serif text-3xl font-extrabold text-[#1B2A4A]">Tuition Fees Ledger</h2>
                <p className="font-sans text-xs text-[#1B2A4A]/60 mt-1 uppercase tracking-widest font-bold">Configure per-class structures, record payments, and send alert warnings</p>
              </div>
              
              <button 
                onClick={() => setShowBatchFeeModal(true)}
                className="bg-[#1B2A4A] hover:bg-[#1c2e50] text-[#E8A33D] text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded shadow flex items-center gap-1.5 transition-all"
              >
                <Plus className="w-4 h-4" /> Batch Fee Generator
              </button>
            </div>

            {/* Filters Toolbar */}
            <div className="bg-white border border-[#1B2A4A]/15 p-4 rounded-lg flex flex-wrap gap-4 items-center">
              <div className="flex-1 min-w-[200px] relative">
                <Search className="w-4 h-4 text-[#1B2A4A]/50 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-[#F7F2E9]/40 border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded py-2 pl-9 pr-4 text-xs font-semibold text-[#1B2A4A] outline-none"
                  placeholder="Search by student Name or Roll No..."
                />
              </div>

              <div className="flex gap-3">
                <div className="flex flex-col">
                  <label className="text-[9px] font-black text-[#1B2A4A]/60 uppercase tracking-widest ml-1 mb-0.5">Status Filter</label>
                  <select 
                    value={selectedFeeStatus}
                    onChange={e => setSelectedFeeStatus(e.target.value)}
                    className="border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] text-xs font-bold uppercase text-[#1B2A4A] rounded px-3 py-2 cursor-pointer outline-none bg-stone-50"
                  >
                    <option>All Status</option>
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Fee ledger table with stamp-effect badges */}
            <div className="bg-white border border-[#1B2A4A]/15 rounded-lg overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F2E9]/40 border-b border-[#1B2A4A]/15 font-sans text-[10px] text-[#1B2A4A]/60 uppercase tracking-wider font-bold">
                    <th className="p-4 w-28 border-r border-[#1B2A4A]/10">Roll No</th>
                    <th className="p-4 border-r border-[#1B2A4A]/10">Student Details</th>
                    <th className="p-4 w-28 border-r border-[#1B2A4A]/10 text-right">Amount (₹)</th>
                    <th className="p-4 w-32 border-r border-[#1B2A4A]/10">Term Billing</th>
                    <th className="p-4 w-32 border-r border-[#1B2A4A]/10">Due Date</th>
                    <th className="p-4 w-32 border-r border-[#1B2A4A]/10 text-center">Status</th>
                    <th className="p-4 w-40 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="font-sans text-xs text-[#1B2A4A]/80 leading-relaxed font-semibold">
                  {filteredFees.map(fee => (
                    <tr key={fee.id} className={`border-b border-[#1B2A4A]/10 hover:bg-[#F7F2E9]/20 transition-colors ${
                      fee.status === 'Overdue' ? 'bg-[#8B2635]/5' : ''
                    }`}>
                      <td className="p-4 font-mono font-bold text-[#1B2A4A] border-r border-[#1B2A4A]/10">{fee.student_roll}</td>
                      <td className="p-4 border-r border-[#1B2A4A]/10 font-serif text-sm font-bold text-[#1B2A4A]">{fee.student_name}</td>
                      <td className="p-4 border-r border-[#1B2A4A]/10 text-right font-mono font-bold">₹{fee.amount.toLocaleString()}</td>
                      <td className="p-4 border-r border-[#1B2A4A]/10 text-center uppercase tracking-wider text-[10px] font-black">{fee.term}</td>
                      <td className="p-4 border-r border-[#1B2A4A]/10 font-mono text-[#8B2635]">{fee.due_date}</td>
                      <td className="p-4 text-center border-r border-[#1B2A4A]/10 relative">
                        <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider stamp-effect border ${
                          fee.status === 'Paid' 
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-700' 
                            : fee.status === 'Overdue'
                            ? 'bg-red-50 border-red-400 text-red-700 rotate-[-4deg]'
                            : 'bg-[#835400]/10 border-[#835400]/40 text-[#835400]'
                        }`}>
                          {fee.status}
                        </span>
                        {fee.status === 'Paid' && fee.paid_date && (
                          <span className="block text-[8px] opacity-60 font-medium font-sans mt-0.5">Paid {new Date(fee.paid_date).toLocaleDateString()}</span>
                        )}
                      </td>
                      <td className="p-4 text-right flex items-center justify-end gap-1.5">
                        {fee.status !== 'Paid' ? (
                          <>
                            <button 
                              onClick={() => handleMarkAsPaid(fee.id!)}
                              className="bg-[#1B2A4A] hover:bg-[#1c2e50] text-[#E8A33D] px-2.5 py-1 rounded text-[10px] uppercase tracking-wider font-bold shadow-sm"
                            >
                              Mark Paid
                            </button>
                            {fee.status === 'Pending' && (
                              <button 
                                onClick={() => handleMarkAsOverdue(fee.id!)}
                                className="border border-[#8B2635]/30 hover:bg-[#8B2635]/5 text-[#8B2635] px-2 py-1 rounded text-[10px] uppercase tracking-wider font-bold"
                              >
                                Overdue
                              </button>
                            )}
                          </>
                        ) : (
                          <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> Settled
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {filteredFees.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-[#1B2A4A]/50 font-bold">
                        No tuition fee records found matching filtration limits.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Batch Fee structure creation Modal */}
            {showBatchFeeModal && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-[#F7F2E9] border border-[#1B2A4A]/25 rounded-lg p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
                  <button 
                    onClick={() => setShowBatchFeeModal(false)}
                    className="absolute top-4 right-4 text-[#1B2A4A] hover:text-[#8B2635]"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  <div className="pb-3 border-b border-dashed border-[#1B2A4A]/15 mb-6">
                    <h3 className="font-serif text-xl font-bold text-[#1B2A4A]">Class Fee Billing Generator</h3>
                    <p className="font-sans text-xs text-[#1B2A4A]/60 mt-0.5">Generate batch tuition fee structures for an entire class grade level.</p>
                  </div>

                  <form onSubmit={handleCreateBatchFee} className="space-y-4">
                    <div>
                      <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Target Class Grade *</label>
                      <select 
                        value={batchFeeForm.class_name}
                        onChange={e => setBatchFeeForm({ ...batchFeeForm, class_name: e.target.value })}
                        className="w-full bg-white border border-[#1B2A4A]/15 rounded px-3 py-2.5 text-sm outline-none font-bold cursor-pointer"
                      >
                        {['KG', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].map(c => (
                          <option key={c} value={c}>Class {c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Academic Term *</label>
                      <select 
                        value={batchFeeForm.term}
                        onChange={e => setBatchFeeForm({ ...batchFeeForm, term: e.target.value as any })}
                        className="w-full bg-white border border-[#1B2A4A]/15 rounded px-3 py-2.5 text-sm outline-none font-bold cursor-pointer"
                      >
                        <option value="Term 1">Term 1</option>
                        <option value="Term 2">Term 2</option>
                        <option value="Term 3">Term 3</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Tuition Fee Amount (₹) *</label>
                      <input 
                        type="number" 
                        required
                        value={batchFeeForm.amount}
                        onChange={e => setBatchFeeForm({ ...batchFeeForm, amount: Number(e.target.value) })}
                        className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm outline-none font-bold"
                        placeholder="e.g. 15000"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Fee Payment Due Date *</label>
                      <input 
                        type="date" 
                        required
                        value={batchFeeForm.due_date}
                        onChange={e => setBatchFeeForm({ ...batchFeeForm, due_date: e.target.value })}
                        className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm outline-none font-bold"
                      />
                    </div>

                    <div className="pt-4 border-t border-dashed border-[#1B2A4A]/15 flex justify-end gap-3">
                      <button 
                        type="button"
                        onClick={() => setShowBatchFeeModal(false)}
                        className="border border-[#1B2A4A]/30 text-[#1B2A4A] font-sans text-xs uppercase tracking-wider font-bold px-4 py-2.5 rounded hover:bg-[#1B2A4A]/5 transition-all"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        disabled={isActionLoading}
                        className="bg-[#1B2A4A] text-[#E8A33D] hover:bg-[#1c2e50] font-sans text-xs uppercase tracking-wider font-bold px-6 py-2.5 rounded shadow-sm flex items-center gap-1.5 transition-all"
                      >
                        {isActionLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        Generate Batch Billing
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}


        {/* 4. BROADCAST COMPOSER */}
        {activeSubTab === 'broadcast' && (
          <div id="admin-broadcast-tab" className="space-y-8">
            <div className="border-b border-[#1B2A4A]/15 pb-4">
              <h2 className="font-serif text-3xl font-extrabold text-[#1B2A4A]">Parent Broadcast Messaging</h2>
              <p className="font-sans text-xs text-[#1B2A4A]/60 mt-1 uppercase tracking-widest font-bold">Compose announcements and circular notifications dispatched immediately to parent emails</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Form composer (8 cols) */}
              <div className="lg:col-span-8 bg-white border border-[#1B2A4A]/15 rounded-lg p-6 sm:p-8 shadow-sm">
                
                {broadcastResult && (
                  <div className={`p-4 rounded-lg mb-6 border font-sans text-xs font-semibold ${
                    broadcastResult.success 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                      : 'bg-[#8B2635]/5 border-[#8B2635]/20 text-[#8B2635]'
                  }`}>
                    <span className="block font-bold">Transmission Result (Method: {broadcastResult.method})</span>
                    <span className="block mt-1 font-medium leading-relaxed">{broadcastResult.message}</span>
                    <span className="block mt-1 font-mono text-[10px] opacity-75">
                      Recipients Count: {broadcastResult.recipient_count} | Targets: [{broadcastResult.recipients_list?.join(', ') || 'None'}]
                    </span>
                  </div>
                )}

                <form onSubmit={handleSendBroadcast} className="space-y-4">
                  <div>
                    <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">To (Parent Recipient Target Group) *</label>
                    <select 
                      value={broadcastForm.recipient_group}
                      onChange={e => setBroadcastForm({ ...broadcastForm, recipient_group: e.target.value })}
                      className="w-full bg-[#F7F2E9]/40 border border-[#1B2A4A]/15 rounded px-3 py-2.5 text-sm outline-none font-bold cursor-pointer"
                    >
                      <option value="all">All Parents &amp; Families</option>
                      <option value="overdue">Families with Overdue Fees</option>
                      <option value="class-10">Grade 10 families</option>
                      <option value="class-12">Grade 12 families</option>
                      <option value="staff">Staff &amp; Faculty</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Circular Subject *</label>
                    <input 
                      type="text" 
                      required
                      value={broadcastForm.subject}
                      onChange={e => setBroadcastForm({ ...broadcastForm, subject: e.target.value })}
                      className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm outline-none font-bold"
                      placeholder="e.g. Term 2 Fee Reminder &amp; Timing Schedule"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Message Body Circular Content *</label>
                    <textarea 
                      required
                      rows={8}
                      value={broadcastForm.content}
                      onChange={e => setBroadcastForm({ ...broadcastForm, content: e.target.value })}
                      className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded p-3 text-sm outline-none ledger-input"
                      placeholder="Draft the body of the official parent announcement structure..."
                    />
                  </div>

                  <div className="pt-2 border-t border-dashed border-[#1B2A4A]/15 flex justify-end gap-3">
                    <button 
                      type="submit"
                      disabled={isActionLoading || !broadcastForm.subject || !broadcastForm.content}
                      className="bg-[#1B2A4A] hover:bg-[#1c2e50] text-[#E8A33D] font-sans text-xs uppercase tracking-wider font-bold px-6 py-3 rounded shadow flex items-center gap-1.5 disabled:opacity-50 transition-all cursor-pointer"
                    >
                      {isActionLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending Broadcast...
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          Send Broadcast Email
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>

              {/* Template quick inject sidebar (4 cols) */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-[#fefcf9] border border-[#1B2A4A]/15 p-6 rounded-lg shadow-sm space-y-4">
                  <div className="border-b border-dashed border-[#1B2A4A]/15 pb-2">
                    <h3 className="font-serif text-lg font-bold text-[#1B2A4A] flex items-center gap-1.5">
                      <Sparkles className="w-5 h-5 text-[#835400]" /> Quick Templates
                    </h3>
                    <p className="font-sans text-xs text-[#1B2A4A]/60 mt-1">Select a pre-approved template structure to automatically compose your circular.</p>
                  </div>

                  <div className="space-y-3">
                    <button 
                      onClick={() => handleApplyTemplate(
                        'Overdue Tuition Fees Remittance Request - Term 2',
                        'Dear Parent,\n\nThis is an official communication from the School Registry regarding pending tuition fees for your ward.\n\nOur records indicate that Term 2 Tuition Fee is currently Overdue. Please settle the pending amount at your earliest convenience via manual remittance at the billing desk.\n\nThank you for your cooperation and commitment to the school\'s operational legacy.'
                      )}
                      className="w-full text-left p-3 border border-[#835400]/20 bg-[#F7F2E9]/40 rounded hover:bg-[#1B2A4A]/5 transition-all text-xs font-semibold"
                    >
                      <span className="text-[#835400] font-bold block mb-1">Fee Reminder (Overdue)</span>
                      <span className="text-[#1B2A4A]/60 block leading-tight font-medium">"Dear Parent, This is a gentle reminder regarding pending tuition..."</span>
                    </button>

                    <button 
                      onClick={() => handleApplyTemplate(
                        'Change in Timings for Winter Schedule Announcement',
                        'Dear Parents and Families,\n\nPlease be informed that effective from November 15th, school timings will be officially shifted by 30 minutes due to winter conditions.\n\nRevised Daily Timings are:\n- Assembly: 8:30 AM\n- Final Bell Dispatch: 3:00 PM\n\nPlease adjust transport schedules accordingly.'
                      )}
                      className="w-full text-left p-3 border border-[#1B2A4A]/15 bg-white rounded hover:bg-[#1B2A4A]/5 transition-all text-xs font-semibold"
                    >
                      <span className="text-[#1B2A4A] font-bold block mb-1">Holiday / Timing Notice</span>
                      <span className="text-[#1B2A4A]/60 block leading-tight font-medium">"Please be informed that effective from November 15th, school..."</span>
                    </button>
                  </div>
                </div>

                {/* Delivery Logs summary */}
                <div className="bg-[#fefcf9] border border-[#1B2A4A]/15 p-6 rounded-lg shadow-sm space-y-4 max-h-[300px] overflow-y-auto">
                  <div className="border-b border-[#1B2A4A]/10 pb-2">
                    <h3 className="font-serif text-sm font-bold text-[#1B2A4A]">Broadcast Delivery Log</h3>
                  </div>
                  <div className="space-y-3 font-sans text-xs font-semibold">
                    {broadcasts.map(b => (
                      <div key={b.id} className="border-b border-[#1B2A4A]/10 pb-2">
                        <span className="text-[#1B2A4A]/60 block">{new Date(b.created_at || '').toLocaleDateString()} | Recipients: {b.delivery_count}</span>
                        <span className="text-[#1B2A4A] block mt-0.5 leading-tight">{b.subject}</span>
                        <span className={`inline-block mt-1 text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ${
                          b.status === 'Sent' ? 'bg-emerald-50 text-emerald-700 border border-emerald-300' : 'bg-red-50 text-red-700 border border-red-300'
                        }`}>
                          {b.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}


        {/* 5. NOTICE BOARD CRUD TAB */}
        {activeSubTab === 'notices' && (
          <div id="admin-notices-tab" className="space-y-8">
            <div className="border-b border-[#1B2A4A]/15 pb-4 flex justify-between items-end">
              <div>
                <h2 className="font-serif text-3xl font-extrabold text-[#1B2A4A]">Notice Board circulars Register</h2>
                <p className="font-sans text-xs text-[#1B2A4A]/60 mt-1 uppercase tracking-widest font-bold">Manage active circular updates displayed on the Parent Portal feed</p>
              </div>
              
              <button 
                onClick={() => { setEditingNotice(null); setShowNoticeModal(true); }}
                className="bg-[#1B2A4A] hover:bg-[#1c2e50] text-[#E8A33D] text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded shadow flex items-center gap-1.5 transition-all"
              >
                <Plus className="w-4 h-4" /> Create Notice
              </button>
            </div>

            {/* Circular lists */}
            <div className="grid grid-cols-1 gap-6">
              {notices.map(notice => (
                <div key={notice.id} className="report-card p-6 rounded-lg relative overflow-hidden flex justify-between items-start gap-6">
                  {/* Visual audience chip */}
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="text-[10px] font-black text-[#835400] uppercase tracking-widest bg-[#835400]/10 px-2 py-0.5 rounded border border-[#835400]/20">
                      {notice.target_audience}
                    </span>
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${
                      notice.status === 'Published' 
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                        : 'bg-[#8B2635]/10 text-[#8B2635] border-[#8B2635]/20'
                    }`}>
                      {notice.status}
                    </span>
                  </div>

                  <div className="space-y-2 flex-1 pr-32">
                    <span className="text-[10px] font-mono text-[#1B2A4A]/60 font-bold block">{new Date(notice.created_at || '').toLocaleDateString()}</span>
                    <h4 className="font-serif text-lg font-bold text-[#1B2A4A] leading-tight">{notice.title}</h4>
                    <p className="font-sans text-sm text-[#1B2A4A]/80 leading-relaxed font-medium whitespace-pre-wrap">{notice.content}</p>
                  </div>

                  <div className="flex gap-1">
                    <button 
                      onClick={() => handleEditNoticeClick(notice)}
                      className="p-1.5 hover:bg-[#1B2A4A]/5 text-[#1B2A4A]/60 hover:text-[#835400] rounded"
                      title="Edit Notice"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDeleteNotice(notice.id!)}
                      className="p-1.5 hover:bg-[#1B2A4A]/5 text-[#1B2A4A]/60 hover:text-[#8B2635] rounded"
                      title="Delete Notice"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {notices.length === 0 && (
                <div className="p-8 text-center text-[#1B2A4A]/50 font-bold bg-white border border-dashed border-[#1B2A4A]/15 rounded">
                  No active circular announcements created yet.
                </div>
              )}
            </div>

            {/* Create / Edit Notice modal overlay */}
            {showNoticeModal && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-[#F7F2E9] border border-[#1B2A4A]/25 rounded-lg p-6 sm:p-8 max-w-lg w-full shadow-2xl relative">
                  <button 
                    onClick={() => { setShowNoticeModal(false); setEditingNotice(null); }}
                    className="absolute top-4 right-4 text-[#1B2A4A] hover:text-[#8B2635]"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  <div className="pb-3 border-b border-dashed border-[#1B2A4A]/15 mb-6">
                    <h3 className="font-serif text-xl font-bold text-[#1B2A4A]">
                      {editingNotice ? 'Edit Circular Notice' : 'Publish New Circular Notice'}
                    </h3>
                    <p className="font-sans text-xs text-[#1B2A4A]/60 mt-0.5">announcements publish instantly to registered Parent feeds.</p>
                  </div>

                  <form onSubmit={handleSaveNotice} className="space-y-4">
                    <div>
                      <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Notice Title *</label>
                      <input 
                        type="text" 
                        required
                        value={noticeForm.title}
                        onChange={e => setNoticeForm({ ...noticeForm, title: e.target.value })}
                        className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded px-3 py-2 text-sm outline-none font-bold"
                        placeholder="e.g. Diwali Vacation &amp; Holiday Declaration"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Notice Content Body *</label>
                      <textarea 
                        required
                        rows={6}
                        value={noticeForm.content}
                        onChange={e => setNoticeForm({ ...noticeForm, content: e.target.value })}
                        className="w-full bg-white border border-[#1B2A4A]/15 focus:border-[#835400] focus:ring-1 focus:ring-[#835400] rounded p-3 text-sm outline-none"
                        placeholder="Provide detailed instructions regarding timings, attachments..."
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Target Audience</label>
                        <select 
                          value={noticeForm.target_audience}
                          onChange={e => setNoticeForm({ ...noticeForm, target_audience: e.target.value as any })}
                          className="w-full bg-white border border-[#1B2A4A]/15 rounded px-3 py-2.5 text-sm outline-none font-bold"
                        >
                          <option value="All Parents">All Parents</option>
                          <option value="Senior Sec.">Senior Sec.</option>
                          <option value="Global">Global</option>
                          <option value="Staff">Staff</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-sans text-[10px] font-black text-[#1B2A4A] uppercase tracking-wider mb-1">Status</label>
                        <select 
                          value={noticeForm.status}
                          onChange={e => setNoticeForm({ ...noticeForm, status: e.target.value as any })}
                          className="w-full bg-white border border-[#1B2A4A]/15 rounded px-3 py-2.5 text-sm outline-none font-bold"
                        >
                          <option value="Published">Published</option>
                          <option value="Draft">Draft</option>
                          <option value="Archived">Archived</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-dashed border-[#1B2A4A]/15 flex justify-end gap-3">
                      <button 
                        type="button"
                        onClick={() => { setShowNoticeModal(false); setEditingNotice(null); }}
                        className="border border-[#1B2A4A]/30 text-[#1B2A4A] font-sans text-xs uppercase tracking-wider font-bold px-4 py-2.5 rounded hover:bg-[#1B2A4A]/5 transition-all"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        disabled={isActionLoading}
                        className="bg-[#1B2A4A] text-[#E8A33D] hover:bg-[#1c2e50] font-sans text-xs uppercase tracking-wider font-bold px-6 py-2.5 rounded shadow-sm flex items-center gap-1.5 transition-all"
                      >
                        {isActionLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        {editingNotice ? 'Save Updates' : 'Publish Circular'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  );
}
