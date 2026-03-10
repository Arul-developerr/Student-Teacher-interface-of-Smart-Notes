


const state = {
  user: JSON.parse(localStorage.getItem('snh_user') || 'null'),
  route: 'login',
  params: {},
  sidebarCollapsed: false,
  darkMode: false,
};

function setState(updates) {
  Object.assign(state, updates);
  render();
}

function navigate(route, params = {}) {
  state.route = route;
  state.params = params;
  render();
}

function login(username, password) {
  const user = USERS.find(u => u.username === username && u.password === password);
  if (user) {
    state.user = user;
    localStorage.setItem('snh_user', JSON.stringify(user));
    navigate(user.role + '-dashboard');
    return true;
  }
  return false;
}

function logout() {
  state.user = null;
  localStorage.removeItem('snh_user');
  navigate('login');
}


function createParticles(count = 30) {
  let html = '<div class="particle-container">';
  for (let i = 0; i < count; i++) {
    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const delay = Math.random() * 15;
    const duration = Math.random() * 15 + 10;
    const colors = ['rgba(99,102,241,0.4)', 'rgba(168,85,247,0.3)', 'rgba(0,212,255,0.3)', 'rgba(255,107,203,0.3)'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    html += `<div class="particle" style="width:${size}px;height:${size}px;left:${left}%;background:${color};animation-delay:${delay}s;animation-duration:${duration}s;"></div>`;
  }
  html += '</div>';
  return html;
}

function createOrbs() {
  return '<div class="orb orb-1"></div><div class="orb orb-2"></div><div class="orb orb-3"></div>';
}


function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span class="toast-message">${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(20px)'; setTimeout(() => toast.remove(), 300); }, 3500);
}


const icons = {
  dashboard: '📊', departments: '🏛️', subjects: '📚', resources: '📁',
  upload: '⬆️', settings: '⚙️', logout: '🚪', users: '👥',
  search: '🔍', bell: '🔔', moon: '🌙', sun: '☀️',
  menu: '☰', back: '←', chevron: '›', download: '⬇️',
  preview: '👁️', edit: '✏️', delete: '🗑️', add: '➕',
  file: '📄', folder: '📂', check: '✓', close: '✕',
  trend_up: '↗', trend_down: '↘',
  notes: '📝', videos: '🎬', syllabus: '📋', labguide: '🔬',
  references: '📚', tools: '🛠️', assignments: '📄',
  theory: '📖', lab: '🧪', star: '⭐', bookmark: '🔖',
  clock: '🕐',
};


function fileTypeIcon(type) {
  const map = { pdf: '📕', doc: '📘', video: '🎬', link: '🔗', guide: '📗' };
  return map[type] || '📄';
}

function fileTypeClass(fileType) {
  if (!fileType) return 'doc';
  const t = fileType.toLowerCase();
  if (t === 'pdf') return 'pdf';
  if (t === 'video') return 'video';
  if (t === 'doc' || t === 'docx') return 'doc';
  if (t === 'link') return 'link';
  return 'guide';
}


function renderSidebar() {
  const role = state.user?.role || 'student';
  const collapsed = state.sidebarCollapsed ? 'collapsed' : '';

  const navItems = {
    admin: [
      { section: 'Main', items: [
        { id: 'admin-dashboard', icon: icons.dashboard, label: 'Dashboard' },
        { id: 'admin-departments', icon: icons.departments, label: 'Departments' },
        { id: 'admin-users', icon: icons.users, label: 'Users' },
      ]},
      { section: 'Content', items: [
        { id: 'admin-resources', icon: icons.resources, label: 'All Resources' },
        { id: 'admin-uploads', icon: icons.upload, label: 'Recent Uploads' },
      ]},
    ],
    teacher: [
      { section: 'Main', items: [
        { id: 'teacher-dashboard', icon: icons.dashboard, label: 'Dashboard' },
        { id: 'teacher-upload', icon: icons.upload, label: 'Upload Resource' },
        { id: 'teacher-myuploads', icon: icons.resources, label: 'My Uploads' },
      ]},
      { section: 'Browse', items: [
        { id: 'browse-departments', icon: icons.departments, label: 'Departments' },
        { id: 'browse-subjects', icon: icons.subjects, label: 'Subjects' },
      ]},
    ],
    student: [
      { section: 'Main', items: [
        { id: 'student-dashboard', icon: icons.dashboard, label: 'Dashboard' },
      ]},
      { section: 'Browse', items: [
        { id: 'browse-departments', icon: icons.departments, label: 'Departments' },
        { id: 'browse-subjects', icon: icons.subjects, label: 'Subjects' },
      ]},
      { section: 'Personal', items: [
        { id: 'student-bookmarks', icon: icons.bookmark, label: 'Bookmarks' },
        { id: 'student-recent', icon: icons.clock, label: 'Recently Viewed' },
      ]},
    ],
  };

  const sections = navItems[role] || navItems.student;

  let navHtml = '';
  for (const section of sections) {
    navHtml += `<div class="nav-section-title">${section.section}</div>`;
    for (const item of section.items) {
      const active = state.route === item.id ? 'active' : '';
      navHtml += `
        <div class="nav-item ${active}" onclick="navigate('${item.id}')" id="nav-${item.id}">
          <span class="nav-icon">${item.icon}</span>
          <span class="nav-label">${item.label}</span>
        </div>`;
    }
  }

  return `
    <aside class="sidebar ${collapsed}" id="sidebar">
      <div class="sidebar-logo">
        <div class="sidebar-logo-icon">📓</div>
        <div class="sidebar-logo-text">
          <h2>Smart Notes</h2>
          <span>Academic Hub</span>
        </div>
      </div>
      <nav class="sidebar-nav">
        ${navHtml}
      </nav>
      <div class="sidebar-footer">
        <div class="nav-item" onclick="logout()" id="nav-logout">
          <span class="nav-icon">${icons.logout}</span>
          <span class="nav-label">Logout</span>
        </div>
        <button class="sidebar-toggle" onclick="toggleSidebar()" id="sidebar-toggle-btn">
          ${state.sidebarCollapsed ? '→' : '←'}
        </button>
      </div>
    </aside>`;
}

function renderNavbar(title, breadcrumbs = []) {
  const user = state.user;
  let crumbs = '';
  if (breadcrumbs.length) {
    crumbs = '<div class="navbar-breadcrumb">';
    breadcrumbs.forEach((b, i) => {
      if (i > 0) crumbs += `<span class="sep">${icons.chevron}</span>`;
      if (b.route) {
        crumbs += `<span style="cursor:pointer;color:var(--primary-400)" onclick="navigate('${b.route}'${b.params ? ","+JSON.stringify(b.params).replace(/"/g,"'") : ''})">${b.label}</span>`;
      } else {
        crumbs += `<span>${b.label}</span>`;
      }
    });
    crumbs += '</div>';
  }

  return `
    <header class="navbar">
      <div class="navbar-left">
        <span class="navbar-title">${title}</span>
        ${crumbs}
      </div>
      <div class="navbar-search" id="global-search">
        <span class="search-icon">${icons.search}</span>
        <input type="text" placeholder="Search resources, subjects..." id="search-input">
      </div>
      <div class="navbar-right">
        <button class="nav-btn" onclick="toggleDarkMode()" id="dark-mode-toggle" title="Toggle dark mode">
          ${state.darkMode ? icons.sun : icons.moon}
        </button>
        <button class="nav-btn" id="notifications-btn" title="Notifications">
          ${icons.bell}
          <span class="badge"></span>
        </button>
        <div class="user-avatar" title="${user?.name || 'User'}">${user?.avatar || 'U'}</div>
      </div>
    </header>`;
}

function renderDashboardLayout(title, content, breadcrumbs = []) {
  return `
    ${createOrbs()}
    ${createParticles(20)}
    <div class="dashboard">
      ${renderSidebar()}
      <div class="main-content">
        ${renderNavbar(title, breadcrumbs)}
        <div class="page-content">
          ${content}
        </div>
      </div>
    </div>`;
}


function statCard(icon, value, label, color, trend = '', trendDir = 'up') {
  return `
    <div class="stat-card ${color}">
      <div class="stat-header">
        <div class="stat-icon">${icon}</div>
        ${trend ? `<span class="stat-trend ${trendDir}">${trendDir === 'up' ? icons.trend_up : icons.trend_down} ${trend}</span>` : ''}
      </div>
      <div class="stat-value">${value}</div>
      <div class="stat-label">${label}</div>
    </div>`;
}


function toggleSidebar() {
  state.sidebarCollapsed = !state.sidebarCollapsed;
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.classList.toggle('collapsed');
  const btn = document.getElementById('sidebar-toggle-btn');
  if (btn) btn.textContent = state.sidebarCollapsed ? '→' : '←';
}

function toggleDarkMode() {
  state.darkMode = !state.darkMode;
  render();
}


function renderLoginPage() {
  return `
    <div class="login-page">
      ${createOrbs()}
      ${createParticles(40)}
      <div class="login-container">
        <div class="login-header">
          <div class="login-logo">📓</div>
          <h1>Smart Notes Hub</h1>
          <p>College Academic Resource Platform</p>
        </div>
        <div class="login-card">
          <div class="role-tabs" id="role-tabs">
            <button class="role-tab active" data-role="admin" onclick="selectRole('admin')">
              <span class="tab-icon">🛡️</span> Admin
            </button>
            <button class="role-tab" data-role="teacher" onclick="selectRole('teacher')">
              <span class="tab-icon">👨‍🏫</span> Teacher
            </button>
            <button class="role-tab" data-role="student" onclick="selectRole('student')">
              <span class="tab-icon">🎓</span> Student
            </button>
          </div>
          <div class="login-error" id="login-error">Invalid credentials. Please try again.</div>
          <form onsubmit="handleLogin(event)" id="login-form">
            <div class="form-group">
              <label class="form-label">Username</label>
              <input type="text" class="form-input" id="login-username" placeholder="Enter username" value="admin" autocomplete="username">
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" class="form-input" id="login-password" placeholder="Enter password" value="admin" autocomplete="current-password">
            </div>
            <button type="submit" class="login-btn" id="login-btn">
              Sign In
            </button>
          </form>
          <div class="demo-hint">
            Demo: <span>admin/admin</span> · <span>teacher/teacher</span> · <span>student/student</span>
          </div>
        </div>
      </div>
    </div>`;
}

function selectRole(role) {
  const defaults = { admin: 'admin', teacher: 'teacher', student: 'student' };
  document.querySelectorAll('.role-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`.role-tab[data-role="${role}"]`).classList.add('active');
  document.getElementById('login-username').value = defaults[role];
  document.getElementById('login-password').value = defaults[role];
}

function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('login-username').value;
  const password = document.getElementById('login-password').value;
  if (!login(username, password)) {
    const err = document.getElementById('login-error');
    err.classList.add('show');
    setTimeout(() => err.classList.remove('show'), 3000);
  }
}


function renderAdminDashboard() {
  const stats = `
    <div class="stats-grid">
      ${statCard(icons.departments, PLATFORM_STATS.totalDepartments, 'Departments', 'blue')}
      ${statCard(icons.subjects, PLATFORM_STATS.totalSubjects, 'Total Subjects', 'purple', '+12', 'up')}
      ${statCard(icons.resources, PLATFORM_STATS.totalResources.toLocaleString(), 'Resources Uploaded', 'pink', '+47 this week', 'up')}
      ${statCard(icons.users, PLATFORM_STATS.totalUsers.toLocaleString(), 'Total Users', 'green', '+28', 'up')}
    </div>`;

  const quickActions = `
    <div class="quick-actions">
      <button class="quick-action-btn" onclick="navigate('admin-departments')">
        ${icons.add} Add Department
      </button>
      <button class="quick-action-btn" onclick="navigate('admin-users')">
        ${icons.add} Add User
      </button>
      <button class="quick-action-btn" onclick="navigate('admin-resources')">
        ${icons.resources} Manage Resources
      </button>
    </div>`;

  const recentUploads = `
    <div class="glass-card" style="padding:20px; border-radius:var(--radius-lg);">
      <div class="section-header">
        <h3 class="section-title">Recent Uploads</h3>
        <span class="section-link" style="cursor:pointer" onclick="navigate('admin-uploads')">View All →</span>
      </div>
      <div class="recent-list">
        ${RECENT_UPLOADS.slice(0, 6).map(u => `
          <div class="recent-item">
            <div class="recent-item-icon">${icons[u.type] || icons.file}</div>
            <div class="recent-item-info">
              <h4>${u.title}</h4>
              <span>${u.subject} · ${u.uploader}</span>
            </div>
            <span class="recent-item-time">${u.time}</span>
          </div>
        `).join('')}
      </div>
    </div>`;

  const deptOverview = `
    <div style="margin-top:28px;">
      <div class="section-header">
        <h3 class="section-title">Department Overview</h3>
        <span class="section-link" style="cursor:pointer" onclick="navigate('admin-departments')">Manage →</span>
      </div>
      <div class="dept-grid">
        ${DEPARTMENTS.slice(0, 6).map((d, i) => `
          <div class="dept-card" onclick="navigate('browse-subjects', {dept:'${d.id}'})" style="animation-delay:${i * 0.05}s">
            <div class="dept-card-icon" style="background:${d.color}20;color:${d.color}">${d.icon}</div>
            <h3>${d.name}</h3>
            <p>${d.code} Department</p>
            <div class="dept-card-meta">
              <span>👨‍🎓 ${d.students} students</span>
              <span>👨‍🏫 ${d.teachers} teachers</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;

  return renderDashboardLayout('Admin Dashboard', `
    <div class="welcome-card">
      <h2>Welcome back, ${state.user?.name}! 👋</h2>
      <p>Here's an overview of your college academic platform.</p>
    </div>
    ${stats}
    ${quickActions}
    ${recentUploads}
    ${deptOverview}
  `);
}


function renderAdminDepartments() {
  return renderDashboardLayout('Manage Departments', `
    <div class="section-header" style="margin-bottom:24px">
      <h2 class="section-title" style="font-size:1.3rem">All Departments</h2>
      <button class="quick-action-btn" onclick="showToast('Add Department modal would open here', 'info')">
        ${icons.add} Add Department
      </button>
    </div>
    <div class="dept-grid">
      ${DEPARTMENTS.map((d, i) => `
        <div class="dept-card" onclick="navigate('browse-subjects', {dept:'${d.id}'})" style="animation-delay:${i * 0.04}s">
          <div class="dept-card-icon" style="background:${d.color}20;color:${d.color}">${d.icon}</div>
          <h3>${d.name}</h3>
          <p>${d.code} Department · 4 Years · 8 Semesters</p>
          <div class="dept-card-meta">
            <span>👨‍🎓 ${d.students}</span>
            <span>👨‍🏫 ${d.teachers}</span>
          </div>
        </div>
      `).join('')}
    </div>
  `, [{ label: 'Dashboard', route: 'admin-dashboard' }, { label: 'Departments' }]);
}


function renderAdminUsers() {
  return renderDashboardLayout('Manage Users', `
    <div class="section-header" style="margin-bottom:24px">
      <h2 class="section-title" style="font-size:1.3rem">All Users</h2>
      <button class="quick-action-btn" onclick="showToast('Add User modal would open here', 'info')">
        ${icons.add} Add User
      </button>
    </div>
    <div class="data-table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Role</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${ALL_USERS.map(u => {
            const dept = DEPARTMENTS.find(d => d.id === u.department);
            return `
            <tr>
              <td>
                <div class="table-user">
                  <div class="table-avatar" style="background:linear-gradient(135deg,${u.role === 'admin' ? '#ef4444,#f97316' : u.role === 'teacher' ? '#6366f1,#8b5cf6' : '#10b981,#14b8a6'})">${u.avatar || 'U'}</div>
                  <span>${u.name}</span>
                </div>
              </td>
              <td><span class="role-badge ${u.role}">${u.role}</span></td>
              <td style="color:var(--gray-400)">${u.email || '—'}</td>
              <td style="color:var(--gray-400)">${dept ? dept.name : '—'}</td>
              <td>
                <div class="resource-actions">
                  <button class="resource-action-btn" title="Edit" onclick="showToast('Edit user: ${u.name}', 'info')">${icons.edit}</button>
                  <button class="resource-action-btn" title="Delete" onclick="showToast('Delete user: ${u.name}', 'error')">${icons.delete}</button>
                </div>
              </td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  `, [{ label: 'Dashboard', route: 'admin-dashboard' }, { label: 'Users' }]);
}


function renderAdminResources() {
  const allRes = generateResources('Programming Fundamentals', 'IT101').slice(0, 8);
  return renderDashboardLayout('All Resources', `
    <div class="section-header" style="margin-bottom:24px">
      <h2 class="section-title" style="font-size:1.3rem">Resource Management</h2>
    </div>
    <div class="stats-grid" style="margin-bottom:24px">
      ${statCard(icons.notes, '1,247', 'Lecture Notes', 'blue')}
      ${statCard(icons.videos, '384', 'Videos', 'purple')}
      ${statCard(icons.labguide, '289', 'Lab Guides', 'green')}
      ${statCard(icons.references, '927', 'Reference Materials', 'pink')}
    </div>
    <div class="glass-card" style="padding:20px;border-radius:var(--radius-lg)">
      <div class="section-header">
        <h3 class="section-title">Latest Resources</h3>
      </div>
      <div class="resource-list">
        ${allRes.map((r, i) => `
          <div class="resource-item" style="animation-delay:${i * 0.05}s">
            <div class="resource-file-icon ${fileTypeClass(r.fileType)}">${fileTypeIcon(fileTypeClass(r.fileType))}</div>
            <div class="resource-info">
              <h4>${r.title}</h4>
              <div class="resource-meta">
                <span>${r.uploader}</span>
                <span>${r.fileType}${r.size ? ' · ' + r.size : ''}</span>
                <span>${r.date}</span>
              </div>
            </div>
            <div class="resource-actions">
              <button class="resource-action-btn" title="Preview" onclick="showToast('Preview: ${r.title}', 'info')">${icons.preview}</button>
              <button class="resource-action-btn" title="Download" onclick="showToast('Downloaded: ${r.title}', 'success')">${icons.download}</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `, [{ label: 'Dashboard', route: 'admin-dashboard' }, { label: 'Resources' }]);
}


function renderAdminUploads() {
  return renderDashboardLayout('Recent Uploads', `
    <div class="section-header" style="margin-bottom:24px">
      <h2 class="section-title" style="font-size:1.3rem">Upload Activity</h2>
    </div>
    <div class="stats-grid" style="margin-bottom:24px">
      ${statCard(icons.upload, PLATFORM_STATS.uploadsThisWeek, 'Uploads This Week', 'blue', '+12%', 'up')}
      ${statCard(icons.upload, PLATFORM_STATS.uploadsThisMonth, 'Uploads This Month', 'purple', '+8%', 'up')}
    </div>
    <div class="glass-card" style="padding:20px;border-radius:var(--radius-lg)">
      <div class="recent-list">
        ${RECENT_UPLOADS.map(u => `
          <div class="recent-item">
            <div class="recent-item-icon">${icons[u.type] || icons.file}</div>
            <div class="recent-item-info">
              <h4>${u.title}</h4>
              <span>${u.subject} · ${u.uploader}</span>
            </div>
            <span class="recent-item-time">${u.time}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `, [{ label: 'Dashboard', route: 'admin-dashboard' }, { label: 'Recent Uploads' }]);
}


function renderTeacherDashboard() {
  return renderDashboardLayout('Teacher Dashboard', `
    <div class="welcome-card">
      <h2>Welcome, ${state.user?.name}! 👨‍🏫</h2>
      <p>Manage your teaching resources and upload materials for students.</p>
    </div>
    <div class="stats-grid">
      ${statCard(icons.upload, '42', 'My Uploads', 'blue', '+5 this week', 'up')}
      ${statCard(icons.subjects, '6', 'Assigned Subjects', 'purple')}
      ${statCard(icons.download, '1,847', 'Total Downloads', 'pink', '+12%', 'up')}
      ${statCard(icons.star, '4.8', 'Average Rating', 'green')}
    </div>
    <div class="quick-actions">
      <button class="quick-action-btn" onclick="navigate('teacher-upload')">
        ${icons.upload} Upload New Resource
      </button>
      <button class="quick-action-btn" onclick="navigate('teacher-myuploads')">
        ${icons.resources} View My Uploads
      </button>
      <button class="quick-action-btn" onclick="navigate('browse-departments')">
        ${icons.departments} Browse Departments
      </button>
    </div>
    <div class="glass-card" style="padding:20px; border-radius:var(--radius-lg);">
      <div class="section-header">
        <h3 class="section-title">My Recent Uploads</h3>
        <span class="section-link" style="cursor:pointer" onclick="navigate('teacher-myuploads')">View All →</span>
      </div>
      <div class="recent-list">
        ${RECENT_UPLOADS.filter(u => u.uploader === (state.user?.name || 'Prof. Anitha S')).slice(0, 4).map(u => `
          <div class="recent-item">
            <div class="recent-item-icon">${icons[u.type] || icons.file}</div>
            <div class="recent-item-info">
              <h4>${u.title}</h4>
              <span>${u.subject}</span>
            </div>
            <span class="recent-item-time">${u.time}</span>
          </div>
        `).join('')}
        ${RECENT_UPLOADS.filter(u => u.uploader === (state.user?.name || 'Prof. Anitha S')).length === 0 ? `
        <div class="recent-item">
          <div class="recent-item-icon">${icons.notes}</div>
          <div class="recent-item-info"><h4>Machine Learning — Unit 3 Notes</h4><span>ML (IT501)</span></div>
          <span class="recent-item-time">2 hours ago</span>
        </div>
        <div class="recent-item">
          <div class="recent-item-icon">${icons.labguide}</div>
          <div class="recent-item-info"><h4>AI Lab — Experiment 5 Guide</h4><span>AI Lab (IT6L1)</span></div>
          <span class="recent-item-time">2 days ago</span>
        </div>` : ''}
      </div>
    </div>
  `);
}


function renderTeacherUpload() {
  return renderDashboardLayout('Upload Resource', `
    <button class="back-btn" onclick="navigate('teacher-dashboard')">← Back to Dashboard</button>
    <div class="upload-form">
      <div class="glass-card" style="padding:28px;border-radius:var(--radius-lg);">
        <h2 style="font-size:1.2rem;font-weight:600;color:#fff;margin-bottom:24px;">Upload New Resource</h2>
        <form onsubmit="handleUpload(event)" id="upload-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Department</label>
              <select class="form-select" id="upload-dept" onchange="updateUploadSubjects()">
                <option value="">Select Department</option>
                ${DEPARTMENTS.map(d => `<option value="${d.id}">${d.name}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Year</label>
              <select class="form-select" id="upload-year" onchange="updateUploadSubjects()">
                <option value="">Select Year</option>
                ${YEARS.map(y => `<option value="${y.id}">${y.label}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Semester</label>
              <select class="form-select" id="upload-sem" onchange="updateUploadSubjects()">
                <option value="">Select Semester</option>
                <option value="1">Semester 1</option>
                <option value="2">Semester 2</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Subject</label>
              <select class="form-select" id="upload-subject">
                <option value="">Select Subject</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Resource Type</label>
              <select class="form-select" id="upload-type">
                ${RESOURCE_TYPES.map(t => `<option value="${t.id}">${t.icon} ${t.label}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Title</label>
              <input type="text" class="form-input" id="upload-title" placeholder="Resource title">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea class="form-input" id="upload-desc" placeholder="Brief description of the resource..." rows="3" style="resize:vertical; min-height:80px;"></textarea>
          </div>
          <div class="dropzone" id="dropzone" onclick="document.getElementById('file-input').click()" ondragover="handleDragOver(event)" ondragleave="handleDragLeave(event)" ondrop="handleDrop(event)">
            <input type="file" id="file-input" style="display:none" onchange="handleFileSelect(event)">
            <div class="dropzone-icon">${icons.upload}</div>
            <h3>Drag & drop files here</h3>
            <p>or <span class="browse-btn">browse</span> to choose files</p>
            <p style="margin-top:8px;font-size:0.75rem;">Supports PDF, DOC, DOCX, PPT, MP4, ZIP (Max 50MB)</p>
          </div>
          <div id="selected-file" style="margin-bottom:16px;display:none;">
            <div class="recent-item" style="background:rgba(99,102,241,0.1);border:1px solid rgba(99,102,241,0.2);">
              <div class="recent-item-icon" style="background:rgba(99,102,241,0.2);">${icons.file}</div>
              <div class="recent-item-info">
                <h4 id="selected-file-name">file.pdf</h4>
                <span id="selected-file-size">1.2 MB</span>
              </div>
              <button class="resource-action-btn" onclick="clearSelectedFile()" title="Remove">${icons.close}</button>
            </div>
          </div>
          <div class="upload-progress" id="upload-progress">
            <div class="progress-bar-track">
              <div class="progress-bar-fill" id="progress-bar-fill"></div>
            </div>
            <div class="progress-text" id="progress-text">0%</div>
          </div>
          <button type="submit" class="submit-btn" id="upload-submit-btn">
            ${icons.upload} Upload Resource
          </button>
        </form>
      </div>
    </div>
  `, [{ label: 'Dashboard', route: 'teacher-dashboard' }, { label: 'Upload' }]);
}

function updateUploadSubjects() {
  const dept = document.getElementById('upload-dept')?.value;
  const year = document.getElementById('upload-year')?.value;
  const sem = document.getElementById('upload-sem')?.value;
  const subjectSelect = document.getElementById('upload-subject');
  if (!subjectSelect) return;
  subjectSelect.innerHTML = '<option value="">Select Subject</option>';
  if (dept && year && sem) {
    const subjects = getSubjects(dept, parseInt(year), parseInt(sem));
    subjects.forEach(s => {
      subjectSelect.innerHTML += `<option value="${s.code}">${s.name} (${s.code})</option>`;
    });
  }
}

function handleDragOver(e) { e.preventDefault(); e.currentTarget.classList.add('dragover'); }
function handleDragLeave(e) { e.currentTarget.classList.remove('dragover'); }
function handleDrop(e) {
  e.preventDefault();
  e.currentTarget.classList.remove('dragover');
  if (e.dataTransfer.files.length) showSelectedFile(e.dataTransfer.files[0]);
}
function handleFileSelect(e) { if (e.target.files.length) showSelectedFile(e.target.files[0]); }

function showSelectedFile(file) {
  const el = document.getElementById('selected-file');
  document.getElementById('selected-file-name').textContent = file.name;
  document.getElementById('selected-file-size').textContent = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
  el.style.display = 'block';
  document.getElementById('dropzone').style.display = 'none';
}

function clearSelectedFile() {
  document.getElementById('selected-file').style.display = 'none';
  document.getElementById('dropzone').style.display = '';
  document.getElementById('file-input').value = '';
}

function handleUpload(e) {
  e.preventDefault();
  const title = document.getElementById('upload-title').value;
  if (!title) { showToast('Please enter a resource title', 'error'); return; }

  const progress = document.getElementById('upload-progress');
  const bar = document.getElementById('progress-bar-fill');
  const text = document.getElementById('progress-text');
  const btn = document.getElementById('upload-submit-btn');

  progress.classList.add('show');
  btn.disabled = true;
  btn.textContent = 'Uploading...';

  let pct = 0;
  const interval = setInterval(() => {
    pct += Math.random() * 15 + 5;
    if (pct >= 100) {
      pct = 100;
      clearInterval(interval);
      bar.style.width = '100%';
      text.textContent = '100%';
      setTimeout(() => {
        showToast('Resource uploaded successfully!', 'success');
        progress.classList.remove('show');
        bar.style.width = '0%';
        text.textContent = '0%';
        btn.disabled = false;
        btn.textContent = `${icons.upload} Upload Resource`;
        document.getElementById('upload-form').reset();
        clearSelectedFile();
      }, 500);
    } else {
      bar.style.width = pct + '%';
      text.textContent = Math.round(pct) + '%';
    }
  }, 200);
}


function renderTeacherMyUploads() {
  const myResources = generateResources('Machine Learning', 'IT501').slice(0, 6);
  return renderDashboardLayout('My Uploads', `
    <button class="back-btn" onclick="navigate('teacher-dashboard')">← Back to Dashboard</button>
    <div class="section-header" style="margin-bottom:20px">
      <h2 class="section-title" style="font-size:1.2rem">My Uploaded Resources</h2>
      <button class="quick-action-btn" onclick="navigate('teacher-upload')">${icons.upload} Upload New</button>
    </div>
    <div class="resource-list">
      ${myResources.map((r, i) => `
        <div class="resource-item" style="animation-delay:${i * 0.05}s">
          <div class="resource-file-icon ${fileTypeClass(r.fileType)}">${fileTypeIcon(fileTypeClass(r.fileType))}</div>
          <div class="resource-info">
            <h4>${r.title}</h4>
            <div class="resource-meta">
              <span>${r.fileType}${r.size ? ' · ' + r.size : ''}</span>
              <span>${r.date}</span>
              <span>${icons.download} ${r.downloads}</span>
            </div>
          </div>
          <div class="resource-actions">
            <button class="resource-action-btn" title="Edit" onclick="showToast('Edit: ${r.title}', 'info')">${icons.edit}</button>
            <button class="resource-action-btn" title="Delete" onclick="showToast('Deleted: ${r.title}', 'error')">${icons.delete}</button>
          </div>
        </div>
      `).join('')}
    </div>
  `, [{ label: 'Dashboard', route: 'teacher-dashboard' }, { label: 'My Uploads' }]);
}


function renderStudentDashboard() {
  return renderDashboardLayout('Student Dashboard', `
    <div class="welcome-card">
      <h2>Welcome, ${state.user?.name}! 🎓</h2>
      <p>Explore academic resources across departments. Happy learning!</p>
    </div>
    <div class="stats-grid">
      ${statCard(icons.departments, '10', 'Departments', 'blue')}
      ${statCard(icons.subjects, '72', 'Available Subjects', 'purple')}
      ${statCard(icons.resources, '2,847', 'Total Resources', 'pink')}
      ${statCard(icons.bookmark, '12', 'Bookmarked', 'green')}
    </div>
    <div class="section-header">
      <h3 class="section-title">Browse Departments</h3>
      <span class="section-link" style="cursor:pointer" onclick="navigate('browse-departments')">View All →</span>
    </div>
    <div class="dept-grid">
      ${DEPARTMENTS.slice(0, 6).map((d, i) => `
        <div class="dept-card" onclick="navigate('browse-subjects', {dept:'${d.id}'})" style="animation-delay:${i * 0.05}s">
          <div class="dept-card-icon" style="background:${d.color}20;color:${d.color}">${d.icon}</div>
          <h3>${d.name}</h3>
          <p>${d.code} · 4 Years · 8 Semesters</p>
          <div class="dept-card-meta">
            <span>📚 Subjects available</span>
          </div>
        </div>
      `).join('')}
    </div>
    <div style="margin-top:28px;">
      <div class="glass-card" style="padding:20px;border-radius:var(--radius-lg);">
        <div class="section-header">
          <h3 class="section-title">Recently Uploaded Materials</h3>
        </div>
        <div class="recent-list">
          ${RECENT_UPLOADS.slice(0, 5).map(u => `
            <div class="recent-item">
              <div class="recent-item-icon">${icons[u.type] || icons.file}</div>
              <div class="recent-item-info">
                <h4>${u.title}</h4>
                <span>${u.subject} · ${u.uploader}</span>
              </div>
              <span class="recent-item-time">${u.time}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `);
}


function renderBrowseDepartments() {
  const role = state.user?.role || 'student';
  const backRoute = role === 'admin' ? 'admin-dashboard' : role === 'teacher' ? 'teacher-dashboard' : 'student-dashboard';

  return renderDashboardLayout('Departments', `
    <button class="back-btn" onclick="navigate('${backRoute}')">← Back to Dashboard</button>
    <div class="section-header" style="margin-bottom:24px">
      <h2 class="section-title" style="font-size:1.3rem">All Departments</h2>
    </div>
    <div class="dept-grid">
      ${DEPARTMENTS.map((d, i) => `
        <div class="dept-card" onclick="navigate('browse-subjects', {dept:'${d.id}'})" style="animation-delay:${i * 0.04}s">
          <div class="dept-card-icon" style="background:${d.color}20;color:${d.color}">${d.icon}</div>
          <h3>${d.name}</h3>
          <p>${d.code} Department · 4 Years · 8 Semesters</p>
          <div class="dept-card-meta">
            <span>👨‍🎓 ${d.students} students</span>
            <span>👨‍🏫 ${d.teachers} teachers</span>
          </div>
        </div>
      `).join('')}
    </div>
  `, [{ label: 'Dashboard', route: backRoute }, { label: 'Departments' }]);
}


function renderBrowseSubjects() {
  const deptId = state.params.dept || 'it';
  const dept = DEPARTMENTS.find(d => d.id === deptId) || DEPARTMENTS[0];
  const selectedYear = state.params.year || 1;
  const role = state.user?.role || 'student';

  let content = `
    <button class="back-btn" onclick="navigate('browse-departments')">← Back to Departments</button>
    <div class="welcome-card" style="background:linear-gradient(135deg, ${dept.color}30, ${dept.color}15);">
      <h2>${dept.icon} ${dept.name}</h2>
      <p>${dept.code} Department · ${dept.students} Students · ${dept.teachers} Teachers</p>
    </div>
    <div class="year-tabs">
      ${YEARS.map(y => `
        <button class="year-tab ${selectedYear == y.id ? 'active' : ''}" onclick="navigate('browse-subjects', {dept:'${deptId}', year:${y.id}})">${y.label}</button>
      `).join('')}
    </div>`;

  for (let sem = 1; sem <= 2; sem++) {
    const subjects = getSubjects(deptId, parseInt(selectedYear), sem);
    if (subjects.length === 0) continue;
    content += `
      <div class="semester-section">
        <div class="semester-title">Semester ${sem}</div>
        <div class="subject-grid">
          ${subjects.map(s => `
            <div class="subject-card" onclick="navigate('subject-resources', {dept:'${deptId}', year:${selectedYear}, sem:${sem}, code:'${s.code}', name:'${s.name.replace(/'/g, "\\'")}', type:'${s.type}'})">
              <div class="subject-icon ${s.type}">${s.type === 'lab' ? icons.lab : icons.theory}</div>
              <div class="subject-info">
                <h4>${s.name}</h4>
                <span>${s.code}</span>
              </div>
              <span class="subject-badge ${s.type}-badge">${s.type}</span>
            </div>
          `).join('')}
        </div>
      </div>`;
  }

  return renderDashboardLayout(`${dept.name}`, content,
    [{ label: 'Dashboard', route: role + '-dashboard' }, { label: 'Departments', route: 'browse-departments' }, { label: dept.code }]
  );
}


function renderSubjectResources() {
  const { dept, year, sem, code, name, type } = state.params;
  const deptObj = DEPARTMENTS.find(d => d.id === dept) || DEPARTMENTS[0];
  const role = state.user?.role || 'student';
  const resources = generateResources(name || 'Subject', code || 'XX101');
  const activeTab = state.params.resTab || 'all';

  const tabs = [
    { id: 'all', label: 'All', icon: icons.resources },
    ...RESOURCE_TYPES,
  ];

  const filtered = activeTab === 'all' ? resources : resources.filter(r => r.type === activeTab);

  return renderDashboardLayout(name || 'Subject', `
    <button class="back-btn" onclick="navigate('browse-subjects', {dept:'${dept}', year:${year}})">← Back to Subjects</button>
    <div class="welcome-card" style="background:linear-gradient(135deg, ${type === 'lab' ? 'rgba(0,230,118,0.15)' : 'rgba(99,102,241,0.15)'}, rgba(168,85,247,0.1));">
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:4px;">
        <span style="font-size:2rem">${type === 'lab' ? icons.lab : icons.theory}</span>
        <div>
          <h2 style="margin-bottom:2px">${name || 'Subject'}</h2>
          <p style="margin:0">${code} · ${deptObj.name} · Year ${year} · Semester ${sem}</p>
        </div>
      </div>
    </div>
    <div class="stats-grid" style="margin-bottom:24px">
      ${statCard(icons.notes, resources.filter(r=>r.type==='notes').length.toString(), 'Notes', 'blue')}
      ${statCard(icons.videos, resources.filter(r=>r.type==='videos').length.toString(), 'Videos', 'purple')}
      ${statCard(icons.assignments, resources.filter(r=>r.type==='assignments').length.toString(), 'Assignments', 'pink')}
      ${statCard(icons.download, resources.reduce((a,r)=>a+r.downloads,0).toLocaleString(), 'Total Downloads', 'green')}
    </div>
    <div class="resource-tabs">
      ${tabs.map(t => `
        <button class="resource-tab ${activeTab === t.id ? 'active' : ''}" onclick="navigate('subject-resources', Object.assign({}, state.params, {resTab:'${t.id}'}))">${t.icon} ${t.label}</button>
      `).join('')}
    </div>
    ${filtered.length > 0 ? `
      <div class="resource-list">
        ${filtered.map((r, i) => `
          <div class="resource-item" style="animation-delay:${i * 0.04}s">
            <div class="resource-file-icon ${fileTypeClass(r.fileType)}">${fileTypeIcon(fileTypeClass(r.fileType))}</div>
            <div class="resource-info">
              <h4>${r.title}</h4>
              <div class="resource-meta">
                <span>${r.uploader}</span>
                <span>${r.fileType}${r.size ? ' · ' + r.size : ''}</span>
                <span>${r.date}</span>
                <span>${icons.download} ${r.downloads}</span>
              </div>
            </div>
            <div class="resource-actions">
              ${role === 'teacher' || role === 'admin' ? `
                <button class="resource-action-btn" title="Edit" onclick="showToast('Edit: ${r.title}', 'info')">${icons.edit}</button>
              ` : ''}
              <button class="resource-action-btn" title="Bookmark" onclick="showToast('Bookmarked: ${r.title}', 'success')">${icons.bookmark}</button>
              <button class="resource-action-btn" title="Preview" onclick="showToast('Preview: ${r.title}', 'info')">${icons.preview}</button>
              <button class="resource-action-btn" title="Download" onclick="showToast('Downloaded: ${r.title}', 'success')">${icons.download}</button>
            </div>
          </div>
        `).join('')}
      </div>
    ` : `
      <div class="empty-state">
        <div class="empty-state-icon">${icons.resources}</div>
        <h3>No resources found</h3>
        <p>No resources available for this category yet.</p>
      </div>
    `}
  `, [
    { label: 'Departments', route: 'browse-departments' },
    { label: deptObj.code, route: 'browse-subjects', params: { dept } },
    { label: name || 'Subject' }
  ]);
}


function renderStudentBookmarks() {
  return renderDashboardLayout('Bookmarks', `
    <button class="back-btn" onclick="navigate('student-dashboard')">← Back to Dashboard</button>
    <div class="section-header" style="margin-bottom:20px">
      <h2 class="section-title" style="font-size:1.2rem">${icons.bookmark} My Bookmarks</h2>
    </div>
    <div class="empty-state">
      <div class="empty-state-icon">${icons.bookmark}</div>
      <h3>No bookmarks yet</h3>
      <p>Browse resources and bookmark items you want to save for later.</p>
    </div>
  `, [{ label: 'Dashboard', route: 'student-dashboard' }, { label: 'Bookmarks' }]);
}

function renderStudentRecent() {
  return renderDashboardLayout('Recently Viewed', `
    <button class="back-btn" onclick="navigate('student-dashboard')">← Back to Dashboard</button>
    <div class="section-header" style="margin-bottom:20px">
      <h2 class="section-title" style="font-size:1.2rem">${icons.clock} Recently Viewed</h2>
    </div>
    <div class="glass-card" style="padding:20px;border-radius:var(--radius-lg);">
      <div class="recent-list">
        ${RECENT_UPLOADS.slice(0, 4).map(u => `
          <div class="recent-item">
            <div class="recent-item-icon">${icons[u.type] || icons.file}</div>
            <div class="recent-item-info">
              <h4>${u.title}</h4>
              <span>${u.subject}</span>
            </div>
            <span class="recent-item-time">${u.time}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `, [{ label: 'Dashboard', route: 'student-dashboard' }, { label: 'Recent' }]);
}


function render() {
  const app = document.getElementById('app');
  if (!app) return;


  if (!state.user && state.route !== 'login') {
    state.route = 'login';
  }


  if (state.user && state.route === 'login') {
    state.route = state.user.role + '-dashboard';
  }

  let html = '';
  switch (state.route) {
    case 'login':
      html = renderLoginPage();
      break;

    case 'admin-dashboard':
      html = renderAdminDashboard();
      break;
    case 'admin-departments':
      html = renderAdminDepartments();
      break;
    case 'admin-users':
      html = renderAdminUsers();
      break;
    case 'admin-resources':
      html = renderAdminResources();
      break;
    case 'admin-uploads':
      html = renderAdminUploads();
      break;

    case 'teacher-dashboard':
      html = renderTeacherDashboard();
      break;
    case 'teacher-upload':
      html = renderTeacherUpload();
      break;
    case 'teacher-myuploads':
      html = renderTeacherMyUploads();
      break;

    case 'student-dashboard':
      html = renderStudentDashboard();
      break;
    case 'student-bookmarks':
      html = renderStudentBookmarks();
      break;
    case 'student-recent':
      html = renderStudentRecent();
      break;

    case 'browse-departments':
      html = renderBrowseDepartments();
      break;
    case 'browse-subjects':
      html = renderBrowseSubjects();
      break;
    case 'subject-resources':
      html = renderSubjectResources();
      break;
    default:
      html = renderLoginPage();
  }

  app.innerHTML = html;
}


document.addEventListener('DOMContentLoaded', () => {
  if (state.user) {
    state.route = state.user.role + '-dashboard';
  }
  render();
});
