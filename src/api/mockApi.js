const SEED_USERS = [
  { id: 1, email: 'admin@fapd.edu', password: 'Admin@123', role: 'ADMIN', name: 'Admin User', department: 'Administration' },
  { id: 2, email: 'hod@fapd.edu', password: 'Admin@123', role: 'HOD', name: 'Dr. Smith', department: 'Computer Science' },
  { id: 3, email: 'faculty1@fapd.edu', password: 'Admin@123', role: 'FACULTY', name: 'Alice Johnson', department: 'Computer Science' },
  { id: 4, email: 'faculty2@fapd.edu', password: 'Admin@123', role: 'FACULTY', name: 'Bob Williams', department: 'Information Technology' }
];

const SEED_PERFORMANCE = [
  { id: 1, faculty_id: 3, academic_year: '2023-2024', teaching_score: 35, research_score: 25, publications: 2, publications_score: 15, other_score: 8, total_score: 83, remarks: 'Excellent performance' },
  { id: 2, faculty_id: 4, academic_year: '2023-2024', teaching_score: 20, research_score: 10, publications: 1, publications_score: 10, other_score: 5, total_score: 45, remarks: 'Needs improvement' }
];

// Initialize LocalStorage
export const initDB = () => {
  if (!localStorage.getItem('fapd_users')) {
    localStorage.setItem('fapd_users', JSON.stringify(SEED_USERS));
  }
  if (!localStorage.getItem('fapd_performance')) {
    localStorage.setItem('fapd_performance', JSON.stringify(SEED_PERFORMANCE));
  }
};

const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  login: async (email, password) => {
    await delay();
    const users = JSON.parse(localStorage.getItem('fapd_users'));
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const token = btoa(JSON.stringify({ id: user.id, email: user.email, role: user.role, exp: Date.now() + 86400000 }));
      return { token, user: { id: user.id, email: user.email, role: user.role, name: user.name, department: user.department } };
    }
    throw new Error('Invalid credentials');
  },

  getCurrentUser: async (token) => {
    await delay(200);
    try {
      const payload = JSON.parse(atob(token));
      if (payload.exp < Date.now()) throw new Error('Token expired');
      const users = JSON.parse(localStorage.getItem('fapd_users'));
      const user = users.find(u => u.id === payload.id);
      return user;
    } catch {
      throw new Error('Invalid token');
    }
  },

  getPerformance: async (facultyId) => {
    await delay();
    const records = JSON.parse(localStorage.getItem('fapd_performance')) || [];
    return records.filter(r => r.faculty_id === facultyId);
  },

  getAllPerformance: async () => {
    await delay();
    const records = JSON.parse(localStorage.getItem('fapd_performance')) || [];
    const users = JSON.parse(localStorage.getItem('fapd_users')) || [];
    return records.map(r => ({
      ...r,
      faculty_name: users.find(u => u.id === r.faculty_id)?.name || 'Unknown'
    }));
  },

  savePerformance: async (data) => {
    await delay();
    const records = JSON.parse(localStorage.getItem('fapd_performance')) || [];
    if (data.id) {
      const index = records.findIndex(r => r.id === data.id);
      records[index] = data;
    } else {
      data.id = Date.now();
      records.push(data);
    }
    localStorage.setItem('fapd_performance', JSON.stringify(records));
    return data;
  },

  getAllUsers: async () => {
    await delay();
    return JSON.parse(localStorage.getItem('fapd_users')) || [];
  },

  saveUser: async (user) => {
    await delay();
    const users = JSON.parse(localStorage.getItem('fapd_users')) || [];
    if (user.id) {
      const index = users.findIndex(u => u.id === user.id);
      users[index] = { ...users[index], ...user };
    } else {
      user.id = Date.now();
      users.push(user);
    }
    localStorage.setItem('fapd_users', JSON.stringify(users));
    return user;
  },

  deleteUser: async (id) => {
    await delay();
    let users = JSON.parse(localStorage.getItem('fapd_users')) || [];
    users = users.filter(u => u.id !== id);
    localStorage.setItem('fapd_users', JSON.stringify(users));
  }
};
