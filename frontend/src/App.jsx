import { Navigate, Route, Routes } from 'react-router'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AdminRegister from './pages/AdminRegister'
import UserManagement from './pages/UserManagement'
import StaffLogin from './pages/StaffLogin'
import StaffDashboard from './pages/StaffDashboard'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin-login" replace />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/admin-register" element={<AdminRegister />} />
      <Route path="/user-management" element={<UserManagement />} />
      <Route path="/staff-login" element={<StaffLogin />} />
      <Route path="/staff-dashboard" element={<StaffDashboard />} />
    </Routes>
  )
}

export default App