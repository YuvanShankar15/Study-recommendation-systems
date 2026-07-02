import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { TimetableProvider } from "./context/TimetableContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import TimetableAnalyzer from "./pages/TimetableAnalyzer";
import Subjects from "./pages/Subjects";
import Resources from "./pages/Resources";
import Analytics from "./pages/Analytics";
import StudyPlanner from "./pages/StudyPlanner";
import AIChatAssistant from "./pages/AIChatAssistant";
import DashboardLayout from "./components/layout/DashboardLayout";

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TimetableProvider>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Authenticated Dashboard Routes */}
            <Route 
              path="/dashboard" 
              element={<ProtectedRoute><DashboardLayout><Dashboard /></DashboardLayout></ProtectedRoute>} 
            />
            <Route 
              path="/timetable" 
              element={<ProtectedRoute><DashboardLayout><TimetableAnalyzer /></DashboardLayout></ProtectedRoute>} 
            />
            <Route 
              path="/subjects" 
              element={<ProtectedRoute><DashboardLayout><Subjects /></DashboardLayout></ProtectedRoute>} 
            />
            <Route 
              path="/resources" 
              element={<ProtectedRoute><DashboardLayout><Resources /></DashboardLayout></ProtectedRoute>} 
            />
            <Route 
              path="/planner" 
              element={<ProtectedRoute><DashboardLayout><StudyPlanner /></DashboardLayout></ProtectedRoute>} 
            />
            <Route 
              path="/analytics" 
              element={<ProtectedRoute><DashboardLayout><Analytics /></DashboardLayout></ProtectedRoute>} 
            />
            <Route 
              path="/chat" 
              element={<ProtectedRoute><DashboardLayout><AIChatAssistant /></DashboardLayout></ProtectedRoute>} 
            />
          </Routes>
        </TimetableProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
