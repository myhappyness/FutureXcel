import React, { useState } from "react";
import task1 from "../assets/task1.jpg";
import { useTasks } from "../context/TaskContext"; // import context

const AddTask = () => {
  const { addTask } = useTasks(); // directly use context
  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
    createdAt: new Date().toISOString(),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newTask = { ...task, createdAt: new Date().toISOString() };

    try {
      // Call context function which also updates backend
      await addTask(newTask);
      alert("task added")

      // Reset form
      setTask({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: "",
        createdAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error("Failed to add task:", err);
    }
  };

  return (
    <div className="px-3 h-[90vh] w-full flex items-center justify-center lg:justify-between sm:pr-[20px]">

      {/* Left Image */}
      <div className="hidden lg:flex lg:w-[50vw] h-[90vh] items-center justify-end">
        <img src={task1} className="w-full" alt="task visual" />
      </div>

      {/* Card */}
      <div className="w-full max-w-xl lg:w-[50vw] flex flex-col justify-center rounded-[10px] p-5 pop-in backdrop-blur-lg border-2 border-(--border-default)">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-[var(--text-secondary)]">Add New Task</h2>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Title */}
          <div>
            <label className="text-[15px] font-bold text-[var(--text-secondary)]">Task Title</label>
            <input
              type="text"
              name="title"
              value={task.title}
              onChange={handleChange}
              required
              placeholder="e.g. Finish dashboard UI"
              className="mt-1 w-full px-2 py-2 rounded-[5px] bg-[var(--bg-muted)] text-[14px] outline-0"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-[15px] font-bold text-[var(--text-secondary)]">Description</label>
            <textarea
              name="description"
              rows={4}
              value={task.description}
              onChange={handleChange}
              placeholder="Describe the task details..."
              className="mt-1 w-full px-2 py-2 rounded-[5px] bg-[var(--bg-muted)] resize-none outline-0"
            />
          </div>

          {/* Priority + Due Date */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="text-[15px] font-bold text-[var(--text-secondary)]">Priority</label>
              <select
                name="priority"
                value={task.priority}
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
                value={task.dueDate}
                onChange={handleChange}
                className="mt-1 w-full px-2 py-2 rounded-[5px] bg-[var(--bg-muted)] outline-0"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-2 py-2 rounded-[5px] font-semibold shadow-lg active:scale-[0.97] transition-all bg-[var(--color-secondary)] text-[var(--text-inverse)] hover:bg-(--color-primary)"
          >
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTask;
