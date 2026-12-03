
import { useState } from "react";
import "./App.css";

interface Subject {
    id: number;
    name: string;
    code: string;
    instructor: string;
}

interface Task {
    subject: string;
}

interface SubjectsViewProps {
    tasks: Task[];
}

function SubjectsView({ tasks }: SubjectsViewProps) {
    const [subjects, setSubjects] = useState<Subject[]>([
        {
            id: 1,
            name: "Web Development",
            code: "IT 301",
            instructor: "Instructor 1",
        },
        {
            id: 2,
            name: "Programming",
            code: "IT 302",
            instructor: "Instructor 2",
        },
        {
            id: 3,
            name: "Database Management",
            code: "IT 303",
            instructor: "Instructor 3",
        },
        {
            id: 4,
            name: "Research",
            code: "IT 304",
            instructor: "Instructor 4",
        },
        {
            id: 5,
            name: "Networking",
            code: "IT 305",
            instructor: "Instructor 5",
        },
    ]);
    
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [error, setError] = useState("");
    
    const [formData, setFormData] = useState({
        name: "",
        code: "",
        instructor: "",
    });
    
    const resetForm = () => {
        setFormData({ name: "", code: "", instructor: "" });
        setEditingId(null);
        setShowForm(false);
        setError("");
    };
    
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        const duplicate = subjects.some(
            (subject) =>
                subject.id !== editingId &&
            (subject.name.toLowerCase() === formData.name.trim().toLowerCase() ||
            subject.code.toLowerCase() === formData.code.trim().toLowerCase())
        );
        
        if (duplicate) {
            setError("Subject name or subject code already exists.");
            return;
        }
        
        const cleanedData = {
            name: formData.name.trim(),
            code: formData.code.trim(),
            instructor: formData.instructor.trim(),
        };
        
        if (editingId !== null) {
            setSubjects((previous) =>
                previous.map((subject) =>
                    subject.id === editingId
            ? { ...subject, ...cleanedData }
            : subject
        )
    );
} else {
    const newSubject: Subject = {
        id: Date.now(),
        ...cleanedData,
    };
    
    setSubjects((previous) => [...previous, newSubject]);
}

resetForm();
};

const handleEdit = (subject: Subject) => {
    setFormData({
        name: subject.name,
        code: subject.code,
        instructor: subject.instructor,
    });
    
    setEditingId(subject.id);
    setShowForm(true);
    setError("");
};

const handleDelete = (id: number) => {
    const confirmed = window.confirm(
        "Are you sure you want to delete this subject?"
    );
    
    if (confirmed) {
        setSubjects((previous) =>
            previous.filter((subject) => subject.id !== id)
    );
}
};

return (
    <section className="content-section subjects-page">
    
    <div className="section-header">
    <div>
    <h2>My Subjects</h2>
    <p>Manage your enrolled subjects and instructors.</p>
    </div>
    
    <button
    className="primary-button"
    onClick={() => {
        resetForm();
        setShowForm(true);
    }}
    >
    + Add Subject
    </button>
    </div>
    
    <div className="summary-section">
    <div className="summary-card">
    <h3>Total Subjects</h3>
    <p className="summary-number">{subjects.length}</p>
    <span>Registered subjects</span>
    </div>
    
    <div className="summary-card">
    <h3>Total Related Tasks</h3>
    <p className="summary-number">{tasks.length}</p>
    <span>Tasks across all subjects</span>
    </div>
    </div>
    
    {showForm && (
        <div className="subject-form-container">
        <h3>
        {editingId !== null ? "Edit Subject" : "Add New Subject"}
        </h3>
        
        <form onSubmit={handleSubmit}>
        <label htmlFor="subjectName">Subject Name</label>
        <input
        id="subjectName"
        type="text"
        placeholder="Enter subject name"
        value={formData.name}
        onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
        }
        required
        />
        
        <label htmlFor="subjectCode">Subject Code</label>
        <input
        id="subjectCode"
        type="text"
        placeholder="Enter subject code"
        value={formData.code}
        onChange={(e) =>
            setFormData({ ...formData, code: e.target.value })
        }
        required
        />
        
        <label htmlFor="instructor">Instructor Name</label>
        <input
        id="instructor"
        type="text"
        placeholder="Enter instructor name"
        value={formData.instructor}
        onChange={(e) =>
            setFormData({ ...formData, instructor: e.target.value })
        }
        required
        />
        
        {error && <p className="error-message">{error}</p>}
        
        <div className="subject-form-actions">
        <button type="button" onClick={resetForm}>
        Cancel
        </button>
        
        <button type="submit" className="primary-button">
        {editingId !== null ? "Update Subject" : "Save Subject"}
        </button>
        </div>
        </form>
        </div>
    )}
    
    <div className="subject-grid">
    {subjects.map((subject) => {
        const taskCount = tasks.filter(
            (task) => task.subject === subject.name
        ).length;
        
        return (
            <div className="subject-card" key={subject.id}>
            <div className="subject-card-icon">📚</div>
            
            <h3>{subject.name}</h3>
            <p className="subject-code">{subject.code}</p>
            <p>Instructor: {subject.instructor}</p>
            
            <div className="subject-task-count">
            {taskCount} Related Task(s)
            </div>
            
            <div className="subject-actions">
            <button onClick={() => handleEdit(subject)}>
            Edit
            </button>
            
            <button
            className="delete-subject-button"
            onClick={() => handleDelete(subject.id)}
            >
            Delete
            </button>
            </div>
            </div>
        );
    })}
    </div>
    
    {subjects.length === 0 && (
        <p className="empty-message">
        No subjects available. Add your first subject.
        </p>
    )}
    
    </section>
);
}

export default SubjectsView;
