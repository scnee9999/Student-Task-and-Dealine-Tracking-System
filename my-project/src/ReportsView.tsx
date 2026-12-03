import "./App.css";

interface Task {
    id: number;
    title: string;
    subject: string;
    description: string;
    deadline: string;
    priority: string;
    status: string;
}

interface ReportsViewProps {
    tasks: Task[];
}

function ReportsView({ tasks }: ReportsViewProps) {
    const today = new Date().toISOString().split("T")[0];
    
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const pending = total - completed;
    const overdue = tasks.filter(
        (t) => t.status !== "Completed" && t.deadline < today,
    ).length;
    const completionRate =
    total === 0 ? 0 : Math.round((completed / total) * 100);
    
    const subjectNames = Array.from(new Set(tasks.map((t) => t.subject)));
    
    const upcoming = tasks
    .filter((t) => t.status !== "Completed" && t.deadline >= today)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 5);
    
    return (
        <section className="content-section reports-page">
        <div className="section-header">
        <div>
        <h2>Reports</h2>
        <p>Overview of your task progress and deadlines.</p>
        </div>
        </div>
        
        <div className="summary-section">
        <div className="summary-card">
        <h3>Total Tasks</h3>
        <p className="summary-number">{total}</p>
        <span>All tasks</span>
        </div>
        <div className="summary-card">
        <h3>Completed</h3>
        <p className="summary-number">{completed}</p>
        <span>{completionRate}% completion rate</span>
        </div>
        <div className="summary-card">
        <h3>Pending</h3>
        <p className="summary-number">{pending}</p>
        <span>Still to finish</span>
        </div>
        <div className="summary-card">
        <h3>Overdue</h3>
        <p className="summary-number">{overdue}</p>
        <span>Past deadline</span>
        </div>
        </div>
        
        <h3>Progress per Subject</h3>
        <div className="report-list">
        {subjectNames.length === 0 && (
            <p className="empty-message">No tasks yet.</p>
        )}
        {subjectNames.map((name) => {
            const subjectTasks = tasks.filter((t) => t.subject === name);
            const done = subjectTasks.filter(
                (t) => t.status === "Completed",
            ).length;
            const percent = Math.round((done / subjectTasks.length) * 100);
            
            return (
                <div className="report-row" key={name}>
                <div className="report-row-top">
                <strong>{name}</strong>
                <span>
                {done}/{subjectTasks.length} done ({percent}%)
                </span>
                </div>
                <div className="progress-track">
                <div
                className="progress-fill"
                style={{ width: `${percent}%` }}
                />
                </div>
                </div>
            );
        })}
        </div>
        
        <h3>Upcoming Deadlines</h3>
        <div className="report-list">
        {upcoming.length === 0 && (
            <p className="empty-message">No upcoming deadlines.</p>
        )}
        {upcoming.map((task) => (
            <div className="report-row" key={task.id}>
            <div className="report-row-top">
            <strong>{task.title}</strong>
            <span>{task.deadline}</span>
            </div>
            <span>
            {task.subject} • {task.priority} priority
            </span>
            </div>
        ))}
        </div>
        </section>
    );
}

export default ReportsView;
