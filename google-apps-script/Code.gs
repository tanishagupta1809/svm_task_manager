// ============================================
// TASK MANAGEMENT SYSTEM - GOOGLE APPS SCRIPT
// ============================================

// Configuration
const SHEET_NAME = 'Tasks';
const ARCHIVE_SHEET = 'Archive';

// Initialize the spreadsheet and sheets on first run
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Task Manager')
    .addItem('Initialize Sheet', 'initializeSheet')
    .addItem('Calculate Weekly Scores', 'calculateWeeklyScores')
    .addItem('Archive Completed Tasks', 'archiveCompletedTasks')
    .addToUi();
}

// Initialize the main sheet structure
function initializeSheet() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    
    // Get or create Tasks sheet
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME, 0);
    }
    
    // Unfreeze rows first
    sheet.setFrozenRows(0);
    
    // Clear all data
    sheet.clear();
    
    // Set headers
    const headers = [
      'Task ID',
      'Task Name',
      'Task Type',
      'Assigned To',
      'Planned Date',
      'Actual Completion Date',
      'Status',
      'Priority',
      'Notes',
      'Created Date',
      'Last Modified'
    ];
    
    // Add header row
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    
    // Format header
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold').setBackground('#4285F4').setFontColor('white');
    
    // Add sample row
    const sampleData = [
      'TASK-001',
      'Sample Task',
      'Daily',
      'Sample User',
      new Date(),
      '',
      'Pending',
      'Medium',
      'This is a sample task',
      new Date(),
      new Date()
    ];
    sheet.getRange(2, 1, 1, headers.length).setValues([sampleData]);
    
    // Set column widths
    for (let i = 1; i <= headers.length; i++) {
      sheet.setColumnWidth(i, 120);
    }
    
    // Freeze header row
    sheet.setFrozenRows(1);
    
    // Get or create Archive sheet
    let archiveSheet = ss.getSheetByName(ARCHIVE_SHEET);
    if (!archiveSheet) {
      archiveSheet = ss.insertSheet(ARCHIVE_SHEET);
      archiveSheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      archiveSheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#34A853').setFontColor('white');
    }
    
    SpreadsheetApp.getUi().alert('✅ Sheet initialized successfully!\n\nHeaders created with sample data.\nEdit the sample row or add new tasks.');
  } catch (error) {
    SpreadsheetApp.getUi().alert('❌ Error: ' + error.message);
  }
}

// ============================================
// API ENDPOINTS (Called from web app)
// ============================================

/**
 * Get tasks for a specific team member for today
 */
function doGet(e) {
  return handleRequest(e);
}

/**
 * Handle POST requests from the web app
 */
function doPost(e) {
  return handleRequest(e);
}

/**
 * Main request handler
 */
function handleRequest(e) {
  const action = e.parameter.action;
  const teamMember = e.parameter.teamMember;
  
  try {
    if (action === 'getTasks' || action === 'getTasksForTeamMember') {
      return getTodaysTasks(teamMember);
    } else if (action === 'getAllTeamMembers') {
      return getAllTeamMembers();
    } else if (action === 'updateTaskStatus') {
      const taskId = e.parameter.taskId;
      const status = e.parameter.status;
      const completionDate = e.parameter.completionDate;
      return updateTaskStatus(taskId, status, completionDate);
    } else if (action === 'addTask') {
      const taskData = JSON.parse(e.postData.contents);
      return addTask(taskData);
    }
    
    return ContentService.createTextOutput(JSON.stringify({success: false, error: 'Invalid action'}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({success: false, error: error.message}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Get tasks for a specific team member for today
 */
function getTodaysTasks(teamMember) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const tasks = [];
  
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const assignedTo = row[3]; // Column D
    const plannedDate = row[4]; // Column E
    const status = row[6]; // Column G
    
    // Parse planned date
    const taskDate = new Date(plannedDate);
    taskDate.setHours(0, 0, 0, 0);
    
    // Filter by team member and date (or if it's a recurring task)
    const taskType = row[2]; // Column C
    
    if (assignedTo.toLowerCase() === teamMember.toLowerCase() && status === 'Pending') {
      if (taskType === 'Daily' || taskDate.getTime() === today.getTime()) {
        tasks.push({
          taskId: row[0],
          taskName: row[1],
          taskType: row[2],
          plannedDate: formatDate(row[4]),
          actualCompletionDate: row[5],
          status: row[6],
          priority: row[7],
          notes: row[8]
        });
      }
    }
  }
  
  return ContentService.createTextOutput(JSON.stringify({
    success: true,
    tasks: tasks
  })).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Get all unique team members
 */
function getAllTeamMembers() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  
  const teamMembers = new Set();
  
  for (let i = 1; i < data.length; i++) {
    const assignedTo = data[i][3]; // Column D
    if (assignedTo) {
      teamMembers.add(assignedTo);
    }
  }
  
  return ContentService.createTextOutput(JSON.stringify({
    success: true,
    teamMembers: Array.from(teamMembers).sort()
  })).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Update task status to Done and record completion date
 */
function updateTaskStatus(taskId, status, completionDate) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === taskId) { // Column A (Task ID)
      const range = sheet.getRange(i + 1, 1, 1, data[i].length);
      data[i][6] = status; // Column G (Status)
      data[i][5] = completionDate; // Column F (Actual Completion Date)
      data[i][10] = new Date(); // Column K (Last Modified)
      
      range.setValues([data[i]]);
      
      return ContentService.createTextOutput(JSON.stringify({
        success: true,
        message: 'Task updated successfully'
      })).setMimeType(ContentService.MimeType.JSON);
    }
  }
  
  return ContentService.createTextOutput(JSON.stringify({
    success: false,
    error: 'Task not found'
  })).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Add a new task to the sheet
 */
function addTask(taskData) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const taskId = 'TASK-' + Date.now();
  
  const newRow = [
    taskId,
    taskData.taskName,
    taskData.taskType,
    taskData.assignedTo,
    new Date(taskData.plannedDate),
    '',
    'Pending',
    taskData.priority || 'Medium',
    taskData.notes || '',
    new Date(),
    new Date()
  ];
  
  sheet.appendRow(newRow);
  
  return ContentService.createTextOutput(JSON.stringify({
    success: true,
    taskId: taskId,
    message: 'Task added successfully'
  })).setMimeType(ContentService.MimeType.JSON);
}

// ============================================
// SCORING AND MAINTENANCE FUNCTIONS
// ============================================

/**
 * Calculate weekly scores for team members based on missed/late tasks
 */
function calculateWeeklyScores() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  
  const scores = {};
  const now = new Date();
  
  for (let i = 1; i < data.length; i++) {
    const assignedTo = data[i][3]; // Column D
    const plannedDate = new Date(data[i][4]); // Column E
    const actualDate = data[i][5]; // Column F
    const status = data[i][6]; // Column G
    
    if (!scores[assignedTo]) {
      scores[assignedTo] = {
        name: assignedTo,
        completed: 0,
        missed: 0,
        late: 0,
        score: 0
      };
    }
    
    if (status === 'Done') {
      scores[assignedTo].completed++;
      if (actualDate) {
        const actualDateObj = new Date(actualDate);
        if (actualDateObj > plannedDate) {
          scores[assignedTo].late++;
          scores[assignedTo].score -= 10; // -10 points for late
        }
      }
    } else if (status === 'Pending' && plannedDate < now) {
      scores[assignedTo].missed++;
      scores[assignedTo].score -= 25; // -25 points for missed
    }
  }
  
  // Log scores
  Logger.log('Weekly Scores:');
  for (const member in scores) {
    Logger.log(`${member}: ${scores[member].score} (Completed: ${scores[member].completed}, Late: ${scores[member].late}, Missed: ${scores[member].missed})`);
  }
  
  SpreadsheetApp.getUi().alert(`Calculated scores for ${Object.keys(scores).length} team members`);
}

/**
 * Archive completed tasks older than 30 days
 */
function archiveCompletedTasks() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  const archiveSheet = ss.getSheetByName(ARCHIVE_SHEET);
  const data = sheet.getDataRange().getValues();
  
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000));
  
  const rowsToDelete = [];
  
  for (let i = data.length - 1; i >= 1; i--) {
    const status = data[i][6]; // Column G
    const completionDate = new Date(data[i][5]); // Column F
    
    if (status === 'Done' && completionDate < thirtyDaysAgo) {
      archiveSheet.appendRow(data[i]);
      rowsToDelete.push(i + 1); // Sheet rows are 1-indexed
    }
  }
  
  // Delete rows in reverse order to maintain correct indices
  rowsToDelete.sort((a, b) => b - a).forEach(row => {
    sheet.deleteRow(row);
  });
  
  SpreadsheetApp.getUi().alert(`Archived ${rowsToDelete.length} completed tasks`);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format date for display
 */
function formatDate(date) {
  if (!date) return '';
  if (typeof date === 'string') {
    return date;
  }
  const d = new Date(date);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const year = d.getFullYear();
  return `${month}/${day}/${year}`;
}

/**
 * Get date difference in days
 */
function getDateDifference(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2 - d1);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}
