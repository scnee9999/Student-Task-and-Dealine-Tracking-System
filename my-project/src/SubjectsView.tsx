
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import "./App.css";

interface Subject {
  id: string;
  name: string;
  code: string;
  instructor: string;
}

interface Task {
  subject: string;
}

interface SubjectsViewProps {
  tasks: Task[];
  userId: string;
}

function SubjectsView({ tasks, userId }: SubjectsViewProps) {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    instructor: "",
  });

  // LOAD SUBJECTS FROM FIRESTORE
  useEffect(() => {
    if (!userId) {
      setSubjects([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const subjectsQuery = query(
      collection(db, "subjects"),
      where("userId", "==", userId)
    );

    const unsubscribe = onSnapshot(
      subjectsQuery,
      (snapshot) => {
        const loadedSubjects: Subject[] = snapshot.docs.map((document) => ({
          id: document.id,
          name: document.data().name,
          code: document.data().code,
          instructor: document.data().instructor,
        }));

        setSubjects(loadedSubjects);
        setLoading(false);
      },
      (firebaseError) => {
        console.error("Error loading subjects:", firebaseError);
        setError("Unable to load subjects. Please check Firestore rules.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [userId]);

  // RESET FORM
  const resetForm = () => {
    setFormData({
      name: "",
      code: "",
      instructor: "",
    });

    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  // ADD OR UPDATE SUBJECT
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!userId) {
      setError("Please log in before managing subjects.");
      return;
    }

    const cleanedData = {
      name: formData.name.trim(),
      code: formData.code.trim(),
      instructor: formData.instructor.trim(),
    };

    if (!cleanedData.name || !cleanedData.code || !cleanedData.instructor) {
      setError("Please complete all fields.");
      return;
    }

    const duplicate = subjects.some(
      (subject) =>
        subject.id !== editingId &&
        (
          subject.name.toLowerCase() === cleanedData.name.toLowerCase() ||
          subject.code.toLowerCase() === cleanedData.code.toLowerCase()
        )
    );

    if (duplicate) {
      setError("Subject name or subject code already exists.");
      return;
    }

    try {
      setSaving(true);

      if (editingId !== null) {
        await updateDoc(doc(db, "subjects", editingId), {
          ...cleanedData,
          updatedAt: serverTimestamp(),
        });
      } else {
        await addDoc(collection(db, "subjects"), {
          ...cleanedData,
          userId,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      resetForm();
    } catch (firebaseError) {
      console.error("Error saving subject:", firebaseError);
      setError("Unable to save subject. Please check your Firestore rules.");
    } finally {
      setSaving(false);
    }
  };

  // EDIT SUBJECT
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

  // DELETE SUBJECT
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this subject?"
    );

    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, "subjects", id));
    } catch (firebaseError) {
      console.error("Error deleting subject:", firebaseError);
      setError("Unable to delete subject. Please check your Firestore rules.");
    }
  };

  return (
    <section className="content-section subjects-page">

      {/* SECTION HEADER */}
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

      {/* SUMMARY CARDS */}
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

      {/* SUBJECT FORM */}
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
              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId !== null
                    ? "Update Subject"
                    : "Save Subject"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ERROR MESSAGE */}
      {!showForm && error && (
        <p className="error-message">{error}</p>
      )}

      {/* LOADING */}
      {loading && (
        <p className="empty-message">Loading subjects...</p>
      )}

      {/* SUBJECT CARDS */}
      {!loading && (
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
      )}

      {/* EMPTY MESSAGE */}
      {!loading && subjects.length === 0 && (
        <p className="empty-message">
          No subjects available. Add your first subject.
        </p>
      )}

    </section>
  );
}

export default SubjectsView;
