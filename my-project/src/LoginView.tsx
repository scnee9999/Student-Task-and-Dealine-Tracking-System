import { useState } from "react";
import type { FormEvent } from "react";
import "./App.css";

interface LoginViewProps {
  onLogin?: (email: string, password: string, role: string) => void;
  onBack?: () => void;
}

// DEMO ACCOUNTS (palitan mo kung gusto mo ng ibang username/password)
const DEMO_ACCOUNTS = [
  {
    email: "student@taskmate.com",
    username: "student",
    password: "student123",
    role: "Student",
  },
  {
    email: "teacher@taskmate.com",
    username: "teacher",
    password: "teacher123",
    role: "Teacher",
  },
];

function LoginView({ onLogin, onBack }: LoginViewProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Student");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState("");

  // NORMAL LOGIN (username/email + password)
  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setMessage("Please enter your username and password.");
      return;
    }

    const typed = email.trim().toLowerCase();

    const account = DEMO_ACCOUNTS.find(
      (a) =>
        (a.email === typed || a.username === typed) &&
        a.password === password
    );

    if (!account) {
      setMessage("Incorrect username or password.");
      return;
    }

    setMessage("");
    setRole(account.role);

    if (onLogin) {
      onLogin(account.email, account.password, account.role);
    }
  };

  // QUICK LOGIN (Login as Student / Login as Teacher buttons)
  const quickLogin = (selectedRole: string) => {
    const account = DEMO_ACCOUNTS.find((a) => a.role === selectedRole);

    if (!account) return;

    setRole(selectedRole);
    setMessage("");

    if (onLogin) {
      onLogin(account.email, account.password, account.role);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">

        {/* LEFT BRANDING PANEL */}
        <div className="login-brand">

          <div className="brand-heading">
            <span className="brand-cap">🎓</span>

            <div>
              <h1>TaskMate</h1>
              <p>Student Task Management System</p>
            </div>
          </div>

          <hr />

          <div className="brand-description">
            <h2>
              Stay Organized.
              <br />
              Achieve More.
            </h2>

            <p>
              A simple and efficient platform for students
              and teachers to manage tasks, track progress,
              and stay on top of deadlines.
            </p>
          </div>

          <div className="login-illustration">
            <div className="illustration-books">📚</div>
            <div className="illustration-laptop">💻</div>
            <div className="illustration-calendar">📅</div>
            <div className="illustration-plant">🪴</div>
          </div>

        </div>

        {/* RIGHT LOGIN PANEL */}
        <div className="login-form-section">

          {onBack && (
            <button type="button" className="login-back" onClick={onBack}>
              ← Back to Home
            </button>
          )}

          <h1>Welcome Back!</h1>

          <p className="login-subtitle">
            Log in to your TaskMate account
          </p>

          <form onSubmit={handleLogin}>

            <div className="login-input-wrapper">
              <span className="input-icon">👤</span>

              <input
                type="text"
                placeholder="Username or Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="login-input-wrapper">
              <span className="input-icon">🔒</span>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>

            <div className="login-options">

              <label>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember Me
              </label>

              <a href="#forgot-password">
                Forgot Password?
              </a>

            </div>

            {message && (
              <p className="login-message">{message}</p>
            )}

            <button type="submit" className="login-button">
              <span>⇥</span> Login
            </button>

          </form>

          <div className="login-divider">
            <span></span>
            <p>or</p>
            <span></span>
          </div>

          <button
            className={`role-button ${role === "Student" ? "selected-role" : ""}`}
            onClick={() => quickLogin("Student")}
            type="button"
          >
            🎓 Login as Student
          </button>

          <button
            className={`role-button ${role === "Teacher" ? "selected-role" : ""}`}
            onClick={() => quickLogin("Teacher")}
            type="button"
          >
            👥 Login as Teacher
          </button>

          <p className="login-footer">
            Don't have an account? Contact your school admin.
          </p>

        </div>
      </div>
    </div>
  );
}

export default LoginView;