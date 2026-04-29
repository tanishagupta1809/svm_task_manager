# 🚀 SVM Mini Task Management System

A mobile-friendly task management system built with Google Sheets backend and a responsive web frontend. Team members can view their assigned tasks and mark them complete with instant Google Sheet updates.

## ✨ Key Features

### Part 1: Google Sheet Backend
- ✅ Task database with 7+ fields
- 📊 Weekly scoring system (tracks missed/late tasks)
- 🎯 Task types: Daily, Weekly, One-time
- 👥 Team member assignment tracking
- 📦 Archive functionality for old tasks
- 🧮 Automatic calculations

### Part 2: Mobile Web App
- 📱 **Fully responsive mobile design** - works on phone, tablet, desktop
- 👤 Team member selector with dropdown
- 📋 Auto-filtered tasks for today
- 🔄 Recurring tasks section
- 📌 One-time tasks section
- ⚡ Instant task updates
- 🤖 **AI-powered smart suggestions**
- ✅ One-click task completion
- 📊 Quick statistics (total/completed/pending)
- 💾 Offline support with service worker
- 🎨 Beautiful, intuitive UI

## 🎯 System Benefits

| Benefit | Details |
|---------|---------|
| **Efficiency** | All tasks in one place, no email chains |
| **Transparency** | Managers see team performance metrics |
| **Accountability** | Auto-tracked completion with timestamps |
| **Mobile-First** | Works seamlessly on smartphones |
| **AI-Smart** | Contextual suggestions for task execution |
| **Real-Time** | Instant sync between web app & Google Sheet |
| **Zero Setup** | Uses Google Sheets - no extra software |

## 📚 Quick Start

### For Setup Instructions
See [Complete Setup Guide](docs/SETUP.md) for:
1. Google Sheet initialization
2. Google Apps Script deployment
3. Web app configuration
4. Testing & troubleshooting

### Quick Overview

1. **Create a Google Sheet** titled "SVM Task Management"
2. **Set up Google Apps Script** with provided code
3. **Deploy as Web App** and get deployment URL
4. **Update Web App URL** in app.js configuration
5. **Open web app** on phone and start using!

## 🏗️ Architecture

```
┌─────────────────────────────┐
│  MOBILE WEB APP             │
│  (Responsive HTML/CSS/JS)   │
└────────────┬────────────────┘
             │ REST API
┌────────────▼────────────────┐
│ GOOGLE APPS SCRIPT API      │
│ (Backend Processing)        │
└────────────┬────────────────┘
             │ Read/Write
┌────────────▼────────────────┐
│  GOOGLE SHEETS DATABASE     │
│  (Task Storage)             │
└─────────────────────────────┘
```

## 📁 Project Structure

```
svm/
├── google-apps-script/
│   └── Code.gs                      # Backend API code
│
├── web-app/
│   ├── index.html                   # Main web app
│   ├── styles.css                   # Mobile-responsive styling
│   ├── app.js                       # Frontend logic & API calls
│   └── service-worker.js            # Offline support
│
└── docs/
    └── SETUP.md                     # Detailed setup guide
```

## 🎯 Task Fields

Each task includes:
- **Task Name** - What needs to be done
- **Task Type** - Daily, Weekly, or One-time
- **Assigned To** - Team member responsible
- **Planned Date** - When it should be completed
- **Actual Completion Date** - When it was actually completed
- **Status** - Pending or Done
- **Priority** - High, Medium, or Low
- **Notes** - Additional context
- **Weekly Score** - Auto-calculated performance metric

## 🤖 AI Features

The system includes intelligent features:

1. **Smart Task Suggestions**
   - Contextual tips based on task type
   - Priority-aware recommendations
   - Time management hints

2. **Performance Analytics**
   - Weekly scoring system
   - Missed task tracking (-25 points)
   - Late task penalties (-10 points)
   - Performance insights

3. **Intelligent Filtering**
   - Shows only today's tasks
   - Auto-separates recurring vs one-time
   - Priority-based organization

## 📱 Mobile Features

- ✅ Touch-optimized buttons and controls
- ✅ Responsive design (320px - 2560px)
- ✅ Fast loading (cached assets)
- ✅ Offline capability
- ✅ High contrast for sunlight readability
- ✅ Minimal data usage
- ✅ Works without Google account

## 🔒 Security & Privacy

- ✅ No external data storage
- ✅ All data stays in Google Workspace
- ✅ End-to-end with Google's security
- ✅ No tracking or analytics
- ✅ GDPR compliant
- ✅ Offline data cached locally only

## 💡 Use Cases

### Daily Standup
- Team members check their tasks in morning
- Mark completion throughout the day
- Manager sees real-time progress

### Sprint Management
- Create sprint tasks
- Assign to team members
- Track completion rate

### Onboarding Tasks
- Create one-time tasks for new hires
- Assign checklist items
- Track progress toward completion

### Recurring Operations
- Set up daily/weekly routines
- Ensure consistency
- Monitor adherence

## 🚀 Getting Started

1. **Read** [Complete Setup Guide](docs/SETUP.md)
2. **Follow** step-by-step instructions
3. **Deploy** Google Apps Script
4. **Configure** web app URL
5. **Share** link with team
6. **Start** managing tasks!

## ⚙️ System Requirements

- Google account (personal or workspace)
- Modern web browser (Chrome, Safari, Firefox, Edge)
- Internet connection (for sync; offline viewing available)
- Mobile phone or computer (responsive design)

## 🎨 Customization

All styling can be customized:
- Colors in `styles.css`
- Task types in Google Apps Script
- AI suggestions in `app.js`
- Additional fields in the spreadsheet

See [Setup Guide](docs/SETUP.md#customization-guide) for details.

## 📊 Performance Metrics

Track team performance with:
- **Completion Rate** - % of tasks completed on time
- **Weekly Score** - Point system based on performance
- **Task Types** - Distribution of recurring vs one-time work
- **Priority Distribution** - Focus on high-priority items

## 🐛 Troubleshooting

Common issues:
- **Tasks not loading?** → Check deployment ID in app.js
- **Can't see team members?** → Run "Initialize Sheet" again
- **Changes not saving?** → Verify script permissions
- **Mobile layout broken?** → Clear browser cache

See [Complete Setup Guide](docs/SETUP.md#troubleshooting) for solutions.

## 📈 Future Roadmap

- Push notifications
- Team collaboration features
- Advanced analytics dashboard
- Slack integration
- Time tracking
- Mobile app (iOS/Android)

## 📞 Support

For detailed help, refer to [Complete Setup Guide](docs/SETUP.md) which includes:
- Step-by-step setup instructions
- Troubleshooting guide
- Advanced customization options
- Security best practices

## 📄 License

Built for SVM. Feel free to customize and extend for your team's needs.

---

**Status:** ✅ Ready to Deploy  
**Version:** 1.0  
**Last Updated:** April 2024

**Start Here:** 👉 [Complete Setup Guide](docs/SETUP.md)
