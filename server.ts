import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './server/db';
import { sendEmail } from './server/email';
import { Student, Fee, Broadcast, Notice } from './src/types';

async function startServer() {
  const app = express();
  app.use(express.json());

  // --- API Routes ---

  // 1. Database and Environment Status
  app.get('/api/status', (req, res) => {
    res.json(db.getStatus());
  });

  // 2. Auth Endpoints
  app.post('/api/auth/admin-login', (req, res) => {
    const { username, password } = req.body;
    
    // Simple role-based login matching Admin and Teacher personas
    if (username === 'admin' && password === 'admin') {
      return res.json({
        success: true,
        user: { id: 'admin1', username: 'admin', role: 'Admin', name: 'Dr. Eleanor Vance (Principal)' }
      });
    } else if (username === 'teacher' && password === 'teacher') {
      return res.json({
        success: true,
        user: { id: 'teacher1', username: 'teacher', role: 'Teacher', name: 'Arthur Pendelton (Senior Master)' }
      });
    }

    return res.status(401).json({ success: false, message: 'Invalid admin or teacher credentials. Tip: Use admin/admin or teacher/teacher.' });
  });

  app.post('/api/auth/parent-login', async (req, res) => {
    const { phone, password } = req.body;
    if (!phone || !password) {
      return res.status(400).json({ success: false, message: 'Phone number and PIN/password are required.' });
    }

    try {
      const student = await db.getStudentByPhone(phone);
      if (!student) {
        return res.status(404).json({ success: false, message: 'No student found registered with this parent phone number.' });
      }

      // Lite Auth PIN verification (default pin '123456' if not specified)
      const correctPin = student.parent_pin || '123456';
      if (password === correctPin || password === '123456') {
        // Fetch student's fee details
        const allFees = await db.getFees();
        const studentFees = allFees.filter(f => f.student_id === student.id);
        
        // Fetch student's attendance details
        const allAttendance = await db.getAttendance();
        const studentAttendance = allAttendance.filter(a => a.student_id === student.id);

        // Fetch notices matching target audience
        const allNotices = await db.getNotices();
        const relevantNotices = allNotices.filter(n => 
          n.status === 'Published' && 
          (n.target_audience === 'All Parents' || n.target_audience === 'Global')
        );

        return res.json({
          success: true,
          student,
          fees: studentFees,
          notices: relevantNotices,
          attendance: studentAttendance
        });
      }

      return res.status(401).json({ success: false, message: 'Invalid Parent PIN/password. Tip: Default is 123456.' });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  });

  // 3. Student Roster CRUD
  app.get('/api/students', async (req, res) => {
    try {
      const students = await db.getStudents();
      res.json(students);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.post('/api/students', async (req, res) => {
    try {
      const studentData: Student = req.body;
      if (!studentData.roll_number || !studentData.name || !studentData.parent_phone) {
        return res.status(400).json({ message: 'Missing required student details.' });
      }
      
      const newStudent = await db.addStudent({
        ...studentData,
        parent_pin: studentData.parent_pin || '123456' // set default PIN
      });

      // Create a default pending fee for the new student to make tracking easy
      await db.addFee({
        student_id: newStudent.id!,
        term: 'Term 2',
        amount: 12500,
        due_date: '2024-01-10',
        status: 'Pending'
      });

      res.status(210).json(newStudent);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.put('/api/students/:id', async (req, res) => {
    try {
      const updated = await db.updateStudent(req.params.id, req.body);
      if (!updated) return res.status(404).json({ message: 'Student not found.' });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.delete('/api/students/:id', async (req, res) => {
    try {
      const success = await db.deleteStudent(req.params.id);
      if (!success) return res.status(404).json({ message: 'Student not found.' });
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // Bulk Student Import
  app.post('/api/students/bulk', async (req, res) => {
    const { students } = req.body;
    if (!Array.isArray(students)) {
      return res.status(400).json({ message: 'Invalid payload: students list must be an array.' });
    }

    try {
      const imported: Student[] = [];
      for (const s of students) {
        if (s.name && s.roll_number && s.parent_phone) {
          const inserted = await db.addStudent({
            roll_number: s.roll_number,
            name: s.name,
            parent_name: s.parent_name || 'Guardian',
            parent_phone: s.parent_phone,
            parent_email: s.parent_email || '',
            class_name: s.class_name || '10',
            section: s.section || 'A',
            status: s.status || 'Confirmed',
            parent_pin: s.parent_pin || '123456'
          });

          // Add a default pending fee for imported student
          await db.addFee({
            student_id: inserted.id!,
            term: 'Term 2',
            amount: 15000,
            due_date: '2024-01-10',
            status: 'Pending'
          });

          imported.push(inserted);
        }
      }
      res.json({ success: true, count: imported.length, imported });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // 4. Fee Management CRUD
  app.get('/api/fees', async (req, res) => {
    try {
      const fees = await db.getFees();
      res.json(fees);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.post('/api/fees', async (req, res) => {
    try {
      const feeData: Fee = req.body;
      const newFee = await db.addFee(feeData);
      res.status(201).json(newFee);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.put('/api/fees/:id', async (req, res) => {
    try {
      const updated = await db.updateFee(req.params.id, req.body);
      if (!updated) return res.status(404).json({ message: 'Fee record not found.' });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // Batch Fee Creation / Template generation per Class
  app.post('/api/fees/batch-create', async (req, res) => {
    const { class_name, term, amount, due_date } = req.body;
    if (!class_name || !term || !amount || !due_date) {
      return res.status(400).json({ message: 'Missing batch parameters (class_name, term, amount, due_date).' });
    }

    try {
      const students = await db.getStudents();
      const filtered = students.filter(s => s.class_name === class_name);
      
      const created: Fee[] = [];
      for (const s of filtered) {
        const fee = await db.addFee({
          student_id: s.id!,
          term,
          amount: Number(amount),
          due_date,
          status: 'Pending'
        });
        created.push(fee);
      }

      res.json({ success: true, count: created.length, created });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // 5. Parent Broadcast Messaging
  app.get('/api/broadcasts', async (req, res) => {
    try {
      const broadcasts = await db.getBroadcasts();
      res.json(broadcasts);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.post('/api/broadcasts', async (req, res) => {
    const { recipient_group, subject, content } = req.body;
    if (!recipient_group || !subject || !content) {
      return res.status(400).json({ message: 'Recipient group, subject, and content are required.' });
    }

    try {
      // Find matching student records and extract parent emails
      const students = await db.getStudents();
      const fees = await db.getFees();
      
      let targets: Student[] = [];

      if (recipient_group === 'all') {
        targets = students;
      } else if (recipient_group === 'overdue') {
        const overdueStudentIds = new Set(fees.filter(f => f.status === 'Overdue').map(f => f.student_id));
        targets = students.filter(s => overdueStudentIds.has(s.id!));
      } else if (recipient_group.startsWith('class-')) {
        const className = recipient_group.replace('class-', '');
        targets = students.filter(s => s.class_name === className);
      } else if (recipient_group === 'staff') {
        // Staff dummy broadcast list
        targets = [
          { name: 'Teacher Pendelton', parent_name: 'Staff', parent_phone: '', parent_email: 'arthur.teacher@thejusschool.edu.in', class_name: '', section: '', status: 'Confirmed', roll_number: '' },
          { name: 'Sarah Jenkins', parent_name: 'Staff', parent_phone: '', parent_email: 'sarah.art@thejusschool.edu.in', class_name: '', section: '', status: 'Confirmed', roll_number: '' }
        ];
      }

      // Filter target parents that have valid emails
      const emails = targets.map(t => t.parent_email).filter(email => email && email.includes('@'));

      let sendResult: { success: boolean; message: string; method: 'resend' | 'simulated' } = { 
        success: true, 
        message: 'No parents found with valid emails.', 
        method: 'simulated' 
      };
      
      if (emails.length > 0) {
        // Compose standard school styling wrapped around HTML
        const htmlLayout = `
          <div style="font-family: 'Public Sans', sans-serif; max-width: 600px; margin: 0 auto; background-color: #F7F2E9; border: 1px solid rgba(4, 21, 52, 0.15); padding: 30px; border-radius: 4px;">
            <div style="border-bottom: 2px solid #041534; padding-bottom: 15px; margin-bottom: 20px;">
              <h1 style="color: #041534; font-family: 'Source Serif 4', serif; margin: 0; font-size: 24px;">Thejus English Medium School</h1>
              <p style="color: #835400; margin: 5px 0 0 0; text-transform: uppercase; font-size: 11px; letter-spacing: 2px; font-weight: bold;">Official Parent Circular</p>
            </div>
            
            <div style="color: #1d1c16; font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
              ${content.replace(/\n/g, '<br/>')}
            </div>

            <div style="border-top: 1px dashed rgba(4, 21, 52, 0.2); padding-top: 15px; font-size: 12px; color: #45464e; text-align: center;">
              <p style="margin: 0;">This is an official communication dispatched from the School Registry.</p>
              <p style="margin: 5px 0 0 0; font-weight: bold;">Thejus English Medium School, Kottayam, Kerala</p>
            </div>
          </div>
        `;

        sendResult = await sendEmail({
          to: emails,
          subject: `[CIRCULAR] ${subject}`,
          html: htmlLayout
        });
      }

      // Log broadcast in DB
      const broadcastLog = await db.addBroadcast({
        recipient_group,
        subject,
        content,
        delivery_count: emails.length,
        status: sendResult.success ? 'Sent' : 'Failed'
      });

      res.json({
        success: sendResult.success,
        message: sendResult.message,
        method: sendResult.method,
        log: broadcastLog,
        recipient_count: emails.length,
        recipients_list: emails
      });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // 6. Notice Board CRUD
  app.get('/api/notices', async (req, res) => {
    try {
      const notices = await db.getNotices();
      res.json(notices);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.post('/api/notices', async (req, res) => {
    try {
      const noticeData: Notice = req.body;
      if (!noticeData.title || !noticeData.content) {
        return res.status(400).json({ message: 'Title and content are required for publishing a notice.' });
      }
      const newNotice = await db.addNotice(noticeData);
      res.status(201).json(newNotice);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.put('/api/notices/:id', async (req, res) => {
    try {
      const updated = await db.updateNotice(req.params.id, req.body);
      if (!updated) return res.status(404).json({ message: 'Notice not found.' });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.delete('/api/notices/:id', async (req, res) => {
    try {
      const success = await db.deleteNotice(req.params.id);
      if (!success) return res.status(404).json({ message: 'Notice not found.' });
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // 7. Attendance API
  app.get('/api/attendance', async (req, res) => {
    try {
      const list = await db.getAttendance();
      res.json(list);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.post('/api/attendance/batch', async (req, res) => {
    try {
      const { records } = req.body;
      if (!Array.isArray(records)) {
        return res.status(400).json({ message: 'Payload must contain a "records" array.' });
      }
      const success = await db.saveAttendanceBatch(records);
      res.json({ success, count: records.length });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });


  // --- Vite / Static Files Mounting ---

  const PORT = 3000;

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
