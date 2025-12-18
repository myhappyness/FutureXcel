import React, { useMemo } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#10B981", "#F59E0B", "#EF4444"]; // green, yellow, red

const ChartsSection = ({ data }) => {
  // data is passed from Dashboard: { pending: X, completed: Y }

  // Prepare pie chart data dynamically
  const dataPie = useMemo(() => [
    { name: "Completed", value: data.completed || 0 },
    { name: "Pending", value: data.pending || 0 },
  ], [data]);

  // Prepare bar chart data dynamically
  const dataBar = useMemo(() => {
    const priorityCount = { High: 0, Medium: 0, Low: 0 };
    if (data.tasksList) {
      data.tasksList.forEach((task) => {
        priorityCount[task.priority] = (priorityCount[task.priority] || 0) + 1;
      });
    }
    return [
      { name: "High", tasks: priorityCount.High },
      { name: "Medium", tasks: priorityCount.Medium },
      { name: "Low", tasks: priorityCount.Low },
    ];
  }, [data]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

      {/* Pie Chart */}
      <div className="bg-(--bg-surface) rounded-2xl shadow p-4 border-1 border-(--border-default)">
        <h3 className="text-sm font-semibold mb-3">Tasks Status Overview</h3>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={dataPie}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={60}
                fill="#8884d8"
                label
              >
                {dataPie.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-(--bg-surface) border-1 border-(--border-default) rounded-2xl shadow p-4">
        <h3 className="text-sm font-semibold mb-3">Priority Distribution</h3>
        <div className="h-52">
          <ResponsiveContainer width="100%"  height={200}>
            <BarChart data={dataBar}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="tasks" barSize={30}>
                {dataBar.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default ChartsSection;
