// ============================================
// TASK MANAGEMENT SYSTEM - WEB APP
// Mobile-Friendly Frontend with AI Features
// ============================================

// Configuration - CHANGE THIS TO YOUR GOOGLE APPS SCRIPT WEB APP URL
const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzOFXR0hORvuzllb8u97V1EWSo8SRKPsL5yl3wDOoRgBIWz-lhWzxtHIrJJEHZJvZdf/exec';

// Global state
let currentTeamMember = null;
let tasksData = [];
let currentSelectedTask = null;

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializePage();
});

function initializePage() {
    updateDateDisplay();
    loadTeamMembers();
    setToday();
}

/**
 * Update the date display
 */
function updateDateDisplay() {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = today.toLocaleDateString('en-US', options);
    document.getElementById('dateDisplay').textContent = `Today: ${dateStr}`;
}

/**
 * Set today's date as default for planned date
 */
function setToday() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('taskPlannedDate').value = today;
}

// ============================================
// TEAM MEMBER MANAGEMENT
// ============================================

/**
 * Load all team members from Google Sheet
 */
async function loadTeamMembers() {
    try {
        const response = await axios.get(`${GAS_WEB_APP_URL}?action=getAllTeamMembers`);
        const teamMembers = response.data.teamMembers;
        
        const select = document.getElementById('teamMember');
        teamMembers.forEach(member => {
            const option = document.createElement('option');
            option.value = member;
            option.textContent = member;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading team members:', error);
        showError('Failed to load team members. Make sure the Google Apps Script is deployed.');
    }
}

// ============================================
// TASK LOADING AND DISPLAY
// ============================================

/**
 * Load tasks for selected team member
 */
async function loadTasks() {
    const select = document.getElementById('teamMember');
    currentTeamMember = select.value;
    
    if (!currentTeamMember) {
        document.getElementById('tasksContainer').style.display = 'none';
        document.getElementById('emptyState').style.display = 'flex';
        document.getElementById('quickStats').style.display = 'none';
        document.getElementById('addTaskSection').style.display = 'none';
        return;
    }
    
    showLoading(true);
    document.getElementById('emptyState').style.display = 'none';
    
    try {
        const response = await axios.get(
            `${GAS_WEB_APP_URL}?action=getTasksForTeamMember&teamMember=${encodeURIComponent(currentTeamMember)}`
        );
        
        tasksData = response.data.tasks || [];
        
        // Separate recurring and one-time tasks
        const recurringTasks = tasksData.filter(task => task.taskType === 'Daily' || task.taskType === 'Weekly');
        const oneTimeTasks = tasksData.filter(task => task.taskType === 'One-time');
        
        // Display tasks
        displayTasks(recurringTasks, 'recurringTasks');
        displayTasks(oneTimeTasks, 'oneTTimeTasks');
        
        // Update quick stats
        updateQuickStats();
        
        // Show sections
        document.getElementById('tasksContainer').style.display = 'block';
        document.getElementById('quickStats').style.display = 'grid';
        document.getElementById('addTaskSection').style.display = 'block';
        
        showLoading(false);
    } catch (error) {
        console.error('Error loading tasks:', error);
        showError('Failed to load tasks. Please check your connection and try again.');
        showLoading(false);
    }
}

/**
 * Display tasks in the specified container
 */
function displayTasks(tasks, containerId) {
    const container = document.getElementById(containerId);
    
    if (tasks.length === 0) {
        container.innerHTML = '<p class="empty-state">No tasks in this section</p>';
        return;
    }
    
    container.innerHTML = tasks.map(task => createTaskCard(task)).join('');
}

/**
 * Create HTML for a task card
 */
function createTaskCard(task) {
    const priority = task.priority || 'Medium';
    const priorityClass = priority.toLowerCase();
    const typeClass = task.taskType.toLowerCase().replace('-', '');
    
    return `
        <div class="task-card ${priorityClass}" onclick="showTaskDetail('${task.taskId}')">
            <div class="task-header">
                <div>
                    <div class="task-name">${escapeHtml(task.taskName)}</div>
                    <span class="task-type ${typeClass}">${task.taskType}</span>
                </div>
            </div>
            <div class="task-details">
                ${task.plannedDate ? `<div class="task-detail">📅 ${task.plannedDate}</div>` : ''}
                ${task.priority ? `<div class="task-detail">🎯 ${task.priority}</div>` : ''}
            </div>
            ${task.notes ? `<div class="task-details" style="margin-bottom: 8px;"><strong>Notes:</strong> ${escapeHtml(task.notes)}</div>` : ''}
            <div class="task-actions">
                <button class="btn btn-success btn-small" onclick="markTaskDone('${task.taskId}', event)">✓ Done</button>
            </div>
        </div>
    `;
}

/**
 * Update quick stats
 */
function updateQuickStats() {
    const total = tasksData.length;
    const completed = tasksData.filter(t => t.status === 'Done').length;
    const pending = total - completed;
    
    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('pendingTasks').textContent = pending;
}

// ============================================
// TASK DETAIL MODAL
// ============================================

/**
 * Show task detail in modal
 */
function showTaskDetail(taskId) {
    const task = tasksData.find(t => t.taskId === taskId);
    if (!task) return;
    
    currentSelectedTask = task;
    
    // Populate modal
    document.getElementById('modalTaskName').textContent = escapeHtml(task.taskName);
    document.getElementById('modalTaskType').textContent = task.taskType;
    document.getElementById('modalTaskPriority').textContent = task.priority || 'Medium';
    document.getElementById('modalTaskPlannedDate').textContent = task.plannedDate;
    document.getElementById('modalTaskNotes').textContent = task.notes || 'No notes';
    
    // Generate AI suggestion
    generateAISuggestion(task);
    
    // Show modal
    document.getElementById('taskModal').classList.add('active');
}

/**
 * Close task detail modal
 */
function closeTaskModal() {
    document.getElementById('taskModal').classList.remove('active');
    currentSelectedTask = null;
}

/**
 * Generate AI suggestion for the task
 */
function generateAISuggestion(task) {
    const suggestionDiv = document.getElementById('aiSuggestion');
    const suggestionText = document.getElementById('aiSuggestionText');
    
    // Simple AI-like suggestions based on task characteristics
    let suggestion = '';
    
    if (task.taskType === 'Daily') {
        suggestion = 'This is a recurring daily task. Consider batching similar daily tasks together for efficiency.';
    } else if (task.taskType === 'Weekly') {
        suggestion = 'This weekly task should be done consistently. Block dedicated time in your calendar.';
    } else if (task.taskType === 'One-time') {
        suggestion = 'Complete this one-time task today to avoid postponement. Break it into smaller steps if needed.';
    }
    
    if (task.priority === 'High') {
        suggestion += ' This is marked as high priority - focus on completing it first.';
    }
    
    if (task.notes && task.notes.includes('urgent')) {
        suggestion += ' The notes mention urgency - prioritize this task.';
    }
    
    if (suggestion) {
        suggestionText.textContent = suggestion;
        suggestionDiv.style.display = 'block';
    } else {
        suggestionDiv.style.display = 'none';
    }
}

// ============================================
// TASK ACTIONS
// ============================================

/**
 * Mark task as done
 */
async function markTaskDone(taskId, event) {
    if (event) {
        event.stopPropagation();
    }
    
    const today = new Date().toISOString().split('T')[0];
    
    try {
        const response = await axios.post(GAS_WEB_APP_URL, {
            action: 'updateTaskStatus',
            taskId: taskId,
            status: 'Done',
            completionDate: today
        });
        
        if (response.data.success) {
            showSuccess('Task marked as done! ✓');
            
            // Reload tasks after a short delay for visual feedback
            setTimeout(() => {
                loadTasks();
                closeTaskModal();
            }, 500);
        } else {
            showError('Failed to update task: ' + response.data.error);
        }
    } catch (error) {
        console.error('Error updating task:', error);
        showError('Failed to update task. Please try again.');
    }
}

/**
 * Add new task
 */
async function addNewTask(event) {
    event.preventDefault();
    
    const taskName = document.getElementById('taskName').value;
    const taskType = document.getElementById('taskType').value;
    const priority = document.getElementById('taskPriority').value;
    const plannedDate = document.getElementById('taskPlannedDate').value;
    const notes = document.getElementById('taskNotes').value;
    
    if (!currentTeamMember) {
        showError('Please select a team member first');
        return;
    }
    
    const taskData = {
        taskName: taskName,
        taskType: taskType,
        assignedTo: currentTeamMember,
        priority: priority,
        plannedDate: plannedDate,
        notes: notes
    };
    
    try {
        const response = await axios.post(GAS_WEB_APP_URL, {
            action: 'addTask',
            ...taskData
        });
        
        if (response.data.success) {
            showSuccess('Task added successfully!');
            
            // Reset form
            document.getElementById('addTaskForm').reset();
            setToday();
            
            // Reload tasks
            setTimeout(() => {
                loadTasks();
            }, 500);
        } else {
            showError('Failed to add task');
        }
    } catch (error) {
        console.error('Error adding task:', error);
        showError('Failed to add task. Please try again.');
    }
}

// ============================================
// UI UTILITIES
// ============================================

/**
 * Show loading indicator
 */
function showLoading(show) {
    document.getElementById('loading').style.display = show ? 'flex' : 'none';
}

/**
 * Show error message
 */
function showError(message) {
    const alert = document.getElementById('errorAlert');
    alert.textContent = message;
    alert.style.display = 'block';
    
    setTimeout(() => {
        alert.style.display = 'none';
    }, 5000);
}

/**
 * Show success message
 */
function showSuccess(message) {
    const alert = document.getElementById('successAlert');
    alert.textContent = message;
    alert.style.display = 'block';
    
    setTimeout(() => {
        alert.style.display = 'none';
    }, 5000);
}

/**
 * Escape HTML characters to prevent XSS
 */
function escapeHtml(text) {
    if (!text) return '';
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ============================================
// SERVICE WORKER REGISTRATION (for offline support)
// ============================================

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js').catch(err => {
        console.log('Service Worker registration failed:', err);
    });
}
