


const DEPARTMENTS_INIT = [
  { id: 'it', name: 'Information Technology', code: 'IT', icon: '💻', color: '#6366f1', students: 240, teachers: 12 },
  { id: 'cse', name: 'Computer Science & Engineering', code: 'CSE', icon: '🖥️', color: '#8b5cf6', students: 280, teachers: 15 },
  { id: 'ece', name: 'Electronics & Communication', code: 'ECE', icon: '📡', color: '#06b6d4', students: 200, teachers: 10 },
  { id: 'eee', name: 'Electrical & Electronics', code: 'EEE', icon: '⚡', color: '#f59e0b', students: 180, teachers: 9 },
  { id: 'mech', name: 'Mechanical Engineering', code: 'MECH', icon: '⚙️', color: '#ef4444', students: 220, teachers: 11 },
  { id: 'civil', name: 'Civil Engineering', code: 'CIVIL', icon: '🏗️', color: '#10b981', students: 190, teachers: 10 },
  { id: 'aids', name: 'AI & Data Science', code: 'AI&DS', icon: '🤖', color: '#a855f7', students: 160, teachers: 8 },
  { id: 'cyber', name: 'Cyber Security', code: 'CYBER', icon: '🔐', color: '#ec4899', students: 120, teachers: 7 },
  { id: 'biotech', name: 'Biotechnology', code: 'BIO', icon: '🧬', color: '#14b8a6', students: 140, teachers: 8 },
  { id: 'mba', name: 'Master of Business Admin', code: 'MBA', icon: '📊', color: '#f97316', students: 160, teachers: 10 },
];

const YEARS = [
  { id: 1, label: '1st Year' },
  { id: 2, label: '2nd Year' },
  { id: 3, label: '3rd Year' },
  { id: 4, label: '4th Year' },
];


const AppData = {
  departments: JSON.parse(localStorage.getItem('snh_departments') || 'null') || JSON.parse(JSON.stringify(DEPARTMENTS_INIT)),
  users: JSON.parse(localStorage.getItem('snh_users') || 'null') || [],
  materials: JSON.parse(localStorage.getItem('snh_materials') || '[]'),
  bookmarks: JSON.parse(localStorage.getItem('snh_bookmarks') || '[]'),
  recentlyViewed: JSON.parse(localStorage.getItem('snh_recent') || '[]'),
  notifications: JSON.parse(localStorage.getItem('snh_notifications') || 'null'),

  save(key) {
    const map = {
      departments: 'snh_departments',
      users: 'snh_users',
      materials: 'snh_materials',
      bookmarks: 'snh_bookmarks',
      recentlyViewed: 'snh_recent',
      notifications: 'snh_notifications',
    };
    if (map[key]) localStorage.setItem(map[key], JSON.stringify(this[key]));
  }
};


const DEPARTMENTS = AppData.departments;


if (AppData.users.length === 0) {
  AppData.users = [
    { id: 'admin1', username: 'admin', password: 'admin', name: 'Dr. Rajesh Sharma', role: 'admin', email: 'admin@smartnotes.edu', avatar: 'RS' },
    { id: 'teacher1', username: 'teacher', password: 'teacher', name: 'Prof. Anitha S', role: 'teacher', email: 'anitha@smartnotes.edu', avatar: 'AS', department: 'it' },
    { id: 'teacher2', username: 'ramesh', password: 'teacher', name: 'Dr. Ramesh Kumar', role: 'teacher', email: 'ramesh@smartnotes.edu', avatar: 'RK', department: 'cse' },
    { id: 'teacher3', username: 'vivek', password: 'teacher', name: 'Dr. Vivek P', role: 'teacher', email: 'vivek@smartnotes.edu', avatar: 'VP', department: 'ece' },
    { id: 'teacher4', username: 'meena', password: 'teacher', name: 'Prof. Meena R', role: 'teacher', email: 'meena@smartnotes.edu', avatar: 'MR', department: 'it' },
    { id: 'teacher5', username: 'senthil', password: 'teacher', name: 'Dr. Senthil K', role: 'teacher', email: 'senthil@smartnotes.edu', avatar: 'SK', department: 'aids' },
    { id: 'teacher6', username: 'lakshmi', password: 'teacher', name: 'Prof. Lakshmi N', role: 'teacher', email: 'lakshmi@smartnotes.edu', avatar: 'LN', department: 'cyber' },
    { id: 'student1', username: 'student', password: 'student', name: 'Arun Kumar', role: 'student', email: 'arun@smartnotes.edu', avatar: 'AK', department: 'it', year: 2 },
    { id: 'student2', username: 'priya', password: 'student', name: 'Priya Lakshmi', role: 'student', email: 'priya@smartnotes.edu', avatar: 'PL', department: 'cse', year: 3 },
    { id: 'student3', username: 'karthik', password: 'student', name: 'Karthik R', role: 'student', email: 'karthik@smartnotes.edu', avatar: 'KR', department: 'it', year: 1 },
    { id: 'student4', username: 'divya', password: 'student', name: 'Divya M', role: 'student', email: 'divya@smartnotes.edu', avatar: 'DM', department: 'ece', year: 2 },
    { id: 'student5', username: 'suresh', password: 'student', name: 'Suresh V', role: 'student', email: 'suresh@smartnotes.edu', avatar: 'SV', department: 'mech', year: 4 },
  ];
  AppData.save('users');
}


if (!AppData.notifications) {
  AppData.notifications = [
    { id: 'n1', title: 'Machine Learning — Unit 3 Notes uploaded', from: 'Prof. Anitha S', time: '2 hours ago', read: false },
    { id: 'n2', title: 'DBMS Lab Manual v2 uploaded', from: 'Dr. Ramesh Kumar', time: '5 hours ago', read: false },
    { id: 'n3', title: 'Data Structures — Linked Lists Video added', from: 'Dr. Vivek P', time: '1 day ago', read: true },
    { id: 'n4', title: 'Cloud Computing Syllabus 2026 available', from: 'Prof. Meena R', time: '1 day ago', read: true },
    { id: 'n5', title: 'AI Lab — Experiment 5 Guide uploaded', from: 'Prof. Anitha S', time: '2 days ago', read: true },
  ];
  AppData.save('notifications');
}


const USERS = AppData.users;
const ALL_USERS = AppData.users;


function addDepartment(dept) {
  dept.id = dept.code.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (AppData.departments.find(d => d.id === dept.id)) return false;
  dept.students = dept.students || 0;
  dept.teachers = dept.teachers || 0;
  AppData.departments.push(dept);
  AppData.save('departments');
  return true;
}

function updateDepartment(id, updates) {
  const idx = AppData.departments.findIndex(d => d.id === id);
  if (idx === -1) return false;
  Object.assign(AppData.departments[idx], updates);
  AppData.save('departments');
  return true;
}

function deleteDepartment(id) {
  const idx = AppData.departments.findIndex(d => d.id === id);
  if (idx === -1) return false;
  AppData.departments.splice(idx, 1);
  AppData.save('departments');
  return true;
}

function addUser(user) {
  user.id = 'u_' + Date.now();
  user.avatar = user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  if (!user.username) user.username = user.email.split('@')[0];
  if (!user.password) user.password = user.role;
  AppData.users.push(user);
  AppData.save('users');
  return true;
}

function updateUser(id, updates) {
  const idx = AppData.users.findIndex(u => u.id === id);
  if (idx === -1) return false;
  Object.assign(AppData.users[idx], updates);
  AppData.save('users');
  return true;
}

function deleteUser(id) {
  const idx = AppData.users.findIndex(u => u.id === id);
  if (idx === -1) return false;
  AppData.users.splice(idx, 1);
  AppData.save('users');
  return true;
}

function addMaterial(material) {
  material.id = 'm_' + Date.now();
  material.upload_date = new Date().toISOString().slice(0, 10);
  material.downloads = 0;
  AppData.materials.push(material);
  AppData.save('materials');

  AppData.notifications.unshift({
    id: 'n_' + Date.now(),
    title: `${material.title} uploaded`,
    from: material.uploader || 'Unknown',
    time: 'Just now',
    read: false,
  });
  AppData.save('notifications');
  return true;
}

function deleteMaterial(id) {
  const idx = AppData.materials.findIndex(m => m.id === id);
  if (idx === -1) return false;
  AppData.materials.splice(idx, 1);
  AppData.save('materials');
  return true;
}


function toggleBookmark(resourceId, resourceData) {
  const idx = AppData.bookmarks.findIndex(b => b.id === resourceId);
  if (idx > -1) {
    AppData.bookmarks.splice(idx, 1);
  } else {
    AppData.bookmarks.push({ ...resourceData, bookmarkedAt: Date.now() });
  }
  AppData.save('bookmarks');
}

function isBookmarked(resourceId) {
  return AppData.bookmarks.some(b => b.id === resourceId);
}

function addRecentlyViewed(item) {

  AppData.recentlyViewed = AppData.recentlyViewed.filter(r => r.id !== item.id);
  AppData.recentlyViewed.unshift({ ...item, viewedAt: Date.now() });

  if (AppData.recentlyViewed.length > 20) AppData.recentlyViewed = AppData.recentlyViewed.slice(0, 20);
  AppData.save('recentlyViewed');
}


const SUBJECT_DATA = {
  it: {
    1: {
      1: [
        { name: 'Programming Fundamentals', code: 'IT101', type: 'theory' },
        { name: 'Digital Electronics', code: 'IT102', type: 'theory' },
        { name: 'Mathematics I', code: 'MA101', type: 'theory' },
        { name: 'Communication Skills', code: 'HS101', type: 'theory' },
        { name: 'Computer Organization', code: 'IT103', type: 'theory' },
        { name: 'Engineering Physics', code: 'PH101', type: 'theory' },
        { name: 'Programming Lab', code: 'IT1L1', type: 'lab' },
        { name: 'Electronics Lab', code: 'IT1L2', type: 'lab' },
        { name: 'Engineering Workshop', code: 'IT1L3', type: 'lab' },
      ],
      2: [
        { name: 'Data Structures', code: 'IT201', type: 'theory' },
        { name: 'Object-Oriented Programming', code: 'IT202', type: 'theory' },
        { name: 'Mathematics II', code: 'MA201', type: 'theory' },
        { name: 'Environmental Science', code: 'HS201', type: 'theory' },
        { name: 'Web Technologies', code: 'IT203', type: 'theory' },
        { name: 'Data Structures Lab', code: 'IT2L1', type: 'lab' },
        { name: 'OOP Lab', code: 'IT2L2', type: 'lab' },
        { name: 'Web Technologies Lab', code: 'IT2L3', type: 'lab' },
      ],
    },
    2: {
      1: [
        { name: 'Database Management', code: 'IT301', type: 'theory' },
        { name: 'Operating Systems', code: 'IT302', type: 'theory' },
        { name: 'Computer Networks', code: 'IT303', type: 'theory' },
        { name: 'Discrete Mathematics', code: 'MA301', type: 'theory' },
        { name: 'Software Engineering', code: 'IT304', type: 'theory' },
        { name: 'DBMS Lab', code: 'IT3L1', type: 'lab' },
        { name: 'OS Lab', code: 'IT3L2', type: 'lab' },
        { name: 'Networks Lab', code: 'IT3L3', type: 'lab' },
      ],
      2: [
        { name: 'Java Programming', code: 'IT401', type: 'theory' },
        { name: 'Theory of Computation', code: 'IT402', type: 'theory' },
        { name: 'Microprocessors', code: 'IT403', type: 'theory' },
        { name: 'Probability & Statistics', code: 'MA401', type: 'theory' },
        { name: 'System Design', code: 'IT404', type: 'theory' },
        { name: 'Java Lab', code: 'IT4L1', type: 'lab' },
        { name: 'Microprocessors Lab', code: 'IT4L2', type: 'lab' },
        { name: 'Mini Project', code: 'IT4L3', type: 'lab' },
      ],
    },
    3: {
      1: [
        { name: 'Machine Learning', code: 'IT501', type: 'theory' },
        { name: 'Cloud Computing', code: 'IT502', type: 'theory' },
        { name: 'Compiler Design', code: 'IT503', type: 'theory' },
        { name: 'Cryptography', code: 'IT504', type: 'theory' },
        { name: 'Mobile Development', code: 'IT505', type: 'theory' },
        { name: 'ML Lab', code: 'IT5L1', type: 'lab' },
        { name: 'Cloud Lab', code: 'IT5L2', type: 'lab' },
        { name: 'Mobile App Lab', code: 'IT5L3', type: 'lab' },
        { name: 'Professional Skills', code: 'HS501', type: 'theory' },
      ],
      2: [
        { name: 'Artificial Intelligence', code: 'IT601', type: 'theory' },
        { name: 'Big Data Analytics', code: 'IT602', type: 'theory' },
        { name: 'Internet of Things', code: 'IT603', type: 'theory' },
        { name: 'Elective I', code: 'IT6E1', type: 'theory' },
        { name: 'Elective II', code: 'IT6E2', type: 'theory' },
        { name: 'AI Lab', code: 'IT6L1', type: 'lab' },
        { name: 'Big Data Lab', code: 'IT6L2', type: 'lab' },
        { name: 'IoT Lab', code: 'IT6L3', type: 'lab' },
      ],
    },
    4: {
      1: [
        { name: 'Deep Learning', code: 'IT701', type: 'theory' },
        { name: 'Distributed Systems', code: 'IT702', type: 'theory' },
        { name: 'Elective III', code: 'IT7E3', type: 'theory' },
        { name: 'Elective IV', code: 'IT7E4', type: 'theory' },
        { name: 'DL Lab', code: 'IT7L1', type: 'lab' },
        { name: 'Project Phase I', code: 'IT7P1', type: 'lab' },
      ],
      2: [
        { name: 'Elective V', code: 'IT8E5', type: 'theory' },
        { name: 'Elective VI', code: 'IT8E6', type: 'theory' },
        { name: 'Project Phase II', code: 'IT8P2', type: 'lab' },
        { name: 'Internship', code: 'IT8IN', type: 'lab' },
      ],
    },
  },
};


function generateSubjectsForDept(deptId) {
  const templates = {
    cse: {
      1: {
        1: [
          { name: 'Introduction to Computing', code: 'CS101', type: 'theory' },
          { name: 'Digital Logic Design', code: 'CS102', type: 'theory' },
          { name: 'Engineering Mathematics I', code: 'MA101', type: 'theory' },
          { name: 'English Communication', code: 'HS101', type: 'theory' },
          { name: 'Engineering Physics', code: 'PH101', type: 'theory' },
          { name: 'Engineering Chemistry', code: 'CH101', type: 'theory' },
          { name: 'Computing Lab', code: 'CS1L1', type: 'lab' },
          { name: 'Physics Lab', code: 'PH1L1', type: 'lab' },
          { name: 'Workshop Practice', code: 'ME1L1', type: 'lab' },
        ],
        2: [
          { name: 'C Programming', code: 'CS201', type: 'theory' },
          { name: 'Data Structures', code: 'CS202', type: 'theory' },
          { name: 'Engineering Mathematics II', code: 'MA201', type: 'theory' },
          { name: 'Circuit Theory', code: 'EC201', type: 'theory' },
          { name: 'Environmental Studies', code: 'HS201', type: 'theory' },
          { name: 'C Programming Lab', code: 'CS2L1', type: 'lab' },
          { name: 'DS Lab', code: 'CS2L2', type: 'lab' },
          { name: 'Chemistry Lab', code: 'CH2L1', type: 'lab' },
        ],
      },
    },
    ece: {
      1: {
        1: [
          { name: 'Circuit Analysis', code: 'EC101', type: 'theory' },
          { name: 'Electronic Devices', code: 'EC102', type: 'theory' },
          { name: 'Engineering Mathematics I', code: 'MA101', type: 'theory' },
          { name: 'Engineering Physics', code: 'PH101', type: 'theory' },
          { name: 'Basic Electrical Engg', code: 'EE101', type: 'theory' },
          { name: 'Technical English', code: 'HS101', type: 'theory' },
          { name: 'Electronics Lab', code: 'EC1L1', type: 'lab' },
          { name: 'Physics Lab', code: 'PH1L1', type: 'lab' },
          { name: 'Workshop', code: 'ME1L1', type: 'lab' },
        ],
        2: [
          { name: 'Signals & Systems', code: 'EC201', type: 'theory' },
          { name: 'Network Analysis', code: 'EC202', type: 'theory' },
          { name: 'Engineering Mathematics II', code: 'MA201', type: 'theory' },
          { name: 'Digital Electronics', code: 'EC203', type: 'theory' },
          { name: 'C Programming', code: 'CS201', type: 'theory' },
          { name: 'Digital Electronics Lab', code: 'EC2L1', type: 'lab' },
          { name: 'C Programming Lab', code: 'CS2L1', type: 'lab' },
          { name: 'Circuits Lab', code: 'EC2L2', type: 'lab' },
        ],
      },
    },
  };

  if (templates[deptId]) return templates[deptId];


  const result = {};
  for (let y = 1; y <= 4; y++) {
    result[y] = {};
    for (let s = 1; s <= 2; s++) {
      const prefix = deptId.toUpperCase().slice(0, 2);
      const base = (y - 1) * 2 + s;
      result[y][s] = [
        { name: `Core Subject ${base}A`, code: `${prefix}${base}01`, type: 'theory' },
        { name: `Core Subject ${base}B`, code: `${prefix}${base}02`, type: 'theory' },
        { name: `Mathematics ${y}`, code: `MA${base}01`, type: 'theory' },
        { name: `Elective ${base}`, code: `${prefix}${base}E1`, type: 'theory' },
        { name: `Humanities ${base}`, code: `HS${base}01`, type: 'theory' },
        { name: `Core Subject ${base}C`, code: `${prefix}${base}03`, type: 'theory' },
        { name: `Lab ${base}A`, code: `${prefix}${base}L1`, type: 'lab' },
        { name: `Lab ${base}B`, code: `${prefix}${base}L2`, type: 'lab' },
        { name: `Lab ${base}C`, code: `${prefix}${base}L3`, type: 'lab' },
      ];
    }
  }
  return result;
}

function getSubjects(deptId, year, semester) {
  if (SUBJECT_DATA[deptId] && SUBJECT_DATA[deptId][year] && SUBJECT_DATA[deptId][year][semester]) {
    return SUBJECT_DATA[deptId][year][semester];
  }
  const generated = generateSubjectsForDept(deptId);
  if (generated[year] && generated[year][semester]) return generated[year][semester];
  return [];
}


function getAllSubjectsForDept(deptId) {
  const all = [];
  for (let y = 1; y <= 4; y++) {
    for (let s = 1; s <= 2; s++) {
      const subs = getSubjects(deptId, y, s);
      subs.forEach(sub => all.push({ ...sub, year: y, semester: s }));
    }
  }
  return all;
}


function globalSearch(query) {
  if (!query || query.length < 2) return [];
  const q = query.toLowerCase();
  const results = [];

  // Search departments
  AppData.departments.forEach(d => {
    if (d.name.toLowerCase().includes(q) || d.code.toLowerCase().includes(q)) {
      results.push({ type: 'department', id: d.id, title: d.name, subtitle: `${d.code} Department`, icon: d.icon, route: 'browse-subjects', params: { dept: d.id } });
    }
  });

  // Search subjects across all departments
  AppData.departments.forEach(d => {
    for (let y = 1; y <= 4; y++) {
      for (let s = 1; s <= 2; s++) {
        const subs = getSubjects(d.id, y, s);
        subs.forEach(sub => {
          if (sub.name.toLowerCase().includes(q) || sub.code.toLowerCase().includes(q)) {
            results.push({
              type: 'subject', id: sub.code, title: sub.name, subtitle: `${d.code} · Year ${y} · Sem ${s}`,
              icon: sub.type === 'lab' ? '🧪' : '📖',
              route: 'subject-resources', params: { dept: d.id, year: y, sem: s, code: sub.code, name: sub.name, type: sub.type }
            });
          }
        });
      }
    }
  });

  return results.slice(0, 12);
}


const RESOURCE_TYPES = [
  { id: 'notes', label: 'Lecture Notes', icon: '📝', fileIcon: 'doc' },
  { id: 'videos', label: 'Video Lectures', icon: '🎬', fileIcon: 'video' },
  { id: 'syllabus', label: 'Syllabus', icon: '📋', fileIcon: 'pdf' },
  { id: 'labguide', label: 'Lab Guides', icon: '🔬', fileIcon: 'guide' },
  { id: 'references', label: 'References', icon: '📚', fileIcon: 'link' },
  { id: 'tools', label: 'Professional Tools', icon: '🛠️', fileIcon: 'link' },
  { id: 'assignments', label: 'Assignments', icon: '📄', fileIcon: 'pdf' },
];


function generateResources(subjectName, subjectCode) {
  const resources = [
    { id: `${subjectCode}-syl`, title: `${subjectName} — Complete Syllabus`, type: 'syllabus', fileType: 'PDF', size: '1.2 MB', uploader: 'Dr. Ramesh Kumar', date: '2026-01-15', downloads: 342 },
    { id: `${subjectCode}-n1`, title: `Unit 1 — Introduction & Fundamentals`, type: 'notes', fileType: 'PDF', size: '3.8 MB', uploader: 'Prof. Anitha S', date: '2026-01-20', downloads: 289 },
    { id: `${subjectCode}-n2`, title: `Unit 2 — Core Concepts`, type: 'notes', fileType: 'PDF', size: '4.1 MB', uploader: 'Prof. Anitha S', date: '2026-02-02', downloads: 245 },
    { id: `${subjectCode}-n3`, title: `Unit 3 — Advanced Topics`, type: 'notes', fileType: 'DOC', size: '2.9 MB', uploader: 'Dr. Ramesh Kumar', date: '2026-02-15', downloads: 198 },
    { id: `${subjectCode}-n4`, title: `Unit 4 — Applications`, type: 'notes', fileType: 'PDF', size: '3.2 MB', uploader: 'Prof. Meena R', date: '2026-02-28', downloads: 167 },
    { id: `${subjectCode}-n5`, title: `Unit 5 — Case Studies & Review`, type: 'notes', fileType: 'PDF', size: '2.5 MB', uploader: 'Prof. Meena R', date: '2026-03-05', downloads: 134 },
    { id: `${subjectCode}-v1`, title: `Lecture 1 — Introduction to ${subjectName}`, type: 'videos', fileType: 'Video', size: '120 MB', uploader: 'Dr. Vivek P', date: '2026-01-18', downloads: 456 },
    { id: `${subjectCode}-v2`, title: `Lecture 2 — Key Principles`, type: 'videos', fileType: 'Video', size: '98 MB', uploader: 'Dr. Vivek P', date: '2026-01-25', downloads: 389 },
    { id: `${subjectCode}-v3`, title: `Lecture 3 — Practical Demonstrations`, type: 'videos', fileType: 'Video', size: '145 MB', uploader: 'Dr. Vivek P', date: '2026-02-08', downloads: 312 },
    { id: `${subjectCode}-r1`, title: `Textbook — ${subjectName} by Prof. Das`, type: 'references', fileType: 'Link', size: '', uploader: 'Dr. Ramesh Kumar', date: '2026-01-10', downloads: 523 },
    { id: `${subjectCode}-r2`, title: `Reference — Web Resource Collection`, type: 'references', fileType: 'Link', size: '', uploader: 'Prof. Anitha S', date: '2026-01-12', downloads: 412 },
    { id: `${subjectCode}-t1`, title: `Tool Guide — IDE Setup & Configuration`, type: 'tools', fileType: 'PDF', size: '1.8 MB', uploader: 'Prof. Anitha S', date: '2026-01-10', downloads: 198 },
    { id: `${subjectCode}-a1`, title: `Assignment 1 — Fundamentals`, type: 'assignments', fileType: 'PDF', size: '0.5 MB', uploader: 'Dr. Ramesh Kumar', date: '2026-02-01', downloads: 267 },
    { id: `${subjectCode}-a2`, title: `Assignment 2 — Practical Application`, type: 'assignments', fileType: 'PDF', size: '0.6 MB', uploader: 'Dr. Ramesh Kumar', date: '2026-02-20', downloads: 234 },
  ];

  if (subjectName.toLowerCase().includes('lab')) {
    resources.push(
      { id: `${subjectCode}-lg1`, title: `Lab Manual — Complete Experiments`, type: 'labguide', fileType: 'PDF', size: '5.2 MB', uploader: 'Prof. Anitha S', date: '2026-01-10', downloads: 356 },
      { id: `${subjectCode}-lg2`, title: `Lab Viva Questions & Answers`, type: 'labguide', fileType: 'PDF', size: '1.1 MB', uploader: 'Dr. Ramesh Kumar', date: '2026-01-15', downloads: 289 },
    );
  }

  return resources;
}


const RECENT_UPLOADS = [
  { title: 'Machine Learning — Unit 3 Notes', subject: 'ML (IT501)', uploader: 'Prof. Anitha S', time: '2 hours ago', type: 'notes' },
  { title: 'DBMS Lab Manual v2', subject: 'DBMS Lab (IT3L1)', uploader: 'Dr. Ramesh Kumar', time: '5 hours ago', type: 'labguide' },
  { title: 'Data Structures — Linked Lists Video', subject: 'DS (IT201)', uploader: 'Dr. Vivek P', time: '1 day ago', type: 'videos' },
  { title: 'Cloud Computing Syllabus 2026', subject: 'Cloud (IT502)', uploader: 'Prof. Meena R', time: '1 day ago', type: 'syllabus' },
  { title: 'AI Lab — Experiment 5 Guide', subject: 'AI Lab (IT6L1)', uploader: 'Prof. Anitha S', time: '2 days ago', type: 'labguide' },
  { title: 'OS — Process Scheduling Notes', subject: 'OS (IT302)', uploader: 'Dr. Ramesh Kumar', time: '3 days ago', type: 'notes' },
  { title: 'Java Programming — Assignment 3', subject: 'Java (IT401)', uploader: 'Prof. Meena R', time: '3 days ago', type: 'assignments' },
  { title: 'IoT Reference Book Links', subject: 'IoT (IT603)', uploader: 'Dr. Vivek P', time: '4 days ago', type: 'references' },
];


function getPlatformStats() {
  return {
    totalDepartments: AppData.departments.length,
    totalSubjects: AppData.departments.length * 8 * 7,
    totalResources: 2847 + AppData.materials.length,
    totalUsers: AppData.users.length,
    activeStudents: AppData.users.filter(u => u.role === 'student').length,
    activeTeachers: AppData.users.filter(u => u.role === 'teacher').length,
    uploadsThisWeek: 47,
    uploadsThisMonth: 186,
  };
}


const DEPT_ICONS = ['💻', '🖥️', '📡', '⚡', '⚙️', '🏗️', '🤖', '🔐', '🧬', '📊', '🎨', '🌐', '📱', '🔬', '🏥', '✈️', '🎭', '📐', '🧮', '🔧'];
const DEPT_COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444', '#10b981', '#a855f7', '#ec4899', '#14b8a6', '#f97316', '#3b82f6', '#84cc16', '#e11d48', '#0ea5e9'];
