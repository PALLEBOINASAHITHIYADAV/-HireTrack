
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/applications";
const INTERVIEW_API = "http://localhost:5000/api/interviews";

const initialForm = {
  company: "",
  role: "",
  location: "",
  jobType: "Full-time",
  status: "Applied",
  jobLink: "",
  notes: ""
};

const initialInterviewForm = {
  application: "",
  interviewDate: "",
  interviewTime: "",
  round: "",
  mode: "Online",
  meetingLink: "",
  interviewer: "",
  status: "Scheduled",
  notes: ""
};

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [applications, setApplications] = useState([]);
  const [interviews, setInterviews] = useState([]);

  const [loading, setLoading] = useState(true);
  const [interviewsLoading, setInterviewsLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [showInterviewForm, setShowInterviewForm] = useState(false);

  const [form, setForm] = useState(initialForm);
  const [interviewForm, setInterviewForm] = useState(initialInterviewForm);

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [savingInterview, setSavingInterview] = useState(false);

  const [deleting, setDeleting] = useState("");
  const [deletingInterview, setDeletingInterview] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const [editingId, setEditingId] = useState(null);
  const [editingInterviewId, setEditingInterviewId] = useState(null);

  // FETCH APPLICATIONS
  const fetchApplications = async () => {
    try {
      setError("");

      const response = await fetch(API);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load applications");
      }

      setApplications(result.data);
    } catch (err) {
      setError(err.message || "Unable to load applications.");
    } finally {
      setLoading(false);
    }
  };

  // FETCH INTERVIEWS
  const fetchInterviews = async () => {
    try {
      const response = await fetch(INTERVIEW_API);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load interviews");
      }

      setInterviews(result.data);
    } catch (err) {
      setError(err.message || "Unable to load interviews.");
    } finally {
      setInterviewsLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
    fetchInterviews();
  }, []);

  // APPLICATION FORM
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ADD OR UPDATE APPLICATION
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.company.trim() || !form.role.trim()) {
      setError("Company name and job role are required.");
      return;
    }

    setSaving(true);

    try {
      const isEditing = Boolean(editingId);

      const response = await fetch(
        isEditing ? `${API}/${editingId}` : API,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...form,
            company: form.company.trim(),
            role: form.role.trim()
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to save application");
      }

      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);

      await fetchApplications();
    } catch (err) {
      setError(err.message || "Unable to save application.");
    } finally {
      setSaving(false);
    }
  };

  // EDIT APPLICATION
  const handleEdit = (app) => {
    setForm({
      company: app.company || "",
      role: app.role || "",
      location: app.location || "",
      jobType: app.jobType || "Full-time",
      status: app.status || "Applied",
      jobLink: app.jobLink || "",
      notes: app.notes || ""
    });

    setEditingId(app._id);
    setShowForm(true);
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // DELETE APPLICATION
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    setDeleting(id);
    setError("");

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete application");
      }

      await fetchApplications();
      await fetchInterviews();
    } catch (err) {
      setError(err.message || "Unable to delete application.");
    } finally {
      setDeleting("");
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);
    setError("");
  };

  const openAddForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setError("");
    setShowForm(true);
  };

  // INTERVIEW FORM INPUT
  const handleInterviewChange = (e) => {
    setInterviewForm({
      ...interviewForm,
      [e.target.name]: e.target.value
    });
  };

  // ADD OR UPDATE INTERVIEW
  const handleInterviewSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !interviewForm.application ||
      !interviewForm.interviewDate ||
      !interviewForm.interviewTime ||
      !interviewForm.round.trim()
    ) {
      setError("Please complete all required interview fields.");
      return;
    }

    setSavingInterview(true);

    try {
      const isEditing = Boolean(editingInterviewId);

      const response = await fetch(
        isEditing
          ? `${INTERVIEW_API}/${editingInterviewId}`
          : INTERVIEW_API,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...interviewForm,
            round: interviewForm.round.trim()
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to save interview");
      }

      setInterviewForm(initialInterviewForm);
      setEditingInterviewId(null);
      setShowInterviewForm(false);

      await fetchInterviews();
    } catch (err) {
      setError(err.message || "Unable to save interview.");
    } finally {
      setSavingInterview(false);
    }
  };

  // EDIT INTERVIEW
  const handleEditInterview = (interview) => {
    const applicationId =
      interview.application?._id || interview.application || "";

    setInterviewForm({
      application: applicationId,
      interviewDate: interview.interviewDate
        ? new Date(interview.interviewDate).toISOString().slice(0, 10)
        : "",
      interviewTime: interview.interviewTime || "",
      round: interview.round || "",
      mode: interview.mode || "Online",
      meetingLink: interview.meetingLink || "",
      interviewer: interview.interviewer || "",
      status: interview.status || "Scheduled",
      notes: interview.notes || ""
    });

    setEditingInterviewId(interview._id);
    setShowInterviewForm(true);
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // DELETE INTERVIEW
  const handleDeleteInterview = async (id) => {
    if (!window.confirm("Are you sure you want to delete this interview?")) {
      return;
    }

    setDeletingInterview(id);
    setError("");

    try {
      const response = await fetch(`${INTERVIEW_API}/${id}`, {
        method: "DELETE"
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete interview");
      }

      await fetchInterviews();
    } catch (err) {
      setError(err.message || "Unable to delete interview.");
    } finally {
      setDeletingInterview("");
    }
  };

  const handleCancelInterview = () => {
    setShowInterviewForm(false);
    setEditingInterviewId(null);
    setInterviewForm(initialInterviewForm);
    setError("");
  };

  const openInterviewForm = () => {
    if (applications.length === 0) {
      setError("Please add a job application before scheduling an interview.");
      return;
    }

    setInterviewForm(initialInterviewForm);
    setEditingInterviewId(null);
    setError("");
    setShowInterviewForm(true);
  };

  // NAVIGATION
  const navigate = (page) => {
    setActivePage(page);
    setError("");

    setShowForm(false);
    setShowInterviewForm(false);

    setEditingId(null);
    setEditingInterviewId(null);

    setForm(initialForm);
    setInterviewForm(initialInterviewForm);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // APPLICATION SEARCH AND FILTERS
  const filteredApplications = applications.filter((app) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      (app.company || "").toLowerCase().includes(searchText) ||
      (app.role || "").toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" || app.status === statusFilter;

    const matchesType =
      typeFilter === "All" || app.jobType === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  // DASHBOARD STATISTICS
  const stats = [
    {
      label: "Total Applications",
      value: applications.length
    },
    {
      label: "Interviews",
      value: interviews.length
    },
    {
      label: "Assessments",
      value: applications.filter(
        (app) => app.status === "Assessment"
      ).length
    },
    {
      label: "Selected",
      value: applications.filter(
        (app) => app.status === "Selected"
      ).length
    }
  ];

  // APPLICATION TABLE
  const renderApplicationsTable = (items) => {
    if (loading) {
      return <p className="loading-message">Loading applications...</p>;
    }

    if (items.length === 0) {
      return (
        <div className="empty-state">
          <h3>No applications found</h3>
          <p>Try changing your search or filters, or add an application.</p>
        </div>
      );
    }

    return (
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Location</th>
              <th>Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.map((app) => (
              <tr key={app._id}>
                <td>{app.company}</td>
                <td>{app.role}</td>
                <td>{app.location || "Not specified"}</td>
                <td>{app.jobType}</td>
                <td>
                  <span className="status">{app.status}</span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(app)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(app._id)}
                      disabled={deleting === app._id}
                    >
                      {deleting === app._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  // INTERVIEW TABLE
  const renderInterviewsTable = () => {
    if (interviewsLoading) {
      return <p className="loading-message">Loading interviews...</p>;
    }

    if (interviews.length === 0) {
      return (
        <div className="empty-state">
          <h3>No interviews scheduled yet</h3>
          <p>Schedule your first interview to see it listed here.</p>
        </div>
      );
    }

    return (
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Job Role</th>
              <th>Date</th>
              <th>Time</th>
              <th>Round</th>
              <th>Mode</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {interviews.map((interview) => {
              const app = interview.application;

              return (
                <tr key={interview._id}>
                  <td>{app?.company || "Application unavailable"}</td>
                  <td>{app?.role || "—"}</td>
                  <td>
                    {interview.interviewDate
                      ? new Date(interview.interviewDate).toLocaleDateString()
                      : "—"}
                  </td>
                  <td>{interview.interviewTime}</td>
                  <td>{interview.round}</td>
                  <td>{interview.mode}</td>
                  <td>
                    <span className="status">{interview.status}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="edit-btn"
                        onClick={() => handleEditInterview(interview)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteInterview(interview._id)}
                        disabled={deletingInterview === interview._id}
                      >
                        {deletingInterview === interview._id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="app">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>
          HireTrack<span>.</span>
        </h2>

        <p className="nav-heading">WORKSPACE</p>

        <div
          className={`nav-item ${activePage === "Dashboard" ? "active" : ""}`}
          onClick={() => navigate("Dashboard")}
        >
          ▦ Dashboard
        </div>

        <div
          className={`nav-item ${activePage === "Applications" ? "active" : ""}`}
          onClick={() => navigate("Applications")}
        >
          ▤ Applications
        </div>

        <div
          className={`nav-item ${activePage === "Interviews" ? "active" : ""}`}
          onClick={() => navigate("Interviews")}
        >
          ◷ Interviews
        </div>

        <div className="sidebar-bottom">
          Your career, organized.
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main">
        <header className="topbar">
          <span>Workspace / {activePage}</span>
          <span>Welcome back, Sahithi 👋</span>
        </header>

        <section className="content">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {/* DASHBOARD */}
          {activePage === "Dashboard" && (
            <>
              <div className="page-heading">
                <div>
                  <h1>Job Application Dashboard</h1>
                  <p>Track your job search journey in one place.</p>
                </div>

                <button
                  className="add-btn"
                  onClick={() => {
                    navigate("Applications");
                    setShowForm(true);
                  }}
                >
                  + Add Application
                </button>
              </div>

              <div className="stats-grid">
                {stats.map((stat) => (
                  <div className="stat-card" key={stat.label}>
                    <p>{stat.label}</p>
                    <h2>{stat.value}</h2>
                  </div>
                ))}
              </div>

              <section className="applications">
                <div className="section-heading">
                  <div>
                    <h2>Recent Applications</h2>
                    <p>Your latest job application activity</p>
                  </div>

                  <button
                    onClick={fetchApplications}
                    disabled={loading}
                  >
                    ↻ Refresh
                  </button>
                </div>

                {renderApplicationsTable(
                  [...applications].slice(0, 5)
                )}

                <button
                  className="view-all-btn"
                  onClick={() => navigate("Applications")}
                >
                  View All Applications →
                </button>
              </section>
            </>
          )}

          {/* APPLICATIONS */}
          {activePage === "Applications" && (
            <>
              <div className="page-heading">
                <div>
                  <h1>Applications</h1>
                  <p>Manage and track all your job applications.</p>
                </div>

                <button
                  className="add-btn"
                  onClick={showForm ? handleCancel : openAddForm}
                >
                  {showForm ? "Cancel" : "+ Add Application"}
                </button>
              </div>

              {showForm && (
                <form className="application-form" onSubmit={handleSubmit}>
                  <h2>
                    {editingId ? "Edit Application" : "Add New Application"}
                  </h2>

                  <div className="form-grid">
                    <label>
                      Company Name *
                      <input
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Enter company name"
                        required
                      />
                    </label>

                    <label>
                      Job Role *
                      <input
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        placeholder="Enter job role"
                        required
                      />
                    </label>

                    <label>
                      Location
                      <input
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="e.g. Hyderabad"
                      />
                    </label>

                    <label>
                      Job Type
                      <select
                        name="jobType"
                        value={form.jobType}
                        onChange={handleChange}
                      >
                        <option>Full-time</option>
                        <option>Internship</option>
                        <option>Part-time</option>
                        <option>Contract</option>
                      </select>
                    </label>

                    <label>
                      Application Status
                      <select
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                      >
                        <option>Applied</option>
                        <option>Interview</option>
                        <option>Assessment</option>
                        <option>Rejected</option>
                        <option>Selected</option>
                      </select>
                    </label>

                    <label>
                      Job Link
                      <input
                        name="jobLink"
                        type="url"
                        value={form.jobLink}
                        onChange={handleChange}
                        placeholder="https://..."
                      />
                    </label>

                    <label className="full-width">
                      Notes
                      <textarea
                        name="notes"
                        value={form.notes}
                        onChange={handleChange}
                        rows="3"
                        placeholder="Add additional notes..."
                      />
                    </label>
                  </div>

                  <div className="form-actions">
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={handleCancel}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="add-btn"
                      disabled={saving}
                    >
                      {saving
                        ? "Saving..."
                        : editingId
                        ? "Update Application"
                        : "Save Application"}
                    </button>
                  </div>
                </form>
              )}

              <section className="applications">
                <div className="section-heading">
                  <div>
                    <h2>All Applications</h2>
                    <p>Search, filter and manage your applications.</p>
                  </div>

                  <button onClick={fetchApplications} disabled={loading}>
                    ↻ Refresh
                  </button>
                </div>

                <div className="filters">
                  <input
                    type="text"
                    placeholder="Search company or job role..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="All">All Statuses</option>
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Assessment">Assessment</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Selected">Selected</option>
                  </select>

                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                  >
                    <option value="All">All Job Types</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Internship">Internship</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>

                {renderApplicationsTable(filteredApplications)}

                <p className="results-count">
                  Showing {filteredApplications.length} of {applications.length} applications
                </p>
              </section>
            </>
          )}

          {/* INTERVIEWS */}
          {activePage === "Interviews" && (
            <>
              <div className="page-heading">
                <div>
                  <h1>Interview Management</h1>
                  <p>Schedule, manage and track your job interviews.</p>
                </div>

                <button
                  className="add-btn"
                  onClick={showInterviewForm
                    ? handleCancelInterview
                    : openInterviewForm}
                >
                  {showInterviewForm ? "Cancel" : "+ Schedule Interview"}
                </button>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <p>Total Interviews</p>
                  <h2>{interviews.length}</h2>
                </div>

                <div className="stat-card">
                  <p>Scheduled</p>
                  <h2>
                    {interviews.filter(
                      (item) => item.status === "Scheduled"
                    ).length}
                  </h2>
                </div>

                <div className="stat-card">
                  <p>Completed</p>
                  <h2>
                    {interviews.filter(
                      (item) => item.status === "Completed"
                    ).length}
                  </h2>
                </div>

                <div className="stat-card">
                  <p>Cancelled</p>
                  <h2>
                    {interviews.filter(
                      (item) => item.status === "Cancelled"
                    ).length}
                  </h2>
                </div>
              </div>

              {/* SCHEDULE INTERVIEW FORM */}
              {showInterviewForm && (
                <form
                  className="application-form"
                  onSubmit={handleInterviewSubmit}
                >
                  <h2>
                    {editingInterviewId
                      ? "Edit Interview"
                      : "Schedule New Interview"}
                  </h2>

                  <div className="form-grid">
                    <label className="full-width">
                      Select Job Application *
                      <select
                        name="application"
                        value={interviewForm.application}
                        onChange={handleInterviewChange}
                        required
                      >
                        <option value="">Choose an application</option>

                        {applications.map((app) => (
                          <option key={app._id} value={app._id}>
                            {app.company} - {app.role}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label>
                      Interview Date *
                      <input
                        type="date"
                        name="interviewDate"
                        value={interviewForm.interviewDate}
                        onChange={handleInterviewChange}
                        required
                      />
                    </label>

                    <label>
                      Interview Time *
                      <input
                        type="time"
                        name="interviewTime"
                        value={interviewForm.interviewTime}
                        onChange={handleInterviewChange}
                        required
                      />
                    </label>

                    <label>
                      Interview Round *
                      <input
                        name="round"
                        value={interviewForm.round}
                        onChange={handleInterviewChange}
                        placeholder="e.g. Technical Round 1"
                        maxLength="100"
                        required
                      />
                    </label>

                    <label>
                      Interview Mode
                      <select
                        name="mode"
                        value={interviewForm.mode}
                        onChange={handleInterviewChange}
                      >
                        <option>Online</option>
                        <option>Offline</option>
                        <option>Phone</option>
                      </select>
                    </label>

                    <label>
                      Interviewer
                      <input
                        name="interviewer"
                        value={interviewForm.interviewer}
                        onChange={handleInterviewChange}
                        placeholder="Interviewer name"
                      />
                    </label>

                    <label>
                      Interview Status
                      <select
                        name="status"
                        value={interviewForm.status}
                        onChange={handleInterviewChange}
                      >
                        <option>Scheduled</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                      </select>
                    </label>

                    <label className="full-width">
                      Meeting Link
                      <input
                        type="url"
                        name="meetingLink"
                        value={interviewForm.meetingLink}
                        onChange={handleInterviewChange}
                        placeholder="https://..."
                      />
                    </label>

                    <label className="full-width">
                      Notes / Feedback
                      <textarea
                        name="notes"
                        value={interviewForm.notes}
                        onChange={handleInterviewChange}
                        rows="3"
                        placeholder="Preparation notes or interview feedback..."
                      />
                    </label>
                  </div>

                  <div className="form-actions">
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={handleCancelInterview}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="add-btn"
                      disabled={savingInterview}
                    >
                      {savingInterview
                        ? "Saving..."
                        : editingInterviewId
                        ? "Update Interview"
                        : "Save Interview"}
                    </button>
                  </div>
                </form>
              )}

              {/* INTERVIEW LIST */}
              <section className="applications">
                <div className="section-heading">
                  <div>
                    <h2>All Interviews</h2>
                    <p>Your scheduled and completed interviews.</p>
                  </div>

                  <button
                    onClick={fetchInterviews}
                    disabled={interviewsLoading}
                  >
                    ↻ Refresh
                  </button>
                </div>

                {renderInterviewsTable()}
              </section>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
