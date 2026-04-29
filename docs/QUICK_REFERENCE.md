# Quick Reference Guide

## 📋 Checklists

### Setup Checklist
- [ ] Create Google Sheet "SVM Task Management"
- [ ] Copy Code.gs to Apps Script editor
- [ ] Run "Initialize Sheet"
- [ ] Deploy Apps Script as Web App
- [ ] Copy Deployment ID
- [ ] Update GAS_WEB_APP_URL in app.js
- [ ] Deploy web app (local/GitHub/Netlify)
- [ ] Test with sample team member
- [ ] Share URL with team

### Team Member Checklist
- [ ] Receive link to task manager app
- [ ] Test on your phone
- [ ] Select your name
- [ ] View your tasks for today
- [ ] Click "Mark as Done" on a task
- [ ] Check Google Sheet to verify update

### Manager Checklist
- [ ] Access Google Sheet
- [ ] Review all tasks and status
- [ ] Run "Calculate Weekly Scores"
- [ ] Check Archive for old completed tasks
- [ ] Monitor team performance metrics

---

## 🔑 Key URLs & IDs

```
Google Sheet: https://docs.google.com/spreadsheets/d/{SHEET_ID}
Apps Script: https://script.google.com/home/my
Deployment ID: {COPY_FROM_DEPLOYMENT_STEP}
Web App URL: https://script.google.com/macros/d/{DEPLOYMENT_ID}/userweb
```

---

## 🎮 Web App Usage

### To View Tasks
1. Open web app link on phone
2. Select your name from dropdown
3. See your tasks for today

### To Mark Task Done
1. Click on any task
2. Read AI suggestion (optional)
3. Click "Mark as Done ✓"
4. Task updates instantly

### To Add New Task
1. Scroll down to "Add New Task"
2. Fill in task details
3. Select task type
4. Click "Add Task"

---

## 🧮 Scoring System

| Action | Points |
|--------|--------|
| Task completed on time | +10 |
| Task completed late | -10 |
| Task missed (deadline passed) | -25 |
| Weekly perfect score | 100+ |

### How to View Scores
1. Go to Google Sheet
2. Click "Task Manager" menu
3. Select "Calculate Weekly Scores"
4. Check browser console for results

---

## 📞 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| "Invalid action" error | Update Deployment ID in app.js |
| No tasks showing | Select a team member from dropdown |
| Can't find team member | Add data to "Assigned To" column |
| Changes don't save | Check Apps Script logs for errors |
| Mobile layout broken | Clear browser cache (Ctrl+Shift+R) |
| Offline not working | Service worker needs HTTPS |

---

## 📱 Browser Support

| Browser | Desktop | Mobile |
|---------|---------|--------|
| Chrome | ✅ | ✅ |
| Safari | ✅ | ✅ |
| Firefox | ✅ | ✅ |
| Edge | ✅ | ✅ |

---

## 🔧 Configuration

### Update Deployment ID
File: `web-app/app.js` (Line 7)
```javascript
const GAS_WEB_APP_URL = 'https://script.google.com/macros/d/{YOUR_ID}/userweb';
```

### Change Colors
File: `web-app/styles.css` (Lines 20-28)
```css
--primary-color: #4285F4;
--success-color: #34A853;
--danger-color: #EA4335;
```

### Add Team Members
1. Add name to "Assigned To" column (Column D) in Google Sheet
2. Name will appear in dropdown after page refresh

---

## 📊 Column Reference

| Column | Field | Type | Format |
|--------|-------|------|--------|
| A | Task ID | Auto | TEXT |
| B | Task Name | Manual | TEXT |
| C | Task Type | Manual | Daily/Weekly/One-time |
| D | Assigned To | Manual | TEXT |
| E | Planned Date | Manual | DATE (MM/DD/YYYY) |
| F | Actual Completion Date | Auto | DATE |
| G | Status | Auto | Pending/Done |
| H | Priority | Manual | High/Medium/Low |
| I | Notes | Manual | TEXT |
| J | Created Date | Auto | DATE+TIME |
| K | Last Modified | Auto | DATE+TIME |

---

## 🚀 One-Minute Setup

```bash
# 1. Create Google Sheet
# → Go to sheets.google.com, create new

# 2. Deploy Apps Script
# → Tools > Script Editor
# → Paste Code.gs content
# → Deploy > Web app

# 3. Update Web App
# → Edit app.js line 7
# → Replace {YOUR_DEPLOYMENT_ID}

# 4. Test
# → Open web app on phone
# → Select team member
# → Try "Mark as Done"
```

---

## 💾 Backup & Archive

### Daily Backup
1. Download Google Sheet as Excel: File > Download > Excel
2. Save to cloud storage
3. Schedule weekly downloads

### Archive Old Tasks
1. Click "Task Manager" > "Archive Completed Tasks"
2. Tasks 30+ days old moved to Archive sheet
3. Keeps main sheet fast and clean

---

## 🔐 Access Control

| Role | Access |
|------|--------|
| Team Member | View own tasks, mark complete, add tasks |
| Manager | View all tasks, manage team, view scores |
| Admin | Full access, can edit all fields |

---

## 📱 Mobile Tips

- **Bookmarks:** Save web app to phone home screen
  - Chrome: Share > Add to home screen
  - Safari: Share > Add to home screen

- **Offline:** Caches key pages when online
  - Can't sync offline, but UI loads

- **Battery:** Minimal power usage, optimized for mobile

- **Notifications:** Check app daily for tasks

---

## 🎯 Best Practices

1. **Daily Check:** Team members check app each morning
2. **Real-time Updates:** Manager monitors completion throughout day
3. **Weekly Review:** Run scoring calculation every Friday
4. **Monthly Archive:** Archive completed tasks monthly
5. **Weekly Sync:** Team meeting to discuss pending tasks

---

## 📈 Metrics to Track

- Daily task completion rate
- Average tasks per team member
- Missed vs late vs on-time ratio
- Weekly performance scores
- Task type distribution
- Priority distribution

---

## 🛟 Emergency Contacts

If system is down:
1. Check internet connection
2. Try different browser
3. Clear cache and reload
4. Check Google status page
5. Contact IT support

---

## 📚 More Information

- **Full Setup:** See [Complete Setup Guide](SETUP.md)
- **API Details:** See [API Documentation](API.md)
- **Customization:** See [Customization Guide](SETUP.md#customization-guide)

---

**Last Updated:** April 2024  
**Version:** 1.0
