
import { useState } from "react";
import type { CSSProperties, FormEvent, MouseEvent } from "react";
import "./App.css";

import CalendarView from "./CalendarView";
import SubjectsView from "./SubjectsView";
import ReportsView from "./ReportsView";
import LoginView from "./LoginView";
import LandingView from "./LandingView";

// TASK INTERFACE
interface Task {
  id: number;
  title: string;
  subject: string;
  description: string;
  deadline: string;
  priority: string;
  status: string;
}

// PAGE TYPES
type Page =
  | "dashboard"
  | "tasks"
  | "calendar"
  | "subjects"
  | "progress";

// PAGE INFORMATION
const pageInfo: Record<Page, { title: string; message: string }> = {
  dashboard: {
    title: "Dashboard",
    message: "Welcome! Manage your academic activities here.",
  },
  tasks: {
    title: "My Tasks",
    message: "View and manage all your academic tasks.",
  },
  calendar: {
    title: "Calendar",
    message: "See your deadlines and holidays on the calendar.",
  },
  subjects: {
    title: "Subjects",
    message: "Manage your subjects and their tasks.",
  },
  progress: {
    title: "Progress Tracking",
    message: "Track how much of your work is finished.",
  },
};

function App() {
  // LOGIN STATES
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState("Student");
  const [userId, setUserId] = useState("");

  // LANDING PAGE -> LOGIN PAGE
  const [showLogin, setShowLogin] = useState(false);

  // TASK DATA
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Programming Assignment",
      subject: "Web Development",
      description: "Complete the programming activity.",
      deadline: "2026-11-20",
      priority: "High",
      status: "Pending",
    },
    {
      id: 2,
      title: "Research Documentation",
      subject: "Research",
      description: "Prepare the research documentation.",
      deadline: "2026-11-22",
      priority: "Medium",
      status: "In Progress",
    },
    {
      id: 3,
      title: "Database Activity",
      subject: "Database Management",
      description: "Finish the database activity.",
      deadline: "2026-11-25",
      priority: "Low",
      status: "Completed",
    },
  ]);

  // PAGE NAVIGATION
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");

  const goToPage = (e: MouseEvent<HTMLAnchorElement>, page: Page) => {
    e.preventDefault();
    setCurrentPage(page);
  };

  // ADD TASK FORM STATES
  const [showForm, setShowForm] = useState(false);

  const [newTask, setNewTask] = useState({
    title: "",
    subject: "",
    description: "",
    deadline: "",
    priority: "Medium",
  });

  // ADD NEW TASK
  const handleAddTask = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const task: Task = {
      id: Date.now(),
      title: newTask.title,
      subject: newTask.subject,
      description: newTask.description,
      deadline: newTask.deadline,
      priority: newTask.priority,
      status: "Pending",
    };

    setTasks((previousTasks) => [task, ...previousTasks]);

    setNewTask({
      title: "",
      subject: "",
      description: "",
      deadline: "",
      priority: "Medium",
    });

    setShowForm(false);
  };

  // TASK COUNTS
  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  // DATE INFORMATION
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingTasks = tasks.filter((task) => {
    const deadline = new Date(task.deadline + "T00:00:00");

    return task.status !== "Completed" && deadline >= today;
  }).length;

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const now = new Date();

  const monthShort = now.toLocaleDateString("en-US", {
    month: "short",
  });

  const dayNumber = now.getDate();

  const weekdayName = now.toLocaleDateString("en-US", {
    weekday: "long",
  });

  const yearNumber = now.getFullYear();

  // LANDING AND LOGIN SCREENS
  if (!isLoggedIn) {
    if (!showLogin) {
      return <LandingView onGetStarted={() => setShowLogin(true)} />;
    }

    return (
      <LoginView
        onBack={() => setShowLogin(false)}
        onLogin={(uid, role) => {
          setUserId(uid);
          setUserRole(role);
          setIsLoggedIn(true);
        }}
      />
    );
  }

  // MAIN DASHBOARD
  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo">
          <h2>TaskMate</h2>
          <p>Student Task Management System</p>
        </div>

        {/* NAVIGATION */}
        <nav className="navigation" aria-label="Main navigation">
          <a
            href="#"
            className={`nav-link ${
              currentPage === "dashboard" ? "active" : ""
            }`}
            onClick={(e) => goToPage(e, "dashboard")}
          >
            Dashboard
          </a>

          <a
            href="#"
            className={`nav-link ${
              currentPage === "tasks" ? "active" : ""
            }`}
            onClick={(e) => goToPage(e, "tasks")}
          >
            My Tasks
          </a>

          <a
            href="#"
            className={`nav-link ${
              currentPage === "calendar" ? "active" : ""
            }`}
            onClick={(e) => goToPage(e, "calendar")}
          >
            Calendar
          </a>

          <a
            href="#"
            className={`nav-link ${
              currentPage === "subjects" ? "active" : ""
            }`}
            onClick={(e) => goToPage(e, "subjects")}
          >
            Subjects
          </a>

          <a
            href="#"
            className={`nav-link ${
              currentPage === "progress" ? "active" : ""
            }`}
            onClick={(e) => goToPage(e, "progress")}
          >
            Progress Tracking
          </a>
        </nav>

        {/* SIDEBAR FOOTER */}
        <div className="sidebar-footer">
          <p>Signed in as {userRole}</p>

          <button
            type="button"
            onClick={() => {
              setIsLoggedIn(false);
              setUserId("");
              setUserRole("Student");
              setShowLogin(false);
              setCurrentPage("dashboard");
            }}
            style={{
              marginTop: "10px",
              padding: "8px 15px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* HEADER */}
        <header className="top-header">
          <div>
            <h1>{pageInfo[currentPage].title}</h1>
            <p>{pageInfo[currentPage].message}</p>
          </div>

          <div
            className="header-date"
            title={currentDate}
            aria-label={currentDate}
          >
            <div className="date-icon" aria-hidden="true">
              <span className="date-icon-month">{monthShort}</span>
              <span className="date-icon-day">{dayNumber}</span>
            </div>

            <div className="date-text">
              <strong>{weekdayName}</strong>
              <span>{yearNumber}</span>
            </div>
          </div>
        </header>

        {/* DASHBOARD PAGE */}
        {currentPage === "dashboard" && (
          <>
            {/* WELCOME BANNER */}
            <section className="welcome-section">
              <div>
                <h2>Welcome to TaskMate!</h2>

                <p>
                  Organize your school tasks, monitor deadlines, prioritize
                  activities, and track your academic progress in one
                  convenient platform.
                </p>
              </div>

              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                + Add New Task
              </button>
            </section>

            {/* SUMMARY CARDS */}
            <section className="summary-section">
              <div className="summary-card">
                <h3>Total Tasks</h3>
                <p className="summary-number">{tasks.length}</p>
                <span>All academic tasks</span>
              </div>

              <div className="summary-card">
                <h3>Pending Tasks</h3>
                <p className="summary-number">{pendingTasks}</p>
                <span>Tasks not yet completed</span>
              </div>

              <div className="summary-card">
                <h3>Completed Tasks</h3>
                <p className="summary-number">{completedTasks}</p>
                <span>Successfully finished</span>
              </div>

              <div className="summary-card">
                <h3>Upcoming Deadlines</h3>
                <p className="summary-number">{upcomingTasks}</p>
                <span>Unfinished tasks due today or later</span>
              </div>
            </section>

            {/* RECENT TASKS */}
            <section className="content-section">
              <div className="section-header">
                <div>
                  <h2>Recent Tasks</h2>
                  <p>Keep track of your academic activities.</p>
                </div>

                <a
                  href="#"
                  className="view-all"
                  onClick={(e) => goToPage(e, "tasks")}
                >
                  View All
                </a>
              </div>

              <div className="recent-tasks">
                {tasks.slice(0, 3).map((task) => (
                  <div className="task-item" key={task.id}>
                    <div>
                      <h3>{task.title}</h3>
                      <p>{task.subject}</p>
                      <p>Deadline: {task.deadline}</p>
                    </div>

                    <span>{task.status}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* UPCOMING DEADLINES */}
            <section className="content-section">
              <div className="section-header">
                <div>
                  <h2>Upcoming Deadlines</h2>
                  <p>Check the tasks you need to finish soon.</p>
                </div>

                <a
                  href="#"
                  className="view-all"
                  onClick={(e) => goToPage(e, "calendar")}
                >
                  View Calendar
                </a>
              </div>

              <div className="deadline-list">
                {tasks
                  .filter((task) => {
                    const deadline = new Date(
                      task.deadline + "T00:00:00"
                    );

                    return (
                      task.status !== "Completed" && deadline >= today
                    );
                  })
                  .map((task) => (
                    <div className="deadline-item" key={task.id}>
                      <div>
                        <h3>{task.title}</h3>
                        <p>{task.subject}</p>
                      </div>

                      <p>{task.deadline}</p>
                    </div>
                  ))}

                {upcomingTasks === 0 && (
                  <p className="empty-message">
                    No upcoming deadlines.
                  </p>
                )}
              </div>
            </section>
          </>
        )}

        {/* MY TASKS PAGE */}
        {currentPage === "tasks" && (
          <section className="content-section">
            <div className="section-header">
              <div>
                <h2>All Tasks</h2>
                <p>Update the status of your tasks or remove them.</p>
              </div>

              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                + Add New Task
              </button>
            </div>

            <div className="recent-tasks">
              {tasks.map((task) => (
                <div className="task-item" key={task.id}>
                  <div>
                    <h3>{task.title}</h3>
                    <p>{task.subject}</p>
                    <p>{task.description}</p>

                    <p>
                      Deadline: {task.deadline} • Priority: {task.priority}
                    </p>
                  </div>

                  <div className="task-controls">
                    <select
                      className="status-select"
                      value={task.status}
                      onChange={(e) =>
                        setTasks((previous) =>
                          previous.map((t) =>
                            t.id === task.id
                              ? { ...t, status: e.target.value }
                              : t
                          )
                        )
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>

                    <button
                      className="delete-task-button"
                      onClick={() => {
                        if (window.confirm("Delete this task?")) {
                          setTasks((previous) =>
                            previous.filter((t) => t.id !== task.id)
                          );
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {tasks.length === 0 && (
                <p className="empty-message">
                  No tasks yet. Add your first task.
                </p>
              )}
            </div>
          </section>
        )}

        {/* CALENDAR PAGE */}
        {currentPage === "calendar" && <CalendarView tasks={tasks} />}

        {/* SUBJECTS PAGE */}
        {currentPage === "subjects" && (
          <SubjectsView tasks={tasks} userId={userId} />
        )}

        {/* PROGRESS PAGE */}
        {currentPage === "progress" && <ReportsView tasks={tasks} />}

        {/* FOOTER */}
        <footer className="main-footer">
          <p>
            © 2026 Student Task and Deadline Tracking System. All rights
            reserved.
          </p>
        </footer>
      </main>

      {/* ADD NEW TASK MODAL */}
      {showForm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.55)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
            padding: "20px",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "12px",
              width: "100%",
              maxWidth: "500px",
              maxHeight: "90vh",
              overflowY: "auto",
              color: "#333",
            }}
          >
            <h2 style={{ color: "#1e467b", marginBottom: "10px" }}>
              Add New Task
            </h2>

            <p style={{ marginBottom: "20px", color: "#777" }}>
              Enter your academic task information.
            </p>

            <form onSubmit={handleAddTask}>
              <label>Task Title</label>

              <input
                type="text"
                placeholder="Enter task title"
                value={newTask.title}
                onChange={(e) =>
                  setNewTask({
                    ...newTask,
                    title: e.target.value,
                  })
                }
                required
                style={inputStyle}
              />

              <label>Subject</label>

              <select
                value={newTask.subject}
                onChange={(e) =>
                  setNewTask({
                    ...newTask,
                    subject: e.target.value,
                  })
                }
                required
                style={inputStyle}
              >
                <option value="">Select Subject</option>
                <option value="Web Development">Web Development</option>
                <option value="Programming">Programming</option>
                <option value="Database Management">
                  Database Management
                </option>
                <option value="Research">Research</option>
                <option value="Networking">Networking</option>
                <option value="Other">Other</option>
              </select>

              <label>Description</label>

              <textarea
                placeholder="Enter task description"
                value={newTask.description}
                onChange={(e) =>
                  setNewTask({
                    ...newTask,
                    description: e.target.value,
                  })
                }
                style={{
                  ...inputStyle,
                  minHeight: "90px",
                }}
              />

              <label>Deadline</label>

              <input
                type="date"
                value={newTask.deadline}
                onChange={(e) =>
                  setNewTask({
                    ...newTask,
                    deadline: e.target.value,
                  })
                }
                min={new Date().toISOString().split("T")[0]}
                required
                style={inputStyle}
              />

              <label>Priority</label>

              <select
                value={newTask.priority}
                onChange={(e) =>
                  setNewTask({
                    ...newTask,
                    priority: e.target.value,
                  })
                }
                style={inputStyle}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              {/* FORM BUTTONS */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                  marginTop: "20px",
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  style={cancelButtonStyle}
                >
                  Cancel
                </button>

                <button type="submit" style={saveButtonStyle}>
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// FORM STYLES
const inputStyle: CSSProperties = {
  display: "block",
  width: "100%",
  padding: "11px",
  marginTop: "7px",
  marginBottom: "16px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  fontSize: "14px",
  boxSizing: "border-box",
};

const cancelButtonStyle: CSSProperties = {
  padding: "11px 20px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  backgroundColor: "#eee",
  cursor: "pointer",
};

const saveButtonStyle: CSSProperties = {
  padding: "11px 20px",
  border: "none",
  borderRadius: "6px",
  backgroundColor: "#2864b4",
  color: "white",
  cursor: "pointer",
};

export default App;
