const mongoose  = require('mongoose');
const bcrypt    = require('bcryptjs');
const dotenv    = require('dotenv');
dotenv.config();

const User         = require('../models/User');
const Class        = require('../models/Class');
const Exam         = require('../models/Exam');
const Result       = require('../models/Result');
const Fee          = require('../models/Fee');
const Material     = require('../models/Material');
const Notification = require('../models/Notification');
const Attendance   = require('../models/Attendance');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Promise.all([User, Class, Exam, Result, Fee, Material, Notification, Attendance].map(M => M.deleteMany({})));
    console.log('🗑️  Cleared existing data');

    // Create Users
    const adminUser = await User.create({ name: 'Alex Morgan',    email: 'admin@school.edu',   password: 'password', role: 'admin',   phone: '+1-555-0101' });
    const teacher1  = await User.create({ name: 'Dr. Sarah Lee',  email: 'teacher@school.edu', password: 'password', role: 'teacher', phone: '+1-555-0102', subject: 'Mathematics', experience: '8 yrs' });
    const teacher2  = await User.create({ name: 'Mr. James Brown', email: 'james@school.edu',  password: 'password', role: 'teacher', phone: '+1-555-0302', subject: 'Science',     experience: '5 yrs' });
    const teacher3  = await User.create({ name: 'Ms. Emily Clark', email: 'emily@school.edu',  password: 'password', role: 'teacher', phone: '+1-555-0303', subject: 'English',     experience: '10 yrs' });

    const student1  = await User.create({ name: 'Ethan Carter',   email: 'student@school.edu', password: 'password', role: 'student', phone: '+1-555-0103', class: '10-A', rollNo: 'STU-001' });
    const student2  = await User.create({ name: 'Sofia Martinez', email: 'sofia@mail.com',     password: 'password', role: 'student', phone: '+1-555-0202', class: '10-A', rollNo: 'STU-002' });
    const student3  = await User.create({ name: 'Liam Johnson',   email: 'liam@mail.com',      password: 'password', role: 'student', phone: '+1-555-0203', class: '10-B', rollNo: 'STU-003' });
    const student4  = await User.create({ name: 'Ava Thompson',   email: 'ava@mail.com',       password: 'password', role: 'student', phone: '+1-555-0204', class: '9-A',  rollNo: 'STU-004' });

    const parent    = await User.create({ name: 'Linda Carter',   email: 'parent@school.edu',  password: 'password', role: 'parent',  phone: '+1-555-0104', childName: 'Ethan Carter', childClass: '10-A' });

    console.log('👥 Users created');

    // Create Classes
    const class10A = await Class.create({ name: '10-A', grade: '10', section: 'A', teacher: teacher1._id, subjects: ['Math','Science','English','History','CS'],    students: [student1._id, student2._id] });
    const class10B = await Class.create({ name: '10-B', grade: '10', section: 'B', teacher: teacher2._id, subjects: ['Math','Science','English','History','Art'],   students: [student3._id] });
    const class9A  = await Class.create({ name: '9-A',  grade: '9',  section: 'A', teacher: teacher3._id, subjects: ['Math','Science','English','Geography','PE'],  students: [student4._id] });

    console.log('🏫 Classes created');

    // Create Exams
    const exam1 = await Exam.create({ title: 'Mid-Term Math',   subject: 'Mathematics', class: class10A._id, date: '2026-04-10', totalMarks: 100, type: 'midterm',  status: 'upcoming',   createdBy: teacher1._id });
    const exam2 = await Exam.create({ title: 'English Final',   subject: 'English',     class: class9A._id,  date: '2026-03-20', totalMarks: 100, type: 'final',    status: 'completed',  createdBy: teacher3._id });
    const exam3 = await Exam.create({ title: 'Science Quiz',    subject: 'Science',     class: class10A._id, date: '2026-03-28', totalMarks: 50,  type: 'quiz',     status: 'upcoming',   createdBy: teacher2._id });

    console.log('📝 Exams created');

    // Create Results
    await Result.create({ student: student1._id, exam: exam2._id, marks: 88, totalMarks: 100, gradedBy: teacher3._id });
    await Result.create({ student: student2._id, exam: exam2._id, marks: 74, totalMarks: 100, gradedBy: teacher3._id });

    console.log('📊 Results created');

    // Create Fees
    const today = new Date();
    const dueDate = new Date(today.getFullYear(), today.getMonth(), 1);
    await Fee.create({ student: student1._id, type: 'Tuition', amount: 1500, paid: 1500, month: 'March 2026', dueDate, createdBy: adminUser._id });
    await Fee.create({ student: student2._id, type: 'Tuition', amount: 1500, paid: 0,    month: 'March 2026', dueDate, createdBy: adminUser._id });
    await Fee.create({ student: student3._id, type: 'Tuition', amount: 1500, paid: 750,  month: 'March 2026', dueDate, createdBy: adminUser._id });

    console.log('💰 Fees created');

    // Create Materials
    await Material.create({ title: 'Algebra Fundamentals', subject: 'Mathematics', class: class10A._id, fileURL: '/uploads/algebra.pdf',   fileType: 'PDF',  fileSize: '2.4 MB', uploadedBy: teacher1._id });
    await Material.create({ title: 'Grammar Rules Guide',  subject: 'English',     class: class9A._id,  fileURL: '/uploads/grammar.pdf',   fileType: 'PDF',  fileSize: '890 KB', uploadedBy: teacher3._id });
    await Material.create({ title: 'World War II Summary', subject: 'History',     class: class10A._id, fileURL: '/uploads/ww2.pptx',      fileType: 'PPT',  fileSize: '5.2 MB', uploadedBy: adminUser._id });

    console.log('📚 Materials created');

    // Create Notifications
    await Notification.create({ message: 'Mid-Term exams scheduled for April 10-20', type: 'info',    roles: ['student','parent','teacher'], sender: adminUser._id });
    await Notification.create({ message: 'Fee payment due for March 2026',           type: 'warning', roles: ['student','parent'],           sender: adminUser._id });
    await Notification.create({ message: 'Welcome to EduManage system!',             type: 'success', roles: ['admin','teacher','student','parent'], sender: adminUser._id });

    console.log('🔔 Notifications created');

    // Create Attendance records
    const attendDate = new Date();
    attendDate.setHours(0,0,0,0);
    await Attendance.create({ student: student1._id, class: class10A._id, date: attendDate, status: 'present', markedBy: teacher1._id });
    await Attendance.create({ student: student2._id, class: class10A._id, date: attendDate, status: 'present', markedBy: teacher1._id });
    await Attendance.create({ student: student3._id, class: class10B._id, date: attendDate, status: 'absent',  markedBy: teacher2._id });

    console.log('✅ Attendance created');
    console.log('\n🎉 Database seeded successfully!\n');
    console.log('Demo credentials (password: "password"):');
    console.log('  Admin:   admin@school.edu');
    console.log('  Teacher: teacher@school.edu');
    console.log('  Student: student@school.edu');
    console.log('  Parent:  parent@school.edu');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
};

seed();
