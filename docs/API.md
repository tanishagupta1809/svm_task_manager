# 🔌 API Documentation

## Overview

The SVM Task Management System uses Google Apps Script to provide a REST-like API for task management operations. All requests go through the deployed Google Apps Script web app.

---

## Base URL

```
https://script.google.com/macros/d/{DEPLOYMENT_ID}/userweb
```

Replace `{DEPLOYMENT_ID}` with your actual deployment ID.

---

## Authentication

- **Type:** Public (Anyone can access)
- **Headers:** Standard HTTP headers
- **CORS:** Enabled for cross-origin requests

---

## Endpoints

### 1. Get Today's Tasks

Retrieve all tasks assigned to a team member for today.

**Request:**
```http
GET /userweb?action=getTasksForTeamMember&teamMember=John
```

**Parameters:**
- `action` (string, required): `getTasksForTeamMember`
- `teamMember` (string, required): Team member name

**Response:**
```json
{
  "success": true,
  "tasks": [
    {
      "taskId": "TASK-1714521600000",
      "taskName": "Design Homepage",
      "taskType": "Daily",
      "plannedDate": "04/30/2024",
      "actualCompletionDate": "",
      "status": "Pending",
      "priority": "High",
      "notes": "Mobile responsive design needed"
    }
  ]
}
```

**Example JavaScript:**
```javascript
const teamMember = "John";
const response = await axios.get(
  `${GAS_WEB_APP_URL}?action=getTasksForTeamMember&teamMember=${teamMember}`
);
console.log(response.data.tasks);
```

---

### 2. Get All Team Members

Retrieve list of all team members from the system.

**Request:**
```http
GET /userweb?action=getAllTeamMembers
```

**Response:**
```json
{
  "success": true,
  "teamMembers": ["John", "Mike", "Sarah"]
}
```

**Example JavaScript:**
```javascript
const response = await axios.get(
  `${GAS_WEB_APP_URL}?action=getAllTeamMembers`
);
console.log(response.data.teamMembers);
```

---

### 3. Update Task Status

Mark a task as complete and record the completion date.

**Request:**
```http
POST /userweb
Content-Type: application/x-www-form-urlencoded

action=updateTaskStatus&taskId=TASK-1714521600000&status=Done&completionDate=04/30/2024
```

**Parameters:**
- `action` (string, required): `updateTaskStatus`
- `taskId` (string, required): Task ID to update
- `status` (string, required): New status (e.g., "Done", "Pending")
- `completionDate` (string, required): Completion date (YYYY-MM-DD format)

**Response:**
```json
{
  "success": true,
  "message": "Task updated successfully"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Task not found"
}
```

**Example JavaScript:**
```javascript
const today = new Date().toISOString().split('T')[0];
const response = await axios.post(GAS_WEB_APP_URL, {
  action: 'updateTaskStatus',
  taskId: 'TASK-1714521600000',
  status: 'Done',
  completionDate: today
});
```

---

### 4. Add New Task

Create a new task in the system.

**Request:**
```http
POST /userweb
Content-Type: application/json

{
  "action": "addTask",
  "taskName": "Review Code",
  "taskType": "Daily",
  "assignedTo": "John",
  "priority": "Medium",
  "plannedDate": "2024-04-30",
  "notes": "PR #123 review"
}
```

**Parameters:**
- `action` (string, required): `addTask`
- `taskName` (string, required): Name of the task
- `taskType` (string, required): Type (Daily/Weekly/One-time)
- `assignedTo` (string, required): Team member name
- `priority` (string, optional): High/Medium/Low (default: Medium)
- `plannedDate` (string, required): Date (YYYY-MM-DD format)
- `notes` (string, optional): Task notes

**Response:**
```json
{
  "success": true,
  "taskId": "TASK-1714521600000",
  "message": "Task added successfully"
}
```

**Example JavaScript:**
```javascript
const taskData = {
  action: 'addTask',
  taskName: 'Review Code',
  taskType: 'Daily',
  assignedTo: 'John',
  priority: 'Medium',
  plannedDate: '2024-04-30',
  notes: 'PR #123'
};

const response = await axios.post(GAS_WEB_APP_URL, JSON.stringify(taskData), {
  headers: { 'Content-Type': 'application/json' }
});
console.log(response.data.taskId);
```

---

## Error Handling

All API responses follow this pattern:

**Success:**
```json
{
  "success": true,
  "data": { /* ... */ }
}
```

**Error:**
```json
{
  "success": false,
  "error": "Description of the error"
}
```

**Common Error Messages:**
- `"Task not found"` - Task ID doesn't exist
- `"Invalid action"` - Unknown action parameter
- Missing required parameters - Returns 400 error

---

## Rate Limiting

- No official rate limits
- Google Apps Script has quotas:
  - 30 minute execution limit
  - 1M requests/day per user
  - Recommend: max 10 requests/second

---

## Data Types

| Type | Format | Example |
|------|--------|---------|
| Task ID | string | TASK-1714521600000 |
| Team Member | string | John |
| Task Name | string | Design Homepage |
| Task Type | enum | Daily, Weekly, One-time |
| Status | enum | Pending, Done |
| Priority | enum | High, Medium, Low |
| Date | string (ISO) | 2024-04-30 |
| Date Display | string (US) | 04/30/2024 |

---

## Example Integration

### Complete Task Workflow

```javascript
// 1. Get all team members
const membersResponse = await axios.get(`${GAS_WEB_APP_URL}?action=getAllTeamMembers`);
const teamMembers = membersResponse.data.teamMembers;

// 2. Get tasks for a team member
const tasksResponse = await axios.get(
  `${GAS_WEB_APP_URL}?action=getTasksForTeamMember&teamMember=John`
);
const tasks = tasksResponse.data.tasks;

// 3. Mark first task as done
if (tasks.length > 0) {
  const task = tasks[0];
  const today = new Date().toISOString().split('T')[0];
  
  const updateResponse = await axios.post(GAS_WEB_APP_URL, {
    action: 'updateTaskStatus',
    taskId: task.taskId,
    status: 'Done',
    completionDate: today
  });
  
  console.log(updateResponse.data.message);
}

// 4. Add a new task
const newTaskResponse = await axios.post(GAS_WEB_APP_URL, {
  action: 'addTask',
  taskName: 'Complete Report',
  taskType: 'One-time',
  assignedTo: 'John',
  priority: 'High',
  plannedDate: new Date().toISOString().split('T')[0],
  notes: 'Monthly report'
});

console.log(`New task created: ${newTaskResponse.data.taskId}`);
```

---

## CORS & Browser Compatibility

The API is CORS-enabled and works with:
- ✅ Modern browsers (Chrome, Safari, Firefox, Edge)
- ✅ Axios, Fetch API, jQuery AJAX
- ✅ Mobile apps (with proper headers)
- ✅ Node.js with proper configuration

---

## Security Considerations

1. **Public Access:** Currently open to anyone (for team use)
2. **Data Validation:** All inputs are validated on server-side
3. **SQL Injection:** Uses Google Sheets API (not applicable)
4. **XSS Prevention:** All outputs are HTML-escaped
5. **CSRF:** Handled by Google's security

**For Production:**
- Add OAuth authentication
- Implement rate limiting
- Add request logging
- Validate email domains
- Use HTTPS only

---

## Testing

### cURL Examples

```bash
# Get team members
curl "https://script.google.com/macros/d/{DEPLOYMENT_ID}/userweb?action=getAllTeamMembers"

# Get tasks
curl "https://script.google.com/macros/d/{DEPLOYMENT_ID}/userweb?action=getTasksForTeamMember&teamMember=John"

# Update task status
curl -X POST \
  -d "action=updateTaskStatus&taskId=TASK-123&status=Done&completionDate=2024-04-30" \
  "https://script.google.com/macros/d/{DEPLOYMENT_ID}/userweb"

# Add new task
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "action":"addTask",
    "taskName":"Test Task",
    "taskType":"Daily",
    "assignedTo":"John",
    "plannedDate":"2024-04-30"
  }' \
  "https://script.google.com/macros/d/{DEPLOYMENT_ID}/userweb"
```

---

## Response Times

Typical response times:
- Get tasks: 500ms - 2s
- Add task: 1s - 3s
- Update task: 500ms - 2s
- Get team members: 300ms - 1s

(Varies based on Google Sheet size and network)

---

## Changelog

### Version 1.0 (April 2024)
- Initial API release
- 4 main endpoints
- Full CRUD operations for tasks
- Team member management

---

## Support

For API issues:
1. Check [Quick Reference](QUICK_REFERENCE.md)
2. Review [Setup Guide](SETUP.md)
3. Check browser console for errors
4. Check Apps Script logs for server errors

---

**API Version:** 1.0  
**Last Updated:** April 2024
