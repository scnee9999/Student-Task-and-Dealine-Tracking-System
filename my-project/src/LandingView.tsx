import "./App.css";

interface LandingViewProps {
  onGetStarted: () => void;
}

const features = [
  {
    icon: "✅",
    title: "Task Management",
    text: "Add, update, and organize all your school tasks in one place.",
  },
  {
    icon: "⏰",
    title: "Deadline Tracking",
    text: "See which tasks are due soon so nothing slips past you.",
  },
  {
    icon: "📅",
    title: "Calendar View",
    text: "Check deadlines and holidays at a glance on a monthly calendar.",
  },
  {
    icon: "📚",
    title: "Subjects",
    text: "Group your tasks by subject and see what each class needs.",
  },
  {
    icon: "📊",
    title: "Progress Tracking",
    text: "Clear reports show how much of your work is already finished.",
  },
  {
    icon: "👥",
    title: "For Students and Teachers",
    text: "Built for school life, with login for both students and teachers.",
  },
];

const steps = [
  {
    title: "Log in",
    text: "Sign in with your account as a student or a teacher.",
  },
  {
    title: "Add your tasks",
    text: "Enter the title, subject, deadline, and priority of each task.",
  },
  {
    title: "Track your progress",
    text: "Update statuses and watch your finished work grow.",
  },
];

function LandingView({ onGetStarted }: LandingViewProps) {
  return (
    <div className="landing-page" id="top">

      {/* NAVIGATION BAR */}
      <header className="landing-nav">
        <a href="#top" className="landing-brand">
          <span>🎓</span> TaskMate
        </a>

        <nav className="landing-links" aria-label="Landing navigation">
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>

          <button
            type="button"
            className="landing-btn landing-btn-primary landing-btn-small"
            onClick={onGetStarted}
          >
            Login
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section className="landing-hero">
        <div className="landing-hero-text">
          <span className="landing-badge">
            🎓 Student Task Management System
          </span>

          <h1>
            Stay Organized.
            <br />
            <span>Achieve More.</span>
          </h1>

          <p>
            TaskMate helps students and teachers manage tasks, monitor
            deadlines, and track academic progress in one simple and
            efficient platform.
          </p>

          <div className="landing-hero-actions">
            <button
              type="button"
              className="landing-btn landing-btn-primary"
              onClick={onGetStarted}
            >
              Get Started
            </button>

            <a href="#features" className="landing-btn landing-btn-outline">
              See Features
            </a>
          </div>
        </div>

        {/* DASHBOARD PREVIEW (decorative) */}
        <div className="landing-preview" aria-hidden="true">
          <div className="preview-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="preview-stats">
            <div className="preview-stat">
              <small>Total</small>
              <strong>3</strong>
            </div>

            <div className="preview-stat">
              <small>Pending</small>
              <strong>1</strong>
            </div>

            <div className="preview-stat">
              <small>Completed</small>
              <strong>1</strong>
            </div>
          </div>

          <div className="preview-task">
            <div>
              <h4>Programming Assignment</h4>
              <p>Web Development</p>
            </div>
            <span className="landing-pill landing-pill-pending">Pending</span>
          </div>

          <div className="preview-task">
            <div>
              <h4>Research Documentation</h4>
              <p>Research</p>
            </div>
            <span className="landing-pill landing-pill-progress">
              In Progress
            </span>
          </div>

          <div className="preview-task">
            <div>
              <h4>Database Activity</h4>
              <p>Database Management</p>
            </div>
            <span className="landing-pill landing-pill-done">Completed</span>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="landing-section" id="features">
        <h2>Everything you need to stay on track</h2>

        <p className="landing-section-subtitle">
          Simple tools that help you finish your school work on time.
        </p>

        <div className="feature-grid">
          {features.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="landing-section landing-section-alt" id="how-it-works">
        <h2>How it works</h2>

        <p className="landing-section-subtitle">
          Get started in three easy steps.
        </p>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <div className="step-card" key={step.title}>
              <div className="step-number">{index + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="landing-cta">
        <h2>Ready to get organized?</h2>

        <p>Log in to TaskMate and take control of your deadlines today.</p>

        <button
          type="button"
          className="landing-btn landing-btn-light"
          onClick={onGetStarted}
        >
          Get Started
        </button>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <p>
          © 2026 Student Task and Deadline Tracking System. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}

export default LandingView;