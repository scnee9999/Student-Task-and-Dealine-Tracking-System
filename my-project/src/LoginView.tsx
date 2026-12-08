
import { useState } from "react";
import type { FormEvent } from "react";
import {
  loginUser,
  registerUser
} from "./services/authService";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "./firebase";
import "./App.css";

interface LoginViewProps {
  onLogin?: (email: string, password: string, role: string) => void;
  onBack?: () => void;
}

function LoginView({ onLogin, onBack }: LoginViewProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // LOGIN AND REGISTRATION
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setMessage("Please complete all required fields.");
      return;
    }

    if (isRegistering && !name.trim()) {
      setMessage("Please enter your full name.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      if (isRegistering) {
        const user = await registerUser(
          name.trim(),
          email.trim(),
          password
        );

        setMessage("Account created successfully!");

        if (onLogin) {
          onLogin(user.email || email, password, "Student");
        }
      } else {
        const user = await loginUser(
          email.trim(),
          password
        );

        if (onLogin) {
          onLogin(user.email || email, password, "Student");
        }
      }
    } catch (error: unknown) {
      const firebaseError = error as { code?: string };

      switch (firebaseError.code) {
        case "auth/email-already-in-use":
          setMessage("This email is already registered.");
          break;

        case "auth/invalid-email":
          setMessage("Please enter a valid email address.");
          break;

        case "auth/invalid-credential":
        case "auth/user-not-found":
        case "auth/wrong-password":
          setMessage("Incorrect email or password.");
          break;

        case "auth/weak-password":
          setMessage("Please use a stronger password.");
          break;

        case "permission-denied":
          setMessage("Database permission denied. Check Firestore rules.");
          break;

        case "auth/network-request-failed":
          setMessage("Network error. Please check your internet connection.");
          break;

        default:
          setMessage(
            isRegistering
              ? "Registration failed. Please try again."
              : "Login failed. Please try again."
          );
      }
    } finally {
      setLoading(false);
    }
  };

  // FORGOT PASSWORD
  const handleForgotPassword = async () => {
    if (!email.trim()) {
      setMessage("Please enter your email address first.");
      return;
    }

    try {
      setLoading(true);
      await sendPasswordResetEmail(auth, email.trim());
      setMessage("Password reset link sent. Please check your email.");
    } catch {
      setMessage("Unable to send reset email. Please check your email address.");
    } finally {
      setLoading(false);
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
              to manage tasks, track progress, and stay
              on top of deadlines.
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
            <button
              type="button"
              className="login-back"
              onClick={onBack}
            >
              ← Back to Home
            </button>
          )}

          <h1>
            {isRegistering ? "Create Account" : "Welcome Back!"}
          </h1>

          <p className="login-subtitle">
            {isRegistering
              ? "Register your TaskMate student account"
              : "Log in to your TaskMate account"}
          </p>

          <form onSubmit={handleSubmit}>

            {/* FULL NAME - REGISTRATION ONLY */}
            {isRegistering && (
              <div className="login-input-wrapper">
                <span className="input-icon">👤</span>

                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            {/* EMAIL */}
            <div className="login-input-wrapper">
              <span className="input-icon">✉️</span>

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="login-input-wrapper">
              <span className="input-icon">🔒</span>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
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

            {/* LOGIN OPTIONS */}
            {!isRegistering && (
              <div className="login-options">

                <label>
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  Remember Me
                </label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={handleForgotPassword}
                  disabled={loading}
                >
                  Forgot Password?
                </button>

              </div>
            )}

            {/* MESSAGE */}
            {message && (
              <p className="login-message" role="status">
                {message}
              </p>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isRegistering
                  ? "Create Account"
                  : "⇥ Login"}
            </button>

          </form>

          {/* SWITCH LOGIN / REGISTER */}
          <div className="login-footer">
            {isRegistering
              ? "Already have an account? "
              : "Don't have an account? "}

            <button
              type="button"
              className="auth-switch"
              onClick={() => {
                setIsRegistering(!isRegistering);
                setMessage("");
              }}
            >
              {isRegistering ? "Login" : "Register"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default LoginView;
