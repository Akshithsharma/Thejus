import { createClient, SupabaseClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { Student, Fee, Broadcast, Notice, Attendance } from '../src/types';

const DB_FILE = path.join(process.cwd(), 'db_local.json');

// Initial seed data matching the design system mockups
const DEFAULT_STUDENTS: Student[] = [
  { id: 's1', roll_number: 'S-23-0145', name: 'Arjun Sharma', parent_name: 'Rajesh Sharma', parent_phone: '9876543210', parent_email: 'rajesh@example.com', class_name: '7', section: 'B', status: 'Confirmed', parent_pin: '123456' },
  { id: 's2', roll_number: 'S-23-0146', name: 'Neha Sharma', parent_name: 'Vijay Sharma', parent_phone: '9876543211', parent_email: 'vijay@example.com', class_name: '9', section: 'B', status: 'Pending Doc', parent_pin: '123456' },
  { id: 's3', roll_number: 'S-23-0147', name: 'Arjun Menon', parent_name: 'Suresh Menon', parent_phone: '9876543212', parent_email: 'suresh@example.com', class_name: '10', section: 'A', status: 'Confirmed', parent_pin: '123456' },
  { id: 's4', roll_number: 'S-23-0148', name: 'Neha Desai', parent_name: 'Amit Desai', parent_phone: '9876543213', parent_email: 'amit@example.com', class_name: '9', section: 'B', status: 'Pending Doc', parent_pin: '123456' }
];

const DEFAULT_FEES: Fee[] = [
  { id: 'f1', student_id: 's1', term: 'Term 2', amount: 12500, due_date: '2024-01-10', status: 'Paid', paid_date: '2023-10-15T10:00:00.000Z' },
  { id: 'f2', student_id: 's2', term: 'Term 2', amount: 14500, due_date: '2023-08-15', status: 'Overdue' },
  { id: 'f3', student_id: 's3', term: 'Term 2', amount: 15000, due_date: '2023-08-15', status: 'Overdue' },
  { id: 'f4', student_id: 's4', term: 'Term 2', amount: 22000, due_date: '2023-09-01', status: 'Pending' }
];

const DEFAULT_NOTICES: Notice[] = [
  { id: 'n1', title: 'Change in Timings for Winter Schedule', content: 'Please note that effective from November 15th, school timings will be shifted by 30 minutes due to winter conditions. New timings are 8:30 AM to 3:00 PM.', target_audience: 'All Parents', status: 'Published', created_at: '2023-11-12T08:00:00.000Z' },
  { id: 'n2', title: 'Parent-Teacher Meeting (Term 1)', content: 'The Term 1 PTM is scheduled for next Saturday. Please book your time slots via the class teacher\'s booking link sent to your registered email.', target_audience: 'Senior Sec.', status: 'Published', created_at: '2023-11-08T09:00:00.000Z' },
  { id: 'n3', title: 'Annual Sports Day Registration', content: 'Registrations for individual events for the upcoming Annual Sports Day are now open. Interested students must submit their names to the PT instructor.', target_audience: 'Global', status: 'Published', created_at: '2023-10-25T11:00:00.000Z' }
];

const DEFAULT_BROADCASTS: Broadcast[] = [
  { id: 'b1', recipient_group: 'overdue', subject: 'Fee Remittance Deadline - Term 2', content: 'Dear Parent, This is a gentle reminder regarding pending tuition fees for your ward. Please clear any outstanding dues by the upcoming weekend.', delivery_count: 2, status: 'Sent', created_at: '2023-10-10T09:15:00.000Z' }
];

const DEFAULT_ATTENDANCE: Attendance[] = [
  { id: 'att1', student_id: 's1', class_name: '7', section: 'B', date: '2026-06-23', status: 'Present' },
  { id: 'att2', student_id: 's2', class_name: '9', section: 'B', date: '2026-06-23', status: 'Present' },
  { id: 'att3', student_id: 's3', class_name: '10', section: 'A', date: '2026-06-23', status: 'Present' },
  { id: 'att4', student_id: 's4', class_name: '9', section: 'B', date: '2026-06-23', status: 'Absent', remarks: 'Medical leave' },
  { id: 'att5', student_id: 's1', class_name: '7', section: 'B', date: '2026-06-24', status: 'Present' },
  { id: 'att6', student_id: 's2', class_name: '9', section: 'B', date: '2026-06-24', status: 'Late', remarks: 'Late school bus' },
  { id: 'att7', student_id: 's3', class_name: '10', section: 'A', date: '2026-06-24', status: 'Present' },
  { id: 'att8', student_id: 's4', class_name: '9', section: 'B', date: '2026-06-24', status: 'Present' },
  { id: 'att9', student_id: 's1', class_name: '7', section: 'B', date: '2026-06-25', status: 'Present' },
  { id: 'att10', student_id: 's2', class_name: '9', section: 'B', date: '2026-06-25', status: 'Present' },
  { id: 'att11', student_id: 's3', class_name: '10', section: 'A', date: '2026-06-25', status: 'Present' },
  { id: 'att12', student_id: 's4', class_name: '9', section: 'B', date: '2026-06-25', status: 'Present' }
];

interface LocalData {
  students: Student[];
  fees: Fee[];
  notices: Notice[];
  broadcasts: Broadcast[];
  attendance?: Attendance[];
}

function loadLocalData(): LocalData {
  if (fs.existsSync(DB_FILE)) {
    try {
      const data: LocalData = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
      if (!data.attendance) {
        data.attendance = DEFAULT_ATTENDANCE;
        saveLocalData(data);
      }
      return data;
    } catch (e) {
      console.error('Error parsing local db, resetting', e);
    }
  }
  const data = {
    students: DEFAULT_STUDENTS,
    fees: DEFAULT_FEES,
    notices: DEFAULT_NOTICES,
    broadcasts: DEFAULT_BROADCASTS,
    attendance: DEFAULT_ATTENDANCE
  };
  saveLocalData(data);
  return data;
}

function saveLocalData(data: LocalData) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export class DbManager {
  private client: SupabaseClient | null = null;
  private isSupabaseEnabled = false;

  constructor() {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_ANON_KEY;

    if (url && key && url !== 'MY_SUPABASE_URL' && key !== 'MY_SUPABASE_KEY') {
      try {
        this.client = createClient(url, key);
        this.isSupabaseEnabled = true;
        console.log('Supabase client initialized successfully with URL:', url);
      } catch (err) {
        console.error('Failed to initialize Supabase client:', err);
      }
    } else {
      console.log('Supabase credentials not configured in environment. Using robust local fallback database.');
    }
  }

  public getStatus() {
    return {
      supabaseConfigured: this.isSupabaseEnabled,
      supabaseUrl: process.env.SUPABASE_URL || null,
      usingFallback: !this.isSupabaseEnabled,
      sqlSchema: `
-- RUN THESE IN YOUR SUPABASE SQL EDITOR TO SETUP TABLES

CREATE TABLE IF NOT EXISTS students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  roll_number TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  parent_name TEXT NOT NULL,
  parent_phone TEXT NOT NULL,
  parent_email TEXT NOT NULL,
  class_name TEXT NOT NULL,
  section TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Confirmed',
  parent_pin TEXT DEFAULT '123456',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS fees (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  term TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  due_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  paid_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS broadcasts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  recipient_group TEXT NOT NULL,
  subject TEXT NOT NULL,
  content TEXT NOT NULL,
  delivery_count INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'Sent',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS notices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  target_audience TEXT NOT NULL DEFAULT 'All Parents',
  status TEXT NOT NULL DEFAULT 'Published',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
      `
    };
  }

  // --- Students API ---
  public async getStudents(): Promise<Student[]> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        const { data, error } = await this.client.from('students').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        return data as Student[];
      } catch (err: any) {
        console.warn('Supabase students table fetch error, falling back to local database. Error:', err.message);
      }
    }
    return loadLocalData().students;
  }

  public async getStudentByPhone(phone: string): Promise<Student | null> {
    const students = await this.getStudents();
    const cleanPhone = phone.replace(/[\s\-\+\(\)]/g, '');
    const found = students.find(s => {
      const sPhone = s.parent_phone.replace(/[\s\-\+\(\)]/g, '');
      return sPhone === cleanPhone || sPhone.endsWith(cleanPhone) || cleanPhone.endsWith(sPhone);
    });
    return found || null;
  }

  public async addStudent(student: Student): Promise<Student> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        // Remove mock/text id if present to allow DB auto-generate uuid
        const { id, ...supabaseData } = student;
        const { data, error } = await this.client.from('students').insert([supabaseData]).select();
        if (error) throw error;
        if (data && data[0]) return data[0] as Student;
      } catch (err: any) {
        console.warn('Supabase student insert error, inserting locally. Error:', err.message);
      }
    }
    const local = loadLocalData();
    const newStudent = { ...student, id: 's_' + Date.now(), created_at: new Date().toISOString() };
    local.students.push(newStudent);
    saveLocalData(local);
    return newStudent;
  }

  public async updateStudent(id: string, student: Partial<Student>): Promise<Student | null> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        const { data, error } = await this.client.from('students').update(student).eq('id', id).select();
        if (error) throw error;
        if (data && data[0]) return data[0] as Student;
      } catch (err: any) {
        console.warn('Supabase student update error, updating locally. Error:', err.message);
      }
    }
    const local = loadLocalData();
    const index = local.students.findIndex(s => s.id === id);
    if (index !== -1) {
      local.students[index] = { ...local.students[index], ...student };
      saveLocalData(local);
      return local.students[index];
    }
    return null;
  }

  public async deleteStudent(id: string): Promise<boolean> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        const { error } = await this.client.from('students').delete().eq('id', id);
        if (error) throw error;
        return true;
      } catch (err: any) {
        console.warn('Supabase student delete error, deleting locally. Error:', err.message);
      }
    }
    const local = loadLocalData();
    const initialLen = local.students.length;
    local.students = local.students.filter(s => s.id !== id);
    // Also cascade delete fees
    local.fees = local.fees.filter(f => f.student_id !== id);
    saveLocalData(local);
    return local.students.length < initialLen;
  }

  // --- Fees API ---
  public async getFees(): Promise<Fee[]> {
    const students = await this.getStudents();
    const studentMap = new Map(students.map(s => [s.id, s]));

    if (this.isSupabaseEnabled && this.client) {
      try {
        const { data, error } = await this.client.from('fees').select('*');
        if (error) throw error;
        return (data as Fee[]).map(f => ({
          ...f,
          student_name: studentMap.get(f.student_id)?.name || 'Unknown Student',
          student_roll: studentMap.get(f.student_id)?.roll_number || 'N/A'
        }));
      } catch (err: any) {
        console.warn('Supabase fees fetch error, falling back to local. Error:', err.message);
      }
    }

    const local = loadLocalData();
    return local.fees.map(f => ({
      ...f,
      student_name: studentMap.get(f.student_id)?.name || 'Unknown Student',
      student_roll: studentMap.get(f.student_id)?.roll_number || 'N/A'
    }));
  }

  public async addFee(fee: Fee): Promise<Fee> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        const { id, student_name, student_roll, ...supabaseData } = fee;
        const { data, error } = await this.client.from('fees').insert([supabaseData]).select();
        if (error) throw error;
        if (data && data[0]) return data[0] as Fee;
      } catch (err: any) {
        console.warn('Supabase fee insert error, inserting locally. Error:', err.message);
      }
    }
    const local = loadLocalData();
    const newFee = { ...fee, id: 'f_' + Date.now() };
    local.fees.push(newFee);
    saveLocalData(local);
    return newFee;
  }

  public async updateFee(id: string, fee: Partial<Fee>): Promise<Fee | null> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        const { student_name, student_roll, ...supabaseData } = fee;
        const { data, error } = await this.client.from('fees').update(supabaseData).eq('id', id).select();
        if (error) throw error;
        if (data && data[0]) return data[0] as Fee;
      } catch (err: any) {
        console.warn('Supabase fee update error, updating locally. Error:', err.message);
      }
    }
    const local = loadLocalData();
    const index = local.fees.findIndex(f => f.id === id);
    if (index !== -1) {
      local.fees[index] = { ...local.fees[index], ...fee };
      saveLocalData(local);
      return local.fees[index];
    }
    return null;
  }

  // --- Notices API ---
  public async getNotices(): Promise<Notice[]> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        const { data, error } = await this.client.from('notices').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        return data as Notice[];
      } catch (err: any) {
        console.warn('Supabase notices fetch error, falling back locally. Error:', err.message);
      }
    }
    return loadLocalData().notices.sort((a, b) => {
      const tA = a.created_at ? new Date(a.created_at).getTime() : 0;
      const tB = b.created_at ? new Date(b.created_at).getTime() : 0;
      return tB - tA;
    });
  }

  public async addNotice(notice: Notice): Promise<Notice> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        const { id, ...supabaseData } = notice;
        const { data, error } = await this.client.from('notices').insert([supabaseData]).select();
        if (error) throw error;
        if (data && data[0]) return data[0] as Notice;
      } catch (err: any) {
        console.warn('Supabase notice insert error, inserting locally. Error:', err.message);
      }
    }
    const local = loadLocalData();
    const newNotice = { ...notice, id: 'n_' + Date.now(), created_at: new Date().toISOString() };
    local.notices.push(newNotice);
    saveLocalData(local);
    return newNotice;
  }

  public async updateNotice(id: string, notice: Partial<Notice>): Promise<Notice | null> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        const { data, error } = await this.client.from('notices').update(notice).eq('id', id).select();
        if (error) throw error;
        if (data && data[0]) return data[0] as Notice;
      } catch (err: any) {
        console.warn('Supabase notice update error, updating locally. Error:', err.message);
      }
    }
    const local = loadLocalData();
    const index = local.notices.findIndex(n => n.id === id);
    if (index !== -1) {
      local.notices[index] = { ...local.notices[index], ...notice };
      saveLocalData(local);
      return local.notices[index];
    }
    return null;
  }

  public async deleteNotice(id: string): Promise<boolean> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        const { error } = await this.client.from('notices').delete().eq('id', id);
        if (error) throw error;
        return true;
      } catch (err: any) {
        console.warn('Supabase notice delete error, deleting locally. Error:', err.message);
      }
    }
    const local = loadLocalData();
    const initialLen = local.notices.length;
    local.notices = local.notices.filter(n => n.id !== id);
    saveLocalData(local);
    return local.notices.length < initialLen;
  }

  // --- Broadcasts API ---
  public async getBroadcasts(): Promise<Broadcast[]> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        const { data, error } = await this.client.from('broadcasts').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        return data as Broadcast[];
      } catch (err: any) {
        console.warn('Supabase broadcasts fetch error, falling back locally. Error:', err.message);
      }
    }
    return loadLocalData().broadcasts.sort((a, b) => {
      const tA = a.created_at ? new Date(a.created_at).getTime() : 0;
      const tB = b.created_at ? new Date(b.created_at).getTime() : 0;
      return tB - tA;
    });
  }

  public async addBroadcast(broadcast: Broadcast): Promise<Broadcast> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        const { id, ...supabaseData } = broadcast;
        const { data, error } = await this.client.from('broadcasts').insert([supabaseData]).select();
        if (error) throw error;
        if (data && data[0]) return data[0] as Broadcast;
      } catch (err: any) {
        console.warn('Supabase broadcast insert error, inserting locally. Error:', err.message);
      }
    }
    const local = loadLocalData();
    const newBroadcast = { ...broadcast, id: 'b_' + Date.now(), created_at: new Date().toISOString() };
    local.broadcasts.push(newBroadcast);
    saveLocalData(local);
    return newBroadcast;
  }

  // --- Attendance API ---
  public async getAttendance(): Promise<Attendance[]> {
    const students = await this.getStudents();
    const studentMap = new Map(students.map(s => [s.id, s]));

    if (this.isSupabaseEnabled && this.client) {
      try {
        const { data, error } = await this.client.from('attendance').select('*').order('date', { ascending: false });
        if (error) throw error;
        return (data as Attendance[]).map(att => ({
          ...att,
          student_name: studentMap.get(att.student_id)?.name || 'Unknown Student',
          student_roll: studentMap.get(att.student_id)?.roll_number || 'N/A'
        }));
      } catch (err: any) {
        console.warn('Supabase attendance fetch error, falling back locally. Error:', err.message);
      }
    }

    const local = loadLocalData();
    const list = local.attendance || [];
    return list.map(att => ({
      ...att,
      student_name: studentMap.get(att.student_id)?.name || 'Unknown Student',
      student_roll: studentMap.get(att.student_id)?.roll_number || 'N/A'
    }));
  }

  public async saveAttendanceBatch(records: Attendance[]): Promise<boolean> {
    if (this.isSupabaseEnabled && this.client) {
      try {
        // Clean any virtual fields
        const cleanRecords = records.map(({ student_name, student_roll, id, ...r }) => r);
        
        // Delete existing for the same date & student list to avoid duplicates
        for (const r of records) {
          await this.client.from('attendance').delete().eq('date', r.date).eq('student_id', r.student_id);
        }
        
        const { error } = await this.client.from('attendance').insert(cleanRecords);
        if (error) throw error;
        return true;
      } catch (err: any) {
        console.warn('Supabase attendance batch save error, falling back locally. Error:', err.message);
      }
    }

    const local = loadLocalData();
    if (!local.attendance) {
      local.attendance = [];
    }

    for (const record of records) {
      const idx = local.attendance.findIndex(
        att => att.date === record.date && att.student_id === record.student_id
      );
      const cleanRecord = {
        id: record.id || 'att_' + Math.random().toString(36).substr(2, 9),
        student_id: record.student_id,
        class_name: record.class_name,
        section: record.section,
        date: record.date,
        status: record.status,
        remarks: record.remarks || ''
      };
      if (idx !== -1) {
        local.attendance[idx] = cleanRecord;
      } else {
        local.attendance.push(cleanRecord);
      }
    }

    saveLocalData(local);
    return true;
  }
}

export const db = new DbManager();
