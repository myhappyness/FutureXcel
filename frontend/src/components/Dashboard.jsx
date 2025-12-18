import React, { useState, useMemo } from "react";
import ChartsSection from "./ChartsSection";
import { useTasks } from "../context/TaskContext";

const Dashboard = () => {
    const { tasks, addTask, updateTask, deleteTask } = useTasks();

    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const [taskForm, setTaskForm] = useState({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: "",
    });

    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");

    // Open modal for edit
    const handleEdit = (task) => {
        setEditingTask(task);
        setTaskForm({
            ...task,
            dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
        });
        setShowForm(true);
    };

    // date formater
    const formatDate = (date) => {
        if (!date) return "-";
        return new Date(date).toLocaleDateString();
    };

    // Handle form input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setTaskForm((prev) => ({ ...prev, [name]: value }));
    };

    // Mark task as complete
    const handleComplete = async (task) => {
        try {
            const res = await fetch(`http://localhost:5000/api/tasks/${task._id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...task, status: "completed" }),
            });
            const updatedTask = await res.json();
            updateTask(updatedTask); // update in context
        } catch (err) {
            console.error("Complete failed:", err);
        }
    };

    // Delete task
    const handleDelete = async (taskId) => {
        try {
            await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
                method: "DELETE",
            });
            deleteTask(taskId); // remove from context
        } catch (err) {
            console.error("Delete failed:", err);
        }
    };

    // Submit add/update form
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingTask) {
                const res = await fetch(
                    `http://localhost:5000/api/tasks/${editingTask._id}`,
                    {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ ...editingTask, ...taskForm }),
                    }
                );
                const updatedTask = await res.json();
                updateTask(updatedTask);
            } else {
                const res = await fetch("http://localhost:5000/api/tasks", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(taskForm),
                });
                const newTask = await res.json();
                addTask(newTask);
            }

            setShowForm(false);
            setEditingTask(null);
            setTaskForm({ title: "", description: "", priority: "Medium", dueDate: "" });
        } catch (err) {
            console.error("Submit failed:", err);
        }
    };

    // Filter tasks
    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const statusMatch =
                statusFilter === "All" || task.status === statusFilter.toLowerCase();
            const priorityMatch =
                priorityFilter === "All" || task.priority === priorityFilter;
            return statusMatch && priorityMatch;
        });
    }, [tasks, statusFilter, priorityFilter]);

    return (
        <div className="w-full h-full p-4 space-y-6 overflow-y-auto bg-transparent">
            {/* FILTERS */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex gap-2">
                    {["All", "Pending", "Completed"].map((status) => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`px-4 py-2 rounded-lg text-sm transition-all duration-75 ${statusFilter === status
                                ? "bg-(--color-primary) text-white"
                                : "border-2 border-(--color-secondary) hover:bg-(--color-secondary) hover:text-(--text-inverse)"
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>

                <select
                    className="px-4 py-2 rounded-lg border-2 border-(--color-secondary) outline-0 cursor-pointer text-sm w-full md:w-48"
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                >
                    <option>All</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                </select>
            </div>

            {/* CHARTS */}
            <ChartsSection
                data={{
                    completed: tasks.filter((t) => t.status === "completed").length,
                    pending: tasks.filter((t) => t.status === "pending").length,
                    tasksList: tasks,
                }}
            />

            {/* TASK LIST */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Tasks</h2>
                {filteredTasks.map((task) => (
                    <div
                        key={task._id}
                        className="bg-(--bg-surface) border-(--border-default) border-2 rounded-2xl shadow p-4 relative pop-in flex flex-col gap-2"
                    >
                        {/* Priority & Status */}
                        <div className="absolute top-4 right-4 flex flex-col items-end gap-1">
                            <span className="inline-block px-3 py-1 text-xs rounded-full bg-(--bg-muted) text-(--color-danger)">
                                {task.priority} Priority
                            </span>
                            <span
                                className={`inline-block px-3 py-1 text-xs rounded-full ${task.status === "completed"
                                    ? "bg-green-500 text-white"
                                    : "bg-yellow-400 text-black"
                                    }`}
                            >
                                {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                            </span>
                        </div>

                        {/* Task content */}
                        <div className="flex-1">
                            <h3 className="font-semibold text-(--text-primary) text-sm">{task.title}</h3>
                            <p className="text-xs text-(--text-secondary) mt-1">{task.description}</p>
                            <p className="text-xs text-(--text-secondary) mt-1">
                                Start: {formatDate(task.createdAt)} | End: {formatDate(task.dueDate)}
                            </p>

                        </div>

                        {/* Actions */}
                        <div className="flex flex-row gap-2 mt-4">
                            <button
                                onClick={() => handleComplete(task)}
                                disabled={task.status === "completed"}
                                className={`px-4 py-2 text-xs rounded-lg cursor-pointer text-(--text-inverse) ${task.status === "completed"
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-(--color-primary) hover:bg-(--color-secondary)"
                                    }`}
                            >
                                {task.status === "completed" ? "Completed" : "Mark Complete"}
                            </button>

                            {task.status !== "completed" && (
                                <button
                                    onClick={() => handleEdit(task)}
                                    className="px-4 py-2 text-xs rounded-lg bg-(--color-primary) hover:bg-(--color-secondary) cursor-pointer text-(--text-inverse)"
                                >
                                    Update
                                </button>
                            )}

                            <button
                                onClick={() => handleDelete(task._id)}
                                className="px-4 py-2 text-xs rounded-lg bg-red-500 hover:bg-red-600 cursor-pointer text-white"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* MODAL FORM */}
            {showForm && (
                <div className="fixed inset-0 top-[10vh] h-[90vh] flex items-center justify-center z-50 bg-black/30">
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-5 bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-md"
                    >
                        <div>
                            <label className="text-[15px] font-bold text-[var(--text-secondary)]">
                                Task Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={taskForm.title}
                                onChange={handleChange}
                                required
                                placeholder="e.g. Finish dashboard UI"
                                className="mt-1 w-full px-2 py-2 rounded-[5px] bg-[var(--bg-muted)] text-[14px] outline-0"
                            />
                        </div>

                        <div>
                            <label className="text-[15px] font-bold text-[var(--text-secondary)]">Description</label>
                            <textarea
                                name="description"
                                rows={4}
                                value={taskForm.description}
                                onChange={handleChange}
                                placeholder="Describe the task details..."
                                className="mt-1 w-full px-2 py-2 rounded-[5px] bg-[var(--bg-muted)] resize-none outline-0"
                            />
                        </div>

                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1">
                                <label className="text-[15px] font-bold text-[var(--text-secondary)]">Priority</label>
                                <select
                                    name="priority"
                                    value={taskForm.priority}
                                    onChange={handleChange}
                                    className="mt-1 w-full px-2 py-2 rounded-[5px] bg-[var(--bg-muted)] outline-0"
                                >
                                    <option value="High">High</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Low">Low</option>
                                </select>
                            </div>

                            <div className="flex-1">
                                <label className="text-[15px] font-bold text-[var(--text-secondary)]">Due Date</label>
                                <input
                                    type="date"
                                    name="dueDate"
                                    value={taskForm.dueDate ? taskForm.dueDate.split("T")[0] : ""}
                                    onChange={handleChange}
                                    className="mt-1 w-full px-2 py-2 rounded-[5px] bg-[var(--bg-muted)] outline-0"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="mt-2 py-2 rounded-[5px] font-semibold shadow-lg active:scale-[0.97] transition-all bg-[var(--color-secondary)] text-[var(--text-inverse)] hover:bg-(--color-primary)"
                        >
                            {editingTask ? "Update Task" : "Add Task"}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
