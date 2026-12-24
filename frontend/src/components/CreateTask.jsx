
import { useEffect, useState } from "react";
import API from "../services/api";

function CreateTask({ onTaskCreated }) {
    const [developers, setDevelopers] = useState([]);

    const [form, setForm] = useState({
        title: "",
        description: "",
        assignedTo: "",
        priority: "Medium",
        deadline: ""
    });

    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchDevelopers = async () => {
            try {
                const response = await API.get("/auth/developers", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setDevelopers(response.data);
            } catch (error) {
                console.error("Developer fetch error:", error);
            }
        };

        fetchDevelopers();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/tasks", form, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Task created successfully!");

            setForm({
                title: "",
                description: "",
                assignedTo: "",
                priority: "Medium",
                deadline: ""
            });

            onTaskCreated();

        } catch (error) {
            alert(error.response?.data?.message || "Failed to create task");
        }
    };

    return (
        <div className="table-section">
            <h2>Create New Task</h2>

            <form onSubmit={handleSubmit} className="task-form">
                <input
                    name="title"
                    placeholder="Task Title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Task Description"
                    value={form.description}
                    onChange={handleChange}
                    required
                />

                <select
                    name="assignedTo"
                    value={form.assignedTo}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Developer</option>

                    {developers.map(dev => (
                        <option key={dev._id} value={dev._id}>
                            {dev.name}
                        </option>
                    ))}
                </select>

                <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <input
                    type="date"
                    name="deadline"
                    value={form.deadline}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Create Task</button>
            </form>
        </div>
    );
}

export default CreateTask;
