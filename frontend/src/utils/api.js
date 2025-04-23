

const BASE = 'http://localhost:5000';

// ── Admin Authentication ───────────────────────────────────────────────────
export async function adminSignup(data) {
  const res = await fetch(`${BASE}/api/admin/signup`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  });
  const payload = await res.json();
  if (!res.ok) throw new Error(payload.message || 'Signup failed');
  return payload;
}

export async function adminLogin(data) {
  const res = await fetch(`${BASE}/api/admin/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  });
  const payload = await res.json();
  if (!res.ok) throw new Error(payload.message || 'Login failed');
  return payload;
}

// ── Admin CRUD ─────────────────────────────────────────────────────────────
export async function createStudent(data) {
  const res = await fetch(`${BASE}/api/admin/student`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function createTeacher(data) {
  const res = await fetch(`${BASE}/api/admin/teacher`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to create teacher');
  return res.json();
}

// ── Class ──────────────────────────────────────────────────────────────────

export async function getClasses() {
  const res = await fetch(`${BASE}/api/admin/class`)
  if (!res.ok) throw new Error('Failed to fetch classes')
  // backend returns an array of { id, name, ... }
  return res.json()
}
export async function createClass({ name, section, strength }) {
  const resp = await fetch('/api/admin/class', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, section, strength: Number(strength) })
  });
  if (!resp.ok) {
    const { message } = await resp.json();
    throw new Error(message || 'Failed to create class');
  }
  return resp.json();
}

// ── Subject ──────────────────────────────────────────────────────────────

export async function createSubject(data) {
  const res = await fetch(`${BASE}/api/admin/subject`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to create subject');
  return res.json();
}




// ── Teacher Marks: Add or Update ────────────────────────────────────────────
export async function addOrUpdateMarks(entries) {
  const body = Array.isArray(entries) ? entries : [entries]
  const res = await fetch(`${BASE}/api/teacher/marks`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(body)
  })
  const payload = await res.json()
  if (!res.ok) throw new Error(payload.error || 'Failed to submit marks')
  // payload.data is an array of created/updated mark records
  return payload.data
}

// ── Teacher Results ────────────────────────────────────────────────────────
export async function getClassResults({ className, section,strength }) {
  const q = new URLSearchParams({ className, section,strength }).toString();
  const res = await fetch(`${BASE}/api/teacher/results?${q}`);
  const payload = await res.json();
  if (!res.ok) throw new Error(payload.error || 'Failed to fetch class results');
  return payload.data;
}

export async function getStudentResults(studentId) {
  const res = await fetch(`${BASE}/api/teacher/results/${encodeURIComponent(studentId)}`);
  const payload = await res.json();
  if (!res.ok) throw new Error(payload.error || 'Failed to fetch student results');
  return { student: payload.student, marks: payload.marks };
}

// ── Student Results & Downloads ─────────────────────────────────────────────
export async function getStudentResult(rollNumber) {
  const res = await fetch(`${BASE}/api/student/result/${encodeURIComponent(rollNumber)}`);
  const payload = await res.json();
  if (!res.ok) throw new Error(payload.message || 'Failed to fetch result');
  return payload.data;
}

export async function downloadStudentResultPDF(rollNumber) {
  const res = await fetch(
    `${BASE}/api/student/result/${encodeURIComponent(rollNumber)}/pdf`
  );
  if (!res.ok) throw new Error(`Status ${res.status}`);
  const blob = await res.blob();
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${rollNumber}_Result.pdf`;
  document.body.append(link);
  link.click();
  link.remove();
}

export async function downloadStudentResultExcel(rollNumber) {
  const res = await fetch(
    `${BASE}/api/student/result/${encodeURIComponent(rollNumber)}/excel`
  );
  if (!res.ok) throw new Error(`Status ${res.status}`);
  const blob = await res.blob();
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${rollNumber}_Result.xlsx`;
  document.body.append(link);
  link.click();
  link.remove();
}

//extrs
export async function getAllStudents({ limit = 100 } = {}) {
   const res = await fetch(`${BASE}/api/admin/students?limit=${limit}`);
   const payload = await res.json();
    if (!res.ok) throw new Error(payload.message || 'Failed to fetch students');
    // our server wraps in { success, data }
    return payload.data;
  }

  export async function getResultsByStudent(studentId) {
      const res = await fetch(`${BASE}/api/admin/results/${encodeURIComponent(studentId)}`);
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.message || 'Failed to fetch results');
      return payload.data;
    }

    export const studentService = {
        getAllStudents
      };
      
      export const resultService = {
        getResultsByStudent
      };


      export async function teacherLogin(teacherId) {
        const res = await fetch(`${BASE}/api/teacher/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ teacherId }),
        });
        const data = await res.json();
        if (!res.ok) {
          // the back‑end sticks any error message in `error` (or `message`)
          throw new Error(data.error || data.message || 'Login failed');
        }
        // data.teacher contains the teacher record
        return data.teacher;
      }


   
export async function studentLogin(studentId) {
  const res = await fetch(`${BASE}/api/student/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ studentId })
  });

  const data = await res.json();
  if (!res.ok) {
    // throw so your UI can catch() and display data.error
    throw new Error(data.error || 'Login failed');
  }
  return data.student;
}

export const loginParent = async (email) => {
  const res = await fetch('/api/parent/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Login failed');
  }
  return data.data;
};


// DELETE /api/admin/class/:id
export async function deleteClass(id) {
  const res = await fetch(`${BASE}/api/admin/class/${encodeURIComponent(id)}`, {
    method: 'DELETE'
  })
  if (!res.ok) throw new Error(`Could not delete class (${res.status})`)
}

// PUT /api/admin/class/:id
export async function updateClass(id, data) {
  const res = await fetch(`${BASE}/api/admin/class/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) {
    const payload = await res.json()
    throw new Error(payload.message || `Update failed (${res.status})`)
  }
  return res.json()
}


//subjects

export async function getSubjects() {
  const res = await fetch(`${BASE}/api/admin/subjects`);
  if (!res.ok) throw new Error('Failed to fetch subjects');
  return res.json();
}

export async function addSubject(data) {
  const res = await fetch(`${BASE}/api/admin/subject`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  const payload = await res.json();
  if (!res.ok) throw new Error(payload.message || 'Failed to create subject');
  return payload.subject;
}

export async function updateSubject(id, data) {
  const res = await fetch(`${BASE}/api/admin/subject/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  const payload = await res.json();
  if (!res.ok) throw new Error(payload.message || 'Failed to update subject');
  return payload.subject;
}

export async function deleteSubject(id) {
  const res = await fetch(`${BASE}/api/admin/subject/${encodeURIComponent(id)}`, {
    method: 'DELETE'
  });
  const payload = await res.json();
  if (!res.ok) throw new Error(payload.message || 'Failed to delete subject');
  return payload;
}

export const subjectService = {
  getSubjects,
  addSubject,
  updateSubject,
  deleteSubject
};

export async function getStats() {
  const res = await fetch(`${BASE_URL}/stats`);
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}