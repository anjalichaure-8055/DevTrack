
import { useEffect, useState } from "react";
import CreateTask from "../components/CreateTask";
import API from "../services/api";

function AdminDashboard() {
    const [tasks, setTasks] = useState([]);
    const [issues, setIssues] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem("token");

        const fetchData = async () => {
            try {
                const taskResponse = await API.get("/tasks", {
                    headers: { Authorization: `Bearer ${token}` }
                });

                const issueResponse = await API.get("/issues", {
                    headers: { Authorization: `Bearer ${token}` }
                });

                setTasks(taskResponse.data);
                setIssues(issueResponse.data);

            } catch (error) {
                console.error("Dashboard error:", error.response?.data || error.message);
            }
        };

        fetchData();
    }, []);

    const pendingTasks = tasks.filter(task => task.status === "Pending").length;
    const completedTasks = tasks.filter(task => task.status === "Completed").length;

    // Update Task Status
    const updateTaskStatus = async (taskId, status) => {
        try {
            const token = localStorage.getItem("token");

            await API.put(
                `/tasks/${taskId}/status`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Task status updated successfully!");

            setTasks(prevTasks =>
                prevTasks.map(task =>
                    task._id === taskId ? { ...task, status } : task
                )
            );

        } catch (error) {
            alert(error.response?.data?.message || "Failed to update task status");
        }
    };

    // Update Issue Status
    const updateIssueStatus = async (issueId, status) => {
        try {
            const token = localStorage.getItem("token");

            await API.put(
                `/issues/${issueId}/status`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Issue status updated successfully!");

            setIssues(prevIssues =>
                prevIssues.map(issue =>
                    issue._id === issueId ? { ...issue, status } : issue
                )
            );

        } catch (error) {
            alert(error.response?.data?.message || "Failed to update issue status");
        }
    };

    return (
        <div className="dashboard">
            <aside className="sidebar">
                <h2>DevTrack</h2>
                <p>Admin Panel</p>
                <nav>
                    <a href="#overview">Overview</a>
                    <a href="#tasks">Tasks</a>
                    <a href="#issues">Issues</a>
                </nav>
                <button onClick={() => {
                    localStorage.clear();
                    window.location.href = "/";
                }}>
                    Logout
                </button>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h1>Admin Dashboard</h1>
                        <p>Welcome to DevTrack management panel.</p>
                    </div>
                    <span>Administrator</span>
                </header>

                <section className="stats" id="overview">
                    <div className="stat-card">
                        <h3>Total Tasks</h3>
                        <h1>{tasks.length}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Pending Tasks</h3>
                        <h1>{pendingTasks}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Completed Tasks</h3>
                        <h1>{completedTasks}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Reported Issues</h3>
                        <h1>{issues.length}</h1>
                    </div>
                </section>

                <CreateTask onTaskCreated={() => window.location.reload()} />

                <section className="table-section" id="tasks">
                    <h2>All Tasks</h2>

                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Assigned To</th>
                                <th>Priority</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {tasks.map(task => (
                                <tr key={task._id}>
                                    <td>{task.title}</td>
                                    <td>{task.assignedTo?.name || "Unknown"}</td>
                                    <td>{task.priority}</td>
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

                <section className="table-section" id="issues">
                    <h2>Reported Issues</h2>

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
                                    <td>
                                        <select
                                            value={issue.status}
                                            onChange={(e) => updateIssueStatus(issue._id, e.target.value)}
                                        >
                                            <option value="Open">Open</option>
                                            <option value="In Progress">In Progress</option>
                                            <option value="Resolved">Resolved</option>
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

export default AdminDashboard;
