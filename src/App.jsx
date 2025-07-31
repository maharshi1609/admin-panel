import { useState } from 'react';
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users"; 
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <div className="flex h-screen">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div className="flex-1 flex flex-col">
              <Navbar onToggleSidebar={toggleSidebar} />
              <main className="p-4 bg-gray-100 flex-1 overflow-y-auto">
                <Dashboard />
              </main>
            </div>
          </div>
        }
      />

      <Route
        path="/users"
        element={
          <div className="flex h-screen">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div className="flex-1 flex flex-col">
              <Navbar onToggleSidebar={toggleSidebar} />
              <main className="p-4 bg-gray-100 flex-1 overflow-y-auto">
                <Users /> 
              </main>
            </div>
          </div>
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;