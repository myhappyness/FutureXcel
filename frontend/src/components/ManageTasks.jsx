import React, { useState } from "react";
import defaultImage from "../assets/profile.png";



const ManageTasks = ({ tasks = [], setTasks }) => {
    console.log(tasks);
  const [editingTaskIndex, setEditingTaskIndex] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState("Medium");
  const [editImage, setEditImage] = useState(null);

  const handleDelete = (index) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    setTasks(newTasks);
  };

  const handleEdit = (task, index) => {
    setEditingTaskIndex(index);
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditPriority(task.priority);
    setEditImage(task.image || null);
  };

  const handleUpdate = (index) => {
    const newTasks = [...tasks];
    newTasks[index] = {
      ...newTasks[index],
      title: editTitle,
      description: editDescription,
      priority: editPriority,
      image: editImage || defaultImage,
    };
    setTasks(newTasks);
    setEditingTaskIndex(null);
  };

  return (
    <div className="w-full min-h-screen ">

      <div className="w-full h-screen flex flex-col justify-center p-8 pop-in overflow-y-scroll">

        <h2 className="text-3xl font-bold text-[var(--text-primary)] text-center mb-6">Manage Tasks</h2>

        {tasks.length === 0 && (
          <p className="text-[var(--text-secondary)] text-center mb-4">
            No tasks available. Add some tasks first!
          </p>
        )}

        <div className="w-full flex flex-col gap-4">
          {tasks.map((task, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-center gap-4 bg-[var(--bg-surface)] p-4 rounded-xl border-[var(--border-default)] border"
            >
              {/* Task Info */}
              <div className="flex-1 flex flex-col md:flex-row items-center gap-4">
                <img
                  src={task.image || defaultImage}
                  alt="task"
                  className="w-20 h-20 rounded-xl object-cover"
                />

                <div className="flex-1 flex flex-col gap-2 w-full ">
                  {editingTaskIndex === index ? (
                    <>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl bg-[var(--bg-muted)] text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:ring-[var(--color-secondary)] border-none"
                      />
                      <textarea
                        rows={2}
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl bg-[var(--bg-muted)] text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none resize-none border-none"
                      />
                      <select
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value)}
                        className="mt-1 px-4 py-2 rounded-xl bg-[var(--bg-muted)] text-[var(--text-primary)] focus:outline-none focus:ring-[var(--color-secondary)] border-none"
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </>
                  ) : (
                    <>
                      <h3 className="text-[var(--text-primary)] font-semibold">{task.title}</h3>
                      <p className="text-[var(--text-secondary)]">{task.description}</p>
                      <span className="w-max mt-1 inline px-5 py-1 rounded-full text-sm bg-[var(--color-secondary)] text-[var(--text-inverse)]">
                        {task.priority}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 mt-4 md:mt-0">
                {editingTaskIndex === index ? (
                  <button
                    onClick={() => handleUpdate(index)}
                    className="px-4 py-2 rounded-2xl bg-[var(--color-primary)] text-[var(--text-inverse)] hover:bg-[var(--color-secondary)] transition"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => handleEdit(task, index)}
                    className="px-4 py-2 rounded-2xl bg-[var(--color-secondary)] text-[var(--text-inverse)] hover:bg-[var(--color-primary)] transition"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => handleDelete(index)}
                  className="px-4 py-2 rounded-2xl bg-[var(--color-danger)] text-[var(--text-inverse)] hover:bg-[var(--color-warning)] transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ManageTasks;
