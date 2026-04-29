# 📋 SVM Task Management System - Complete Setup Guide

## System Overview

The SVM Task Management System is a mobile-friendly web application that integrates with Google Sheets for task management. It allows team members to view their assigned tasks and mark them as complete, with automatic updates to the backend spreadsheet.

### Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   MOBILE WEB APP                         │
│  (HTML/CSS/JavaScript - Responsive Design)              │
│  - Team member selector                                 │
│  - Today's tasks display                                │
│  - Task completion tracking                             │
│  - AI-powered suggestions                               │
└────────────────────┬────────────────────────────────────┘
                     │ API Calls (JSON)
                     ▼
┌─────────────────────────────────────────────────────────┐
│         GOOGLE APPS SCRIPT (Backend API)                │
│  - Google Sheet management                              │
│  - Task data persistence                                │
│  - Scoring calculations                                 │
│  - Web app deployment endpoint                          │
└────────────────────┬────────────────────────────────────┘
                     │ Reads/Writes
                     ▼
┌─────────────────────────────────────────────────────────┐
│            GOOGLE SHEET DATABASE                         │
│  - Tasks table (8 columns)                              │
│  - Archive sheet for completed tasks                    │
│  - Team member tracking                                 │
└─────────────────────────────────────────────────────────┘
```

---

## Part 1: Google Sheet Setup

### Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Click "Create a new spreadsheet"
3. Name it: **"SVM Task Management"**
4. Keep it in your default location

### Step 2: Set Up Google Apps Script

1. In your Google Sheet, go to **Tools** → **Script editor**
2. This opens Google Apps Script
3. Delete all default code
4. Copy the entire contents of `google-apps-script/Code.gs` from this project
5. Paste it into the Apps Script editor
6. Save the project (Ctrl+S or Cmd+S)

### Step 3: Initialize the Sheet

1. Back in your Google Sheet, you'll see a new menu: **Task Manager**
2. Click **Task Manager** → **Initialize Sheet**
3. Grant necessary permissions when prompted
4. This creates the proper column structure with headers:
   - Task ID
   - Task Name
   - Task Type (Daily/Weekly/One-time)
   - Assigned To
   - Planned Date
   - Actual Completion Date
   - Status (Pending/Done)
   - Priority
   - Notes
   - Created Date
   - Last Modified

### Step 4: Add Sample Data (Optional)

Add a few test tasks to your sheet:

| Task ID | Task Name | Task Type | Assigned To | Planned Date | Actual Completion Date | Status | Priority | Notes |
|---------|-----------|-----------|-------------|--------------|------------------------|--------|----------|-------|
| TEST-001 | Design Homepage | Daily | John | 2024-04-30 | | Pending | High | Mobile responsive |
| TEST-002 | Review Code | Daily | Sarah | 2024-04-30 | | Pending | Medium | PR #123 |
| TEST-003 | Write Documentation | One-time | Mike | 2024-04-30 | | Pending | Low | API docs |

---

## Part 2: Deploy Google Apps Script as Web App

### Step 1: Deploy the Script

1. In Google Apps Script editor, click **Deploy** (top right)
2. Click **New deployment** → Select **Web app**
3. Configure:
   - **Type:** Web app
   - **Execute as:** Your email address
   - **Who has access:** "Anyone"
   
4. Click **Deploy**
5. A dialog appears with your **Deployment ID**
6. Copy this URL - you'll need it in the next section

### Step 2: Enable Execution

Grant the necessary permissions when the authorization dialog appears.

---

## Part 3: Mobile Web App Setup

### Step 1: Configure the Web App

1. Open `web-app/app.js`
2. Find line 7: `const GAS_WEB_APP_URL = 'https://script.google.com/macros/d/{YOUR_DEPLOYMENT_ID}/userweb';`
3. Replace `{YOUR_DEPLOYMENT_ID}` with the Deployment ID from Step 1
4. **Important:** The URL should look like:
   ```
   https://script.google.com/macros/d/1B2D4E6F8H0J2K4L6M8N0P2Q4R6S8T0U2V4W6X8Y/userweb
   ```

### Step 2: Deploy the Web App Locally or Online

#### Option A: Local Development (Recommended for Testing)

1. Using VS Code or any web server:
   ```bash
   # If you have Python installed
   python3 -m http.server 8000
   ```
   Or use Live Server extension in VS Code

2. Access at: `http://localhost:8000/web-app/index.html`

#### Option B: Host on GitHub Pages

1. Push the `web-app` folder to GitHub
2. Enable GitHub Pages in repository settings
3. Access via: `https://yourusername.github.io/svm/web-app/`

#### Option C: Deploy to Netlify

1. Drag and drop the `web-app` folder to [Netlify](https://netlify.com)
2. Get your public URL

### Step 3: Test the Web App

1. Open the web app URL on your phone or desktop browser
2. You should see:
   - A dropdown to select team members (populated from your sheet)
   - Quick stats showing total/completed/pending tasks
   - Tasks separated into:
     - 🔄 **Recurring Tasks** (Daily/Weekly)
     - 📌 **One-Time Tasks**

3. Click "Mark as Done" on any task
4. Check your Google Sheet - the task status should change to "Done" with today's date

---

## Features

### 1. **Mobile-Friendly Interface**
- Responsive design works on phones, tablets, and desktops
- Touch-optimized buttons and navigation
- Fast loading times

### 2. **Task Organization**
- Automatic filtering by team member
- Shows only tasks assigned to the selected person for today
- Separation of recurring vs. one-time tasks
- Priority indicators (High/Medium/Low)

### 3. **Instant Updates**
- Mark tasks as done with one click
- Completion date automatically recorded
- Updates reflect immediately in the web app
- Google Sheet updates in real-time

### 4. **AI-Powered Suggestions**
- Contextual task recommendations in the task detail modal
- Suggestions based on:
  - Task type (Daily/Weekly/One-time)
  - Priority level
  - Task notes containing urgency keywords

### 5. **Scoring System**
- Track team performance with point system:
  - **Completed on time:** +Points
  - **Completed late:** -10 points
  - **Missed tasks:** -25 points
- View scores using: **Task Manager** → **Calculate Weekly Scores**

### 6. **Offline Support**
- Service worker caches the web app
- Limited functionality offline, but UI loads
- Syncs when connection restored

### 7. **Task Management**
- Add new tasks directly from the web app
- Edit notes and priorities
- Archive completed tasks (30+ days old)

---

## Using the System

### For Team Members

1. **View Tasks:**
   - Open the web app on your phone
   - Select your name from the dropdown
   - See all your tasks for today

2. **Mark Tasks Complete:**
   - Click on a task to see details
   - Read AI suggestions for better execution
   - Click "Mark as Done"
   - Completion is logged automatically

3. **Add Tasks:**
   - Scroll to "Add New Task"
   - Fill in task details
   - System remembers you're assigned to it

### For Managers

1. **Review Performance:**
   - Access the Google Sheet directly
   - Use **Task Manager** → **Calculate Weekly Scores**
   - Check Archive sheet for completed tasks

2. **Bulk Management:**
   - Add multiple tasks via Google Sheet
   - Use filtering to organize by team member
   - Generate reports from the data

---

## Advanced Usage

### Scheduling with Google Calendar Integration

You can optionally integrate with Google Calendar:

1. Add Google Calendar API to your Apps Script
2. Create events when tasks are assigned
3. Team members get calendar reminders

### Email Notifications

Add email notifications to Google Apps Script:

```javascript
function sendTaskReminder(assignedTo) {
  const emailAddress = getEmailForTeamMember(assignedTo);
  GmailApp.sendEmail(emailAddress, 
    'Task Reminder', 
    'You have pending tasks for today!'
  );
}
```

### Analytics Dashboard

Create a separate Apps Sheet for visualizing:
- Weekly performance charts
- Task completion rates
- Team member productivity trends

---

## Troubleshooting

### Issue: "Invalid action" error when loading tasks

**Solution:** Check that:
1. Deployment ID is correctly set in `app.js`
2. Google Apps Script is deployed as "Web app"
3. Access is set to "Anyone"

### Issue: Team members not appearing in dropdown

**Solution:**
1. Ensure data exists in "Assigned To" column (Column D)
2. Run **Initialize Sheet** again
3. Clear browser cache and reload

### Issue: Changes not saving to Google Sheet

**Solution:**
1. Check Google Apps Script logs: **View** → **Logs**
2. Verify the script is deployed with correct permissions
3. Check browser console for JavaScript errors (F12 → Console)

### Issue: Mobile layout looks broken

**Solution:**
1. Clear browser cache (Settings → Clear browsing data)
2. Force refresh: Ctrl+Shift+R or Cmd+Shift+R
3. Try in different browser

---

## Security Notes

- The Google Apps Script is set to "Anyone" access for ease of use
- For production, consider:
  - Adding OAuth for authentication
  - Limiting access to specific email domains
  - Encrypting sensitive data
  - Using Google's directory to verify team members

### GDPR Compliance

- Task data is stored in Google Sheets (Google's servers)
- No data is sent to external services except Google APIs
- Users can request data deletion through Google Takeout

---

## Customization Guide

### Change Colors

Edit `web-app/styles.css`:
```css
:root {
    --primary-color: #4285F4;      /* Change this */
    --success-color: #34A853;      /* Change this */
    --danger-color: #EA4335;       /* Change this */
}
```

### Add More Task Types

In `google-apps-script/Code.gs`, update the task type validation, and in `web-app/index.html`, add to the select:
```html
<option value="Urgent">Urgent</option>
```

### Customize AI Suggestions

Edit the `generateAISuggestion()` function in `web-app/app.js`:
```javascript
if (task.taskType === 'Custom') {
    suggestion = 'Your custom suggestion here';
}
```

---

## File Structure

```
/svm/
├── google-apps-script/
│   └── Code.gs                 # Google Apps Script backend
├── web-app/
│   ├── index.html              # Main web app HTML
│   ├── styles.css              # Mobile responsive styling
│   ├── app.js                  # JavaScript logic & API calls
│   └── service-worker.js       # Offline support
└── docs/
    └── SETUP.md                # This file
```

---

## Performance Tips

1. **Optimize Sheet Size:** Archive tasks regularly (30+ days old)
2. **Limit Columns:** Remove unused columns to speed up queries
3. **Cache Data:** Web app caches tasks for offline use
4. **Batch Updates:** Update multiple tasks together

---

## Future Enhancements

- [ ] Push notifications for task deadlines
- [ ] Team chat/comments on tasks
- [ ] Photo evidence of task completion
- [ ] Time tracking per task
- [ ] Integration with Slack
- [ ] Advanced reporting dashboard
- [ ] Mobile app (iOS/Android)
- [ ] API webhooks

---

## Support & Troubleshooting

For issues:
1. Check browser console: **F12** → **Console** tab
2. Check Apps Script logs: **View** → **Logs** in Apps Script editor
3. Verify internet connection
4. Clear browser cache and try again

---

## License

This system is built for SVM team use. Feel free to modify and customize as needed.

**Version:** 1.0  
**Last Updated:** April 2024
