# Advanced Todo / Planner App

A modern, feature-rich task management application built entirely with React functional components and hooks. Manage your tasks with categories, priorities, filtering, sorting, drag-and-drop reordering, and dark mode support.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.3.6-38bdf8)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646cff)

## ✨ Features

### Core Features
- ✅ **Add, Edit, Delete Tasks** - Full CRUD operations for task management
- 🏷️ **Task Categorization** - Organize tasks into Work, Personal, or Important categories
- ⚡ **Task Priorities** - Set Low, Medium, or High priority for each task
- ✅ **Mark as Done** - Toggle task completion status
- 🔍 **Filter & Sort** - Filter by category or status, sort by date, priority, or title
- 💾 **LocalStorage Persistence** - All tasks are automatically saved to browser storage
- 📝 **Task Descriptions** - Add detailed descriptions to your tasks

### Advanced Features
- 🎨 **Dark Mode** - Toggle between light and dark themes with system preference detection
- 🔄 **Drag & Drop** - Reorder tasks by dragging and dropping (using react-beautiful-dnd)
- 📊 **Statistics Dashboard** - View total, pending, and completed task counts
- 🎯 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

## 🛠️ Tech Stack

- **React 18** - UI library with functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Beautiful DnD** - Drag and drop functionality
- **Lucide React** - Beautiful icon library
- **React Context API** - Global state management
- **LocalStorage** - Client-side data persistence

## 📦 Installation

1. **Clone or navigate to the project directory:**
```bash
cd react-todo-app
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Navigate to `http://localhost:5173`

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
react-todo-app/
├── src/
│   ├── components/          # React components
│   │   ├── TaskForm.tsx     # Form for adding/editing tasks
│   │   ├── TaskItem.tsx     # Individual task display
│   │   ├── TaskList.tsx     # List of tasks with drag & drop
│   │   ├── FilterBar.tsx    # Filter and sort controls
│   │   └── ThemeToggle.tsx  # Dark mode toggle
│   ├── context/
│   │   └── TaskContext.tsx  # React Context for global state
│   ├── types/
│   │   └── index.ts         # TypeScript type definitions
│   ├── utils/
│   │   └── storage.ts       # LocalStorage utilities
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles with Tailwind
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🎯 Key Components

### TaskForm
Form component for creating and editing tasks with fields for:
- Title (required)
- Description (optional)
- Category (Work, Personal, Important)
- Priority (Low, Medium, High)

### TaskItem
Individual task display with:
- Checkbox to toggle completion
- Category and priority badges
- Edit and delete buttons
- Drag handle for reordering

### TaskList
Task list component with:
- Drag and drop reordering
- Filtering by category and status
- Sorting by date, priority, or title
- Empty state messaging

### FilterBar
Filtering and sorting controls:
- Category filter (All, Work, Personal, Important)
- Status filter (All, Pending, Completed)
- Sort by (Date, Priority, Title)
- Sort order toggle (Ascending/Descending)

## 🎨 Customization

### Adding New Categories
Edit `src/types/index.ts` to add new categories:
```typescript
export type TaskCategory = 'work' | 'personal' | 'important' | 'shopping';
```

### Changing Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      },
    },
  },
}
```

### Adding Due Dates
Extend the `Task` interface in `src/types/index.ts`:
```typescript
export interface Task {
  // ... existing fields
  dueDate?: number; // Already included!
}
```

## 🔄 Data Persistence

Tasks are automatically saved to `localStorage` whenever they change. The data persists across browser sessions and page refreshes.

To clear all tasks:
1. Open browser DevTools (F12)
2. Go to Application/Storage tab
3. Find Local Storage
4. Delete the `react-todo-planner-tasks` key

## 🌐 Deployment

### Deploy to Vercel

1. **Install Vercel CLI:**
```bash
npm i -g vercel
```

2. **Deploy:**
```bash
vercel
```

3. **Or connect your GitHub repository:**
   - Push code to GitHub
   - Import project in Vercel
   - Deploy automatically on push

### Deploy to Netlify

1. **Build the project:**
```bash
npm run build
```

2. **Deploy the `dist` folder** to Netlify via:
   - Netlify CLI
   - Drag and drop interface
   - Git integration

## 🔮 Future Enhancements

- [ ] Firebase/Supabase backend sync
- [ ] User authentication
- [ ] Task sharing and collaboration
- [ ] Reminder notifications
- [ ] Task templates
- [ ] Search functionality
- [ ] Export tasks (JSON, CSV)
- [ ] Task dependencies
- [ ] Subtasks support

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 👨‍💻 Built With

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Beautiful DnD](https://github.com/atlassian/react-beautiful-dnd)
- [Lucide Icons](https://lucide.dev/)

---

Made with ❤️ using React and TypeScript

