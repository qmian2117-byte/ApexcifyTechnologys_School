export const mockUsers = {
  admin:   { _id: 'u1', name: 'Alex Morgan', email: 'admin@school.edu',   role: 'admin',   avatar: null, phone: '+1-555-0101', subject: null },
  teacher: { _id: 'u2', name: 'Dr. Sarah Lee', email: 'teacher@school.edu', role: 'teacher', avatar: null, phone: '+1-555-0102', subject: 'Mathematics' },
  student: { _id: 'u3', name: 'Ethan Carter',  email: 'student@school.edu', role: 'student', avatar: null, phone: '+1-555-0103', class: '10-A', rollNo: 'STU-2024-003' },
  parent:  { _id: 'u4', name: 'Linda Carter',  email: 'parent@school.edu',  role: 'parent',  avatar: null, phone: '+1-555-0104', childName: 'Ethan Carter', childClass: '10-A' },
};

export const mockClasses = [
  { _id: 'c1', name: '10-A', section: 'A', grade: '10', teacher: 'Dr. Sarah Lee', students: 32, subjects: ['Math', 'Science', 'English', 'History', 'CS'] },
  { _id: 'c2', name: '10-B', section: 'B', grade: '10', teacher: 'Mr. James Brown', students: 28, subjects: ['Math', 'Science', 'English', 'History', 'Art'] },
  { _id: 'c3', name: '9-A',  section: 'A', grade: '9',  teacher: 'Ms. Emily Clark', students: 30, subjects: ['Math', 'Science', 'English', 'Geography', 'PE'] },
  { _id: 'c4', name: '9-B',  section: 'B', grade: '9',  teacher: 'Dr. Robert Kim',  students: 27, subjects: ['Math', 'Biology', 'English', 'Chemistry', 'Art'] },
  { _id: 'c5', name: '8-A',  section: 'A', grade: '8',  teacher: 'Ms. Anna White',  students: 35, subjects: ['Math', 'Science', 'English', 'Geography', 'Music'] },
];

export const mockStudents = [
  { _id: 's1', name: 'Ethan Carter',   rollNo: 'STU-001', class: '10-A', email: 'ethan@mail.com',   phone: '555-0201', status: 'active', attendance: 92, gpa: 3.8 },
  { _id: 's2', name: 'Sofia Martinez', rollNo: 'STU-002', class: '10-A', email: 'sofia@mail.com',   phone: '555-0202', status: 'active', attendance: 88, gpa: 3.6 },
  { _id: 's3', name: 'Liam Johnson',   rollNo: 'STU-003', class: '10-B', email: 'liam@mail.com',    phone: '555-0203', status: 'active', attendance: 95, gpa: 4.0 },
  { _id: 's4', name: 'Ava Thompson',   rollNo: 'STU-004', class: '9-A',  email: 'ava@mail.com',     phone: '555-0204', status: 'active', attendance: 85, gpa: 3.4 },
  { _id: 's5', name: 'Noah Williams',  rollNo: 'STU-005', class: '9-B',  email: 'noah@mail.com',    phone: '555-0205', status: 'inactive', attendance: 70, gpa: 2.9 },
  { _id: 's6', name: 'Isabella Davis', rollNo: 'STU-006', class: '8-A',  email: 'isabella@mail.com', phone: '555-0206', status: 'active', attendance: 97, gpa: 3.9 },
  { _id: 's7', name: 'James Wilson',   rollNo: 'STU-007', class: '10-A', email: 'james@mail.com',   phone: '555-0207', status: 'active', attendance: 80, gpa: 3.2 },
  { _id: 's8', name: 'Mia Anderson',   rollNo: 'STU-008', class: '9-A',  email: 'mia@mail.com',     phone: '555-0208', status: 'active', attendance: 91, gpa: 3.7 },
];

export const mockTeachers = [
  { _id: 't1', name: 'Dr. Sarah Lee',    subject: 'Mathematics', email: 'sarah@school.edu',  phone: '555-0301', classes: ['10-A','10-B'], experience: '8 yrs', status: 'active' },
  { _id: 't2', name: 'Mr. James Brown',  subject: 'Science',     email: 'james@school.edu',  phone: '555-0302', classes: ['10-B','9-A'], experience: '5 yrs', status: 'active' },
  { _id: 't3', name: 'Ms. Emily Clark',  subject: 'English',     email: 'emily@school.edu',  phone: '555-0303', classes: ['9-A','9-B'],  experience: '10 yrs', status: 'active' },
  { _id: 't4', name: 'Dr. Robert Kim',   subject: 'Chemistry',   email: 'robert@school.edu', phone: '555-0304', classes: ['9-B'],        experience: '12 yrs', status: 'active' },
  { _id: 't5', name: 'Ms. Anna White',   subject: 'History',     email: 'anna@school.edu',   phone: '555-0305', classes: ['8-A'],        experience: '6 yrs', status: 'active' },
];

export const mockAttendance = [
  { date: '2026-03-25', student: 'Ethan Carter',   class: '10-A', status: 'present' },
  { date: '2026-03-25', student: 'Sofia Martinez', class: '10-A', status: 'present' },
  { date: '2026-03-25', student: 'Liam Johnson',   class: '10-B', status: 'absent' },
  { date: '2026-03-25', student: 'Ava Thompson',   class: '9-A',  status: 'present' },
  { date: '2026-03-25', student: 'Noah Williams',  class: '9-B',  status: 'late' },
  { date: '2026-03-25', student: 'Isabella Davis', class: '8-A',  status: 'present' },
  { date: '2026-03-24', student: 'Ethan Carter',   class: '10-A', status: 'present' },
  { date: '2026-03-24', student: 'Sofia Martinez', class: '10-A', status: 'absent' },
];

export const mockExams = [
  { _id: 'e1', title: 'Mid-Term Math',    subject: 'Mathematics', class: '10-A', date: '2026-04-10', total: 100, type: 'midterm',  status: 'upcoming' },
  { _id: 'e2', title: 'Science Quiz',     subject: 'Science',     class: '10-A', date: '2026-03-28', total: 50,  type: 'quiz',     status: 'upcoming' },
  { _id: 'e3', title: 'English Final',    subject: 'English',     class: '9-A',  date: '2026-03-20', total: 100, type: 'final',    status: 'completed' },
  { _id: 'e4', title: 'History Test',     subject: 'History',     class: '8-A',  date: '2026-03-15', total: 75,  type: 'test',     status: 'completed' },
  { _id: 'e5', title: 'Chemistry Final',  subject: 'Chemistry',   class: '9-B',  date: '2026-04-20', total: 100, type: 'final',    status: 'upcoming' },
];

export const mockResults = [
  { _id: 'r1', student: 'Ethan Carter',   exam: 'English Final',   subject: 'English',     marks: 88, total: 100, grade: 'A',  percentage: 88 },
  { _id: 'r2', student: 'Sofia Martinez', exam: 'English Final',   subject: 'English',     marks: 74, total: 100, grade: 'B',  percentage: 74 },
  { _id: 'r3', student: 'Liam Johnson',   exam: 'History Test',    subject: 'History',     marks: 68, total: 75,  grade: 'A-', percentage: 91 },
  { _id: 'r4', student: 'Ava Thompson',   exam: 'History Test',    subject: 'History',     marks: 52, total: 75,  grade: 'C+', percentage: 69 },
  { _id: 'r5', student: 'Ethan Carter',   exam: 'History Test',    subject: 'History',     marks: 71, total: 75,  grade: 'A+', percentage: 95 },
];

export const mockFees = [
  { _id: 'f1', student: 'Ethan Carter',   amount: 1500, paid: 1500, due: 0,    dueDate: '2026-03-01', status: 'paid',    type: 'Tuition',      month: 'March 2026' },
  { _id: 'f2', student: 'Sofia Martinez', amount: 1500, paid: 0,    due: 1500, dueDate: '2026-03-01', status: 'unpaid',  type: 'Tuition',      month: 'March 2026' },
  { _id: 'f3', student: 'Liam Johnson',   amount: 1500, paid: 750,  due: 750,  dueDate: '2026-03-01', status: 'partial', type: 'Tuition',      month: 'March 2026' },
  { _id: 'f4', student: 'Ava Thompson',   amount: 200,  paid: 200,  due: 0,    dueDate: '2026-03-15', status: 'paid',    type: 'Library Fee',  month: 'March 2026' },
  { _id: 'f5', student: 'Noah Williams',  amount: 1500, paid: 0,    due: 1500, dueDate: '2026-02-01', status: 'overdue', type: 'Tuition',      month: 'Feb 2026' },
];

export const mockMaterials = [
  { _id: 'm1', title: 'Algebra Fundamentals', subject: 'Mathematics', class: '10-A', type: 'PDF',   size: '2.4 MB', uploadedBy: 'Dr. Sarah Lee',    date: '2026-03-20', downloads: 28 },
  { _id: 'm2', title: 'Cell Biology Notes',   subject: 'Science',     class: '10-B', type: 'DOCX',  size: '1.1 MB', uploadedBy: 'Mr. James Brown',   date: '2026-03-19', downloads: 15 },
  { _id: 'm3', title: 'Grammar Rules Guide',  subject: 'English',     class: '9-A',  type: 'PDF',   size: '890 KB', uploadedBy: 'Ms. Emily Clark',   date: '2026-03-18', downloads: 22 },
  { _id: 'm4', title: 'World War II Summary', subject: 'History',     class: '8-A',  type: 'PPT',   size: '5.2 MB', uploadedBy: 'Ms. Anna White',    date: '2026-03-17', downloads: 19 },
  { _id: 'm5', title: 'Periodic Table PDF',   subject: 'Chemistry',   class: '9-B',  type: 'PDF',   size: '380 KB', uploadedBy: 'Dr. Robert Kim',    date: '2026-03-16', downloads: 31 },
];

export const mockNotifications = [
  { _id: 'n1', type: 'info',    message: 'Mid-Term exams scheduled for April 10-20', time: '2 hours ago',   read: false },
  { _id: 'n2', type: 'warning', message: 'Fee payment due for Sofia Martinez',        time: '5 hours ago',   read: false },
  { _id: 'n3', type: 'success', message: 'Attendance report for March generated',     time: '1 day ago',     read: true  },
  { _id: 'n4', type: 'info',    message: 'New study material uploaded: Algebra PDF',  time: '1 day ago',     read: true  },
  { _id: 'n5', type: 'warning', message: 'Noah Williams attendance below 75%',        time: '2 days ago',    read: true  },
];

export const mockTimetable = {
  '10-A': {
    Monday:    ['Math', 'English', 'Science', 'History', 'PE'],
    Tuesday:   ['Science', 'Math', 'English', 'CS', 'Art'],
    Wednesday: ['English', 'History', 'Math', 'Science', 'Music'],
    Thursday:  ['CS', 'Math', 'English', 'Science', 'PE'],
    Friday:    ['History', 'English', 'Math', 'Art', 'CS'],
  }
};

export const mockAdminStats = {
  totalStudents: 152,
  totalTeachers: 18,
  totalClasses: 12,
  totalRevenue: 228000,
  attendanceRate: 88.4,
  passRate: 94.2,
  pendingFees: 12500,
  newAdmissions: 8,
};

export const mockAttendanceChart = [
  { month: 'Oct', present: 88, absent: 12 },
  { month: 'Nov', present: 91, absent: 9  },
  { month: 'Dec', present: 85, absent: 15 },
  { month: 'Jan', present: 93, absent: 7  },
  { month: 'Feb', present: 89, absent: 11 },
  { month: 'Mar', present: 92, absent: 8  },
];

export const mockFeeChart = [
  { month: 'Oct', collected: 42000, pending: 8000  },
  { month: 'Nov', collected: 45000, pending: 5000  },
  { month: 'Dec', collected: 38000, pending: 12000 },
  { month: 'Jan', collected: 48000, pending: 2000  },
  { month: 'Feb', collected: 44000, pending: 6000  },
  { month: 'Mar', collected: 41000, pending: 9000  },
];
