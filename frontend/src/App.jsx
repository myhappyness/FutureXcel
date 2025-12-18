import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AddTask from './components/AddTask';
import ManageTasks from './components/ManageTasks';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TaskProvider } from './context/TaskContext';

function App() {
  return (
    <TaskProvider>
      <div className='w-[100vw] h-[100vh] flex flex-col overflow-hidden bg-(--bg-surface)'>

        {/* Header */}
        <div className='w-[100vw] h-[10vh] border-r-2 border-(--border-default)'>
          <Header />
        </div>

        {/* Main Content */}
        <div className='w-full h-[90vh]'>
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/add-task" element={<AddTask />} />
              <Route path="/manage-tasks" element={<ManageTasks />} />
            </Routes>
        </div>
      </div>
    </TaskProvider>
  );
}

export default App;
