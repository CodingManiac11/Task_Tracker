# 📋 Task Tracker - Task Management Application

A modern task management application with beautiful UI and comprehensive functionality.

##  Features

-  **Complete CRUD Operations**: Add, edit, delete, and manage tasks
-  **Task Status Management**: Toggle between complete and pending states
-  **Smart Filtering**: Filter tasks by status (All, Completed, Pending)
-  **Dark/Light Theme**: Toggle between dark and light mode with persistence
-  **Responsive Design**: Glassmorphism UI that works on all devices
-  **Data Persistence**: Server-side storage with automatic data saving
-  **Real-time Updates**: Instant UI feedback with backend synchronization
-  **Task Statistics**: Live counters for total, completed, and pending tasks
-  **Date Tracking**: Creation and modification timestamps for all tasks

##  Technologies Used

### Frontend
- **React.js** - Component-based UI framework
- **CSS3** - Glassmorphism design with custom styling
- **Axios** - HTTP client for API communication
- **Local Storage** - Theme preference persistence

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **CORS** - Cross-origin resource sharing
- **UUID** - Unique identifier generation
- **File System** - JSON-based data storage

##  Project Architecture

```
Penthara/
├── backend/                 # Express.js API Server
│   ├── server.js           # Main server with REST endpoints
│   ├── package.json        # Server dependencies
│   └── data/              # Auto-generated data storage
│       └── tasks.json     # Task data persistence
│
└── frontend/               # React Application
    ├── public/
    │   └── index.html     # HTML template
    ├── src/
    │   ├── components/    # Reusable UI components
    │   │   ├── TaskList.js   # Task listing component
    │   │   ├── TaskItem.js   # Individual task component
    │   │   └── TaskForm.js   # Task creation/editing form
    │   ├── services/      # API communication layer
    │   │   └── taskService.js # HTTP request handlers
    │   ├── utils/         # Helper utilities
    │   │   └── dateUtils.js  # Date formatting functions
    │   ├── assets/        # Styling and static files
    │   │   └── App.css      # Main application styles
    │   ├── App.js         # Root component with state management
    │   └── index.js       # React application entry point
    └── package.json       # Frontend dependencies
```

##  How to Run This Project


### 1. Clone from GitHub
```bash
git clone <repository-url>
cd Penthara
```

### 2. Backend Setup
```bash
cd backend
npm install
npm start
```
**Backend will run on:** `http://localhost:5000`

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```
**Frontend will run on:** `http://localhost:3000`

### 4. Access the Application
- **Frontend UI:** http://localhost:3000
- **Backend API:** http://localhost:5000/api/health

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (with optional status filter) |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/health` | Health check endpoint |

##  Usage

1. **Adding Tasks**: Use the form at the top to add new tasks with title and description
2. **Editing Tasks**: Click the edit button on any task to modify it
3. **Completing Tasks**: Click the checkbox to toggle completion status
4. **Filtering**: Use the filter buttons to view All, Completed, or Pending tasks
5. **Theme Toggle**: Click the theme button to switch between dark and light modes
6. **Deleting Tasks**: Click the delete button to remove tasks (with confirmation)

##  Design Features

- **Glassmorphism UI**: Modern glass-like aesthetic with backdrop blur
- **Responsive Layout**: Adapts to all screen sizes
- **Smooth Animations**: Hover effects and transitions
- **Dark/Light Theme**: Persistent theme switching
- **Accessibility**: ARIA labels and keyboard navigation support

- **Code Quality**: Follows best practices with JSDoc documentation
- **File Structure**: Modular component-based architecture
- **Error Handling**: Comprehensive client and server-side error management
- **Data Validation**: Input validation on both frontend and backend
- **State Management**: React hooks for efficient state handling

