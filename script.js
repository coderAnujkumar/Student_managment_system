document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('studentForm');
  const nameInput = document.getElementById('name');
  const ageInput = document.getElementById('age');
  const gradeInput = document.getElementById('grade');
  const tableBody = document.getElementById('studentsTableBody');

  // Fetch and display students
  async function fetchStudents() {
    const res = await fetch('/students');
    const students = await res.json();

    tableBody.innerHTML = '';
    students.forEach(student => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.grade}</td>
        <td>
          <button class="btn btn-sm btn-danger" onclick="deleteStudent(${student.id})">Delete</button>
        </td>
      `;
      tableBody.appendChild(tr);
    });
  }

  // Submit new student
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const student = {
      name: nameInput.value,
      age: parseInt(ageInput.value),
      grade: gradeInput.value,
    };

    await fetch('/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student)
    });

    form.reset();
    fetchStudents();
  });

  // Global delete function
  window.deleteStudent = async (id) => {
    await fetch(`/students/${id}`, { method: 'DELETE' });
    fetchStudents();
  };

  // Initial load
  fetchStudents();
});
