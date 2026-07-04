const API_BASE_URL = 'http://localhost:8080/api/students';

// DOM Elements
const studentForm = document.getElementById('student-form');
const studentsTbody = document.getElementById('students-tbody');
const messageDiv = document.getElementById('message');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

// Load students on page load
document.addEventListener('DOMContentLoaded', () => {
    loadStudents();
});

// Form submission handler
studentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const studentId = document.getElementById('student-id').value;
    const studentData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        course: document.getElementById('course').value,
        age: parseInt(document.getElementById('age').value) || null
    };
    
    try {
        let response;
        if (studentId) {
            // Update existing student
            response = await fetch(`${API_BASE_URL}/${studentId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(studentData)
            });
        } else {
            // Create new student
            response = await fetch(API_BASE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(studentData)
            });
        }
        
        const contentType = response.headers.get("content-type");
        let result;
        
        if (contentType && contentType.includes("application/json")) {
            result = await response.json();
        } else {
            const text = await response.text();
            result = text ? { error: text } : { error: 'Unknown error' };
        }
        
        if (response.ok) {
            showMessage('Student ' + (studentId ? 'updated' : 'created') + ' successfully!', 'success');
            resetForm();
            loadStudents();
        } else {
            showMessage(result.error || result.message || 'Error: ' + response.statusText, 'error');
        }
    } catch (error) {
        showMessage('Error: ' + error.message, 'error');
    }
});

// Load all students
async function loadStudents() {
    try {
        const response = await fetch(API_BASE_URL);
        const students = await response.json();
        
        studentsTbody.innerHTML = '';
        
        if (students.length === 0) {
            studentsTbody.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-state">
                        <p>No students found. Add your first student above!</p>
                    </td>
                </tr>
            `;
        } else {
            students.forEach(student => {
                const row = createStudentRow(student);
                studentsTbody.appendChild(row);
            });
        }
    } catch (error) {
        showMessage('Error loading students: ' + error.message, 'error');
        studentsTbody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-state">
                    <p>Error loading students. Make sure the backend server is running.</p>
                </td>
            </tr>
        `;
    }
}

// Create a table row for a student
function createStudentRow(student) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.course}</td>
        <td>${student.age || 'N/A'}</td>
        <td>
            <div class="action-buttons">
                <button class="btn-edit" onclick="editStudent(${student.id})">Edit</button>
                <button class="btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
            </div>
        </td>
    `;
    return row;
}

// Edit student
async function editStudent(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`);
        const contentType = response.headers.get("content-type");
        let result;
        
        if (contentType && contentType.includes("application/json")) {
            result = await response.json();
        } else {
            const text = await response.text();
            result = text ? { error: text } : { error: 'Unknown error' };
        }
        
        if (response.ok) {
            document.getElementById('student-id').value = result.id;
            document.getElementById('name').value = result.name;
            document.getElementById('email').value = result.email;
            document.getElementById('course').value = result.course;
            document.getElementById('age').value = result.age || '';
            
            formTitle.textContent = 'Edit Student';
            submitBtn.textContent = 'Update Student';
            cancelBtn.style.display = 'inline-block';
            
            // Scroll to form
            document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
        } else {
            showMessage(result.error || result.message || 'Error loading student', 'error');
        }
    } catch (error) {
        showMessage('Error loading student: ' + error.message, 'error');
    }
}

// Delete student
async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });
        
        const contentType = response.headers.get("content-type");
        let result;
        
        if (contentType && contentType.includes("application/json")) {
            result = await response.json();
        } else {
            const text = await response.text();
            result = text ? { error: text } : { error: 'Unknown error' };
        }
        
        if (response.ok) {
            showMessage(result.message || 'Student deleted successfully!', 'success');
            loadStudents();
        } else {
            showMessage(result.error || result.message || 'Error deleting student', 'error');
        }
    } catch (error) {
        showMessage('Error deleting student: ' + error.message, 'error');
    }
}

// Reset form
function resetForm() {
    studentForm.reset();
    document.getElementById('student-id').value = '';
    formTitle.textContent = 'Add New Student';
    submitBtn.textContent = 'Add Student';
    cancelBtn.style.display = 'none';
}

// Show message
function showMessage(message, type) {
    messageDiv.textContent = message;
    messageDiv.className = `message ${type}`;
    
    setTimeout(() => {
        messageDiv.className = 'message';
    }, 5000);
}

