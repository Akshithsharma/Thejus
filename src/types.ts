export interface Student {
  id?: string;
  roll_number: string;
  name: string;
  parent_name: string;
  parent_phone: string;
  parent_email: string;
  class_name: string;
  section: string;
  status: 'Confirmed' | 'Pending Doc' | 'Inquiry';
  parent_pin?: string; // lite login PIN/password
  created_at?: string;
}

export interface Fee {
  id?: string;
  student_id: string;
  student_name?: string; // populated for convenience
  student_roll?: string; // populated for convenience
  term: 'Term 1' | 'Term 2' | 'Term 3';
  amount: number;
  due_date: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  paid_date?: string;
}

export interface Broadcast {
  id?: string;
  recipient_group: string; // e.g. 'all', 'overdue', 'class-10'
  subject: string;
  content: string;
  created_at?: string;
  delivery_count: number;
  status: 'Sent' | 'Failed' | 'Draft';
  recipient_emails_count?: number;
}

export interface Notice {
  id?: string;
  title: string;
  content: string;
  target_audience: 'All Parents' | 'Senior Sec.' | 'Global' | 'Staff';
  status: 'Published' | 'Draft' | 'Archived';
  created_at?: string;
}

export interface AdminUser {
  id: string;
  username: string;
  role: 'Admin' | 'Teacher';
  name: string;
}

export interface Attendance {
  id?: string;
  student_id: string;
  student_name?: string;
  student_roll?: string;
  class_name: string;
  section: string;
  date: string; // YYYY-MM-DD
  status: 'Present' | 'Absent' | 'Late';
  remarks?: string;
}

