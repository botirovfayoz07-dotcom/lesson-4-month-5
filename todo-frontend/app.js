// DOM Elements
const registerPage = document.getElementById('registerPage');
const loginPage = document.getElementById('loginPage');
const todoPage = document.getElementById('todoPage');
const showLogin = document.getElementById('showLogin');
const showRegister = document.getElementById('showRegister');
const registerBtn = document.getElementById('registerBtn');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const message = document.getElementById('message');
const userInfo = document.getElementById('userInfo');

// Backend API Configuration - BU YERNI O'ZGARTIRING
// Sizning backend manzilingizni qo'ying
// Masalan: http://localhost:5000 yoki http://localhost:3000
const API_BASE_URL = 'http://localhost:5000'; // Backend manzili

// App state
let currentUser = null;
let tasks = [];
let editTaskId = null;

// ========== EVENT LISTENERS ==========

// Page navigation
showLogin.addEventListener('click', () => {
    showPage(loginPage);
    hideMessage();
});

showRegister.addEventListener('click', () => {
    showPage(registerPage);
    hideMessage();
});

// Register button
registerBtn.addEventListener('click', registerUser);

// Login button
loginBtn.addEventListener('click', loginUser);

// Logout button
logoutBtn.addEventListener('click', logoutUser);

// Add/Update task button
addTaskBtn.addEventListener('click', handleTaskAction);

// Enter key for task input
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleTaskAction();
    }
});

// Sayt yuklanganda foydalanuvchi tokenini tekshirish
document.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
});

// ========== FUNCTIONS ==========

// Page Navigation
function showPage(page) {
    // Hide all pages
    registerPage.classList.remove('active');
    loginPage.classList.remove('active');
    todoPage.classList.remove('active');
    
    // Show selected page
    page.classList.add('active');
    
    // Clear message
    hideMessage();
}

// Show message
function showMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
    message.style.display = 'block';
    
    // Auto hide after 5 seconds
    setTimeout(hideMessage, 5000);
}

function hideMessage() {
    message.style.display = 'none';
}

// Check if user is already logged in
function checkAuthStatus() {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
        try {
            currentUser = JSON.parse(userData);
            userInfo.textContent =` Welcome, ${currentUser.firstname} ${currentUser.lastname}`;
            showPage(todoPage);
            loadTasks();
        } catch (error) {
            console.error('Error parsing user data:', error);
            logoutUser();
        }
    } else {
        showPage(registerPage);
    }
}

// ========== AUTH FUNCTIONS ==========

// Register user
async function registerUser() {
    const firstName = document.getElementById('regName').value.trim();
    const lastName = document.getElementById('regLastName').value.trim();
    const age = document.getElementById('regAge').value.trim();
    const gender = document.getElementById('regGender').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    
    // Validation
    if (!firstName,  !lastName,  !age,  !gender,  !phone,  !email,  !password) {
        showMessage('Please fill in all required fields', 'error');
        return;
    }
    
    try {
        // Sizning backend API'ingizga mos keladigan ma'lumotlar strukturasi
        const userData = {
            firstname: firstName,
            lastname: lastName,
            age: parseInt(age),
            gender: gender,
            phone_num: phone,
            email: email,
            password: password
        };
        
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showMessage(data.massage || 'Registration successful! Please login.', 'success');
            
            // Clear form
            document.getElementById('regName').value = '';
            document.getElementById('regLastName').value = '';
            document.getElementById('regAge').value = '';
            document.getElementById('regGender').value = '';
            document.getElementById('regPhone').value = '';
            document.getElementById('regEmail').value = '';
            document.getElementById('regPassword').value = '';
            
            // Switch to login page after 1.5 seconds
            setTimeout(() => showPage(loginPage), 1500);
        } else {
            showMessage(data.message || 'Registration failed', 'error');
        }
    } catch (error) {
        console.error('Error registering:', error);
        showMessage('Error connecting to server. Please check if backend is running.', 'error');
    }
}

// Login user
async function loginUser() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    
    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok && data.accessToken) {
            // Save token
            localStorage.setItem('token', data.accessToken);
            
            // User ma'lumotlarini olish
            try {
                // Agar backendda /auth/me endpoint bo'lsa
                const userResponse = await fetch(`${API_BASE_URL}/auth/me`, {
                    headers: {
                        'Authorization': `Bearer ${data.accessToken}`
                    }
                });
                
                if (userResponse.ok) {
                    const userData = await userResponse.json();
                    currentUser = userData;
                    localStorage.setItem('user', JSON.stringify(userData));
                    userInfo.textContent = `Welcome, ${currentUser.firstname} ${currentUser.lastname}`;
                } else {
                    // Agar /auth/me endpoint bo'lmasa
                    currentUser = { 
                        email: email, 
                        firstname: email.split('@')[0],
                        lastname: '' 
                    };
                    localStorage.setItem('user', JSON.stringify(currentUser));
                    userInfo.textContent =` Welcome, ${currentUser.firstname}`;
                }
            } catch (userError) {
                console.log('User info endpoint not available, using default');
                currentUser = { 
                    email: email, 
                    firstname: email.split('@')[0],
                    lastname: '' 
                };
                localStorage.setItem('user', JSON.stringify(currentUser));
                userInfo.textContent = `Welcome, ${currentUser.firstname}`;
            }
            
            showPage(todoPage);
            loadTasks();
            showMessage(data.massage || 'Login successful!', 'success');
            
            // Clear form
            document.getElementById('loginEmail').
            value = '';
            document.getElementById('loginPassword').value = '';
        } else {
            showMessage(data.message || 'Invalid email or password', 'error');
        }
    } catch (error) {
        console.error('Error logging in:', error);
        showMessage('Error connecting to server. Please check if backend is running.', 'error');
    }
}

// Logout user
function logoutUser() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    currentUser = null;
    tasks = [];
    editTaskId = null;
    
    userInfo.textContent = '';
    showPage(registerPage);
    showMessage('Logged out successfully', 'success');
}

// ========== TODO FUNCTIONS ==========

// Load tasks from backend
async function loadTasks() {
    try {
        const token = localStorage.getItem('token');
        if (!token) {
            showMessage('Please login first', 'error');
            showPage(loginPage);
            return;
        }
        
        const response = await fetch(`${API_BASE_URL}/todos`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        const data = await response.json();
        
        if (response.ok) {
            tasks = data.data || [];
            renderTasks();
        } else {
            showMessage(data.message || 'Failed to load tasks', 'error');
        }
    } catch (error) {
        console.error('Error loading tasks:', error);
        showMessage('Error connecting to server', 'error');
    }
}

// Render tasks to the DOM
function renderTasks() {
    if (tasks.length === 0) {
        emptyState.style.display = 'block';
        taskList.innerHTML = '';
        taskList.appendChild(emptyState);
        return;
    }
    
    emptyState.style.display = 'none';
    taskList.innerHTML = '';
    
    tasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item';
        taskItem.dataset.id = task._id || task.id;
        
        taskItem.innerHTML = `
            <div class="task-content">${task.title}</div>
            <div class="task-actions">
                <button class="edit-btn" onclick="editTask('${task._id || task.id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="delete-btn" onclick="deleteTask('${task._id || task.id}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        
        taskList.appendChild(taskItem);
    });
}

// Handle Add/Update task action
async function handleTaskAction() {
    if (editTaskId) {
        await updateTask();
    } else {
        await addTask();
    }
}

// Add new task
async function addTask() {
    const title = taskInput.value.trim();
    
    if (!title) {
        showMessage('Please enter a task', 'error');
        return;
    }
    
    try {
        const token = localStorage.getItem('token');
        if (!token) {
            showMessage('Please login first', 'error');
            showPage(loginPage);
            return;
        }
        
        const response = await fetch(`${API_BASE_URL}/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ title })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            tasks.unshift(data.data);
            renderTasks();
            taskInput.value = '';
            showMessage(data.massage || 'Task added successfully', 'success');
        } else {
            showMessage(data.message || 'Failed to add task', 'error');
        }
    } catch (error) {
        console.error('Error adding task:', error);
        showMessage('Error connecting to server', 'error');
    }
}

// Edit task
function editTask(id) {
    const task = tasks.find(t => t._id === id || t.id === id);
    if (!task) return;
    
    taskInput.value = task.
    title;
    editTaskId = id;
    addTaskBtn.textContent = 'Update Task';
    
    // Scroll to input
    taskInput.focus();
    showMessage(`Editing task: "${task.title}"`, 'success');
}

// Update task
async function updateTask() {
    const title = taskInput.value.trim();
    
    if (!title) {
        showMessage('Please enter a task', 'error');
        return;
    }
    
    if (!editTaskId) return;
    
    try {
        const token = localStorage.getItem('token');
        if (!token) {
            showMessage('Please login first', 'error');
            showPage(loginPage);
            return;
        }
        
        const response = await fetch(`${API_BASE_URL}/todos/${editTaskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ title })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            const taskIndex = tasks.findIndex(t => t._id === editTaskId || t.id === editTaskId);
            if (taskIndex !== -1) {
                tasks[taskIndex] = data.data;
                renderTasks();
                taskInput.value = '';
                editTaskId = null;
                addTaskBtn.textContent = 'Add Task';
                showMessage(data.massage || 'Task updated successfully', 'success');
            }
        } else {
            showMessage(data.message || 'Failed to update task', 'error');
        }
    } catch (error) {
        console.error('Error updating task:', error);
        showMessage('Error connecting to server', 'error');
    }
}

// Delete task
async function deleteTask(id) {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    try {
        const token = localStorage.getItem('token');
        if (!token) {
            showMessage('Please login first', 'error');
            showPage(loginPage);
            return;
        }
        
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        const data = await response.json();
        
        if (response.ok) {
            tasks = tasks.filter(t => (t._id !== id && t.id !== id));
            renderTasks();
            showMessage(data.massage || 'Task deleted successfully', 'success');
        } else {
            showMessage(data.message || 'Failed to delete task', 'error');
        }
    } catch (error) {
        console.error('Error deleting task:', error);
        showMessage('Error connecting to server', 'error');
    }
}

// Global functions for onclick events
window.editTask = editTask;
window.deleteTask = deleteTask;