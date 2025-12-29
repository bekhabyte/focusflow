# FocusFlow - Habit Tracker MVP

A minimal, discipline-focused habit tracker web app that helps users build consistent habits without pressure, guilt, or shame. Built with React, TypeScript, Vite, and Tailwind CSS.

## Features

### Core Functionality

- **Daily Habit Checklist**: Track your daily habits with a simple, clean interface
- **10 Default Habits**: Pre-loaded habits on first launch, fully customizable
- **Points System**: Earn 1 point per completed habit
- **Daily Progress View**: Visual progress bar and calm, supportive messaging
- **Weekly View**: Review your last 7 days of progress
- **Habit Management**: Add, edit, delete, pause, and reorder habits
- **End-of-Day Reflection**: Optional reflection input to capture daily wins
- **Dark/Light Mode**: Toggle between themes for comfortable viewing
- **localStorage Persistence**: All data saved locally in your browser

### Default Habits

The app comes pre-loaded with 10 habits:
1. Wake up early
2. Study / Coding
3. Read / Article
4. BSI (Brainstorming / Silent thinking / Meditation)
5. Walking
6. Self-care (basic hygiene tasks)
7. Social Media ≤ 2 hours
8. Deep Work (60–90 minutes)
9. 5× Prayer
10. Stretching (5–10 minutes)

All habits are fully editable, deletable, and reorderable.

## Design Philosophy

FocusFlow is built on these principles:
- ✅ **No streak pressure** - Focus on today, not yesterday
- ✅ **No shame or guilt** - Calm, supportive messaging only
- ✅ **Progress over perfection** - Partial progress is still progress
- ✅ **Simple and minimal** - No complex categories or hierarchies
- ✅ **Calm aesthetics** - Soft colors, smooth transitions, spacious layout

## Tech Stack

- **React 18+** - Modern UI framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **localStorage** - Client-side data persistence

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The app will be available at `http://localhost:5173` by default.

## Project Structure

```
src/
├── components/          # React components
│   ├── DailyView.tsx   # Home screen with daily checklist
│   ├── WeeklyView.tsx  # 7-day progress view
│   ├── HabitManagement.tsx  # Habit CRUD operations
│   ├── ReflectionInput.tsx  # End-of-day reflection
│   ├── Header.tsx      # App header with dark mode toggle
│   ├── Navigation.tsx  # Tab navigation
│   ├── ProgressBar.tsx # Visual progress indicator
│   └── HabitCheckbox.tsx    # Individual habit checkbox
├── utils/
│   └── storage.ts      # localStorage utilities and data management
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## Usage Guide

### Daily View (Home)

- View today's date and progress
- Check off completed habits
- Adjust your daily target
- See encouraging messages based on progress
- Add optional end-of-day reflection

### Weekly View

- Review last 7 days of progress
- Visual bars show points earned each day
- No comparisons or pressure - just awareness

### Management View

- **Add Habit**: Enter name and click "Add"
- **Edit Habit**: Click "Edit", modify name, click "Save"
- **Delete Habit**: Click "Delete", then "Confirm" to delete
- **Pause Habit**: Hide from daily checklist without deleting
- **Reorder**: Use ↑↓ arrows to change habit order
- View total habits and active/paused counts

## Data Storage

All data is stored in browser localStorage:

```typescript
{
  habits: [
    {
      id: string,
      name: string,
      completed: boolean,
      paused: boolean,
      order: number,
      createdAt: string
    }
  ],
  dailyProgress: {
    "2024-01-01": {
      points: number,
      reflection: string,
      habitsCompleted: string[]
    }
  },
  settings: {
    dailyTarget: number,
    notificationsEnabled: boolean,
    darkMode: boolean
  },
  initialized: boolean
}
```

### Future Cloud Sync Infrastructure

The app is designed with cloud sync in mind. Consider these services:
- **Firebase**: Real-time database and authentication
- **Supabase**: Open-source Firebase alternative
- **PocketBase**: Self-hosted backend solution

## Messaging Philosophy

The app uses calm, shame-free messaging:

- ✅ **Target met**: "Good work. You did enough today."
- ✅ **Partial progress**: "Some progress logged. Tomorrow is another chance."
- ❌ **No negative messages**: No "you failed" or guilt-inducing language

## Browser Compatibility

- Modern browsers with ES6+ support
- localStorage must be enabled
- Tested on Chrome, Firefox, Safari, Edge

## License

MIT License - Feel free to use this project as you wish.

## Contributing

This is an MVP project. Contributions welcome for:
- Bug fixes
- UI/UX improvements
- Accessibility enhancements
- Performance optimizations

Please maintain the calm, shame-free philosophy in any contributions.

---

**Remember**: Progress over perfection. Just aim for today's target. 🌱
