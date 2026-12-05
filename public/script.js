const API_URL = '/api/students';

const studentForm = document.getElementById('studentForm');
const formTitle = document.getElementById('formTitle');
const studentIdInput = document.getElementById('studentId');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const courseInput = document.getElementById('course');
const ageInput = document.getElementById('age');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const statusMsg = document.getElementById('statusMsg');
const studentList = document.getElementById('studentList');
const studentCount = document.getElementById('studentCount');
const refreshBtn = document.getElementById('refreshBtn');

function showStatus(message, isError = false) {
  statusMsg.textContent = message;
  statusMsg.className = `status-msg ${isError ? 'error' : 'success'}`;
}

function resetForm() {
  studentForm.reset();
  studentIdInput.value = '';
  formTitle.textContent = 'Add New Student';
  submitBtn.textContent = 'Add Student';
  cancelBtn.classList.add('hidden');
}

async function fetchStudents() {
  try {
    const res = await fetch(API_URL);
    const result = await res.json();
    const students = result.data || [];

    studentCount.textContent = students.length;
    studentList.innerHTML = '';

    if (students.length === 0) {
      studentList.innerHTML = '<p style="color:#777;">No students found. Add one above!</p>';
      return;
    }

    students.forEach((student) => {
      const item = document.createElement('div');
      item.className = 'student-item';
      item.innerHTML = `
        <div class="student-info">
          <strong>${student.name}</strong>
          <span>${student.email} • ${student.course} • Age: ${student.age}</span>
        </div>
        <div class="student-actions">
          <button type="button" class="secondary" onclick="editStudent('${student._id}')">Edit</button>
          <button type="button" class="danger" onclick="deleteStudent('${student._id}')">Delete</button>
        </div>
      `;
      studentList.appendChild(item);
    });
  } catch (error) {
    showStatus('Failed to load students', true);
  }
}

studentForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = studentIdInput.value;
  const payload = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    course: courseInput.value.trim(),
    age: Number(ageInput.value),
  };

  try {
    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      const msg = data.details ? data.details.join(', ') : data.error;
      showStatus(msg || 'Something went wrong', true);
      return;
    }

    showStatus(data.message || 'Saved successfully');
    resetForm();
    fetchStudents();
  } catch (error) {
    showStatus('Network error. Is the server running?', true);
  }
});

window.editStudent = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    const result = await res.json();
    const student = result.data;

    studentIdInput.value = student._id;
    nameInput.value = student.name;
    emailInput.value = student.email;
    courseInput.value = student.course;
    ageInput.value = student.age;

    formTitle.textContent = 'Edit Student';
    submitBtn.textContent = 'Update Student';
    cancelBtn.classList.remove('hidden');
    showStatus('');
  } catch (error) {
    showStatus('Could not load student details', true);
  }
};

window.deleteStudent = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    const data = await res.json();

    if (!res.ok) {
      showStatus(data.error || 'Delete failed', true);
      return;
    }

    showStatus(data.message || 'Student deleted');
    fetchStudents();
  } catch (error) {
    showStatus('Failed to delete student', true);
  }
};

cancelBtn.addEventListener('click', () => {
  resetForm();
  showStatus('');
});

refreshBtn.addEventListener('click', fetchStudents);

// Initial load
fetchStudents();
