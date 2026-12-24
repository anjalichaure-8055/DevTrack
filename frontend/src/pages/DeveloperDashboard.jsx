
import { useEffect, useState } from "react";
import API from "../services/api";

function DeveloperDashboard() {
    const [tasks, setTasks] = useState([]);
  
const [issues, setIssues] = useState([]);
const [issueForm, setIssueForm] = useState({
    title: "",
    description: "",
    priority: "Medium"
});
    const [user, setUser] = useState(null);

    const token = localStorage.getItem("token");

    useEffect(() => {
        const savedUser = localStorage.getItem("user");

        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }

        const fetchTasks = async () => {
            try {
                const response = await API.get("/tasks/my-tasks", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setTasks(response.data);

            } catch (error) {
                console.error(
                    "Task loading error:",
                    error.response?.data || error.message
                );
            }
        };

        fetchTasks();
        const fetchIssues = async () => {
    try {
        const response = await API.get("/issues/my-issues", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setIssues(response.data);
    } catch (error) {
        console.error("Issue loading error:", error);
    }
};

fetchIssues();
    }, []);
    const handleIssueChange = (e) => {
    setIssueForm({
        ...issueForm,
        [e.target.name]: e.target.value
    });
};

const handleIssueSubmit = async (e) => {
    e.preventDefault();

    try {
        await API.post("/issues", issueForm, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        alert("Issue reported successfully!");

        setIssueForm({
            title: "",
            description: "",
            priority: "Medium"
        });

        const response = await API.get("/issues/my-issues", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setIssues(response.data);

    } catch (error) {
        alert(error.response?.data?.message || "Failed to report issue");
    }
};
const updateTaskStatus = async (taskId, status) => {
    try {
        await API.put(
            `/tasks/${taskId}/status`,
            { status },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setTasks(prev =>
            prev.map(task =>
                task._id === taskId ? { ...task, status } : task
            )
        );

    } catch (error) {
        alert(error.response?.data?.message || "Failed to update task");
    }
};

    return (
        <div className="dashboard">
            <aside className="sidebar">
                <h2>DevTrack</h2>
                <p>Developer Panel</p>

               <nav>
    <a href="#overview">Overview</a>
    <a href="#tasks">My Tasks</a>
    <a href="#issues">My Issues</a>
</nav>

                <button onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    window.location.href = "/";
                }}>
                    Logout
                </button>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h1>Developer Dashboard</h1>
                        <p>
                            Welcome, {user?.name || "Developer"}!
                        </p>
                    </div>
                    <span>Developer</span>
                </header>

                <section className="stats" id="overview">
                    <div className="stat-card">
                        <h3>Total Tasks</h3>
                        <h1>{tasks.length}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Pending</h3>
                        <h1>
                            {tasks.filter(t => t.status === "Pending").length}
                        </h1>
                    </div>

                    <div className="stat-card">
                        <h3>Completed</h3>
                        <h1>
                            {tasks.filter(t => t.status === "Completed").length}
                        </h1>
                    </div>
                </section>
<section className="table-section">
    <h2>Report an Issue</h2>

    <form onSubmit={handleIssueSubmit}>
        
        <input
            type="text"
            name="title"
            placeholder="Issue Title"
            value={issueForm.title}
            onChange={handleIssueChange}
            required
        />

        <textarea
            name="description"
            placeholder="Describe the issue..."
            value={issueForm.description}
            onChange={handleIssueChange}
            required
        />

        <select
            name="priority"
            value={issueForm.priority}
            onChange={handleIssueChange}
        >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
        </select>

        <button type="submit">Submit Issue</button>
    </form>
</section>

<section className="table-section" id="issues">
    <h2>My Reported Issues</h2>

    <table>
        <thead>
            <tr>
                <th>Title</th>
                <th>Priority</th>
                <th>Status</th>
            </tr>
        </thead>

        <tbody>
            {issues.map(issue => (
                <tr key={issue._id}>
                    <td>{issue.title}</td>
                    <td>{issue.priority}</td>
                    <td>{issue.status}</td>
                </tr>
            ))}
        </tbody>
    </table>
</section>
                <section className="table-section" id="tasks">
                    <h2>My Assigned Tasks</h2>

                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Priority</th>
                                <th>Deadline</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {tasks.map(task => (
                                <tr key={task._id}>
                                    <td>{task.title}</td>
                                    <td>{task.priority}</td>
                                    <td>
                                        {new Date(task.deadline).toLocaleDateString()}
                                    </td>
                                    <td>
    <select
        value={task.status}
        onChange={(e) => updateTaskStatus(task._id, e.target.value)}
    >
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
    </select>
</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            </main>
        </div>
    );
}

export default DeveloperDashboard;
