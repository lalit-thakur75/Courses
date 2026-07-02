import { useEffect, useState } from 'react'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import RoleProtectedRoute from './components/RoleProtectedRoute'
import AdminDashboard from './pages/AdminDashboard'
import CourseDetails from './pages/CourseDetails'
import Courses from './pages/Courses'
import Home from './pages/Home'
import Login from './pages/Login'
import MyLearning from './pages/MyLearning'
import Profile from './pages/Profile'
import Register from './pages/Register'
import StudentDashboard from './pages/StudentDashboard'

function AppLayout({ darkMode, onToggleTheme }) {
  return (
    <div className="min-h-screen bg-transparent">
      <Navbar darkMode={darkMode} onToggleTheme={onToggleTheme} />
      <main className="mx-auto min-h-[calc(100vh-176px)] max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('innovexa_lms_theme') === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('innovexa_lms_theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <Routes>
      <Route element={<AppLayout darkMode={darkMode} onToggleTheme={() => setDarkMode((current) => !current)} />}>
        <Route element={<Home />} path="/" />
        <Route element={<Login />} path="/login" />
        <Route element={<Register />} path="/register" />
        <Route element={<Courses />} path="/courses" />
        <Route element={<CourseDetails />} path="/courses/:courseId" />

        <Route element={<ProtectedRoute />}>
          <Route element={<Profile />} path="/profile" />
          <Route element={<MyLearning />} path="/my-learning" />

          <Route element={<RoleProtectedRoute allowedRoles={['student']} />}>
            <Route element={<StudentDashboard />} path="/student/dashboard" />
          </Route>

          <Route element={<RoleProtectedRoute allowedRoles={['admin', 'instructor']} />}>
            <Route element={<AdminDashboard />} path="/admin/dashboard" />
          </Route>
        </Route>

        <Route element={<Navigate replace to="/" />} path="*" />
      </Route>
    </Routes>
  )
}

export default App
