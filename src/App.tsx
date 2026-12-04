import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Onboard from './pages/Onboard'
import Building from './pages/Building'
import Course from './pages/Course'
import Dashboard from './pages/Dashboard'
import Exam from './pages/Exam'
import Certificate from './pages/Certificate'
import Verify from './pages/Verify'
import Business from './pages/Business'

function Soon() {
  return <div className="container-app py-24"><h1 className="text-section">Coming next</h1></div>
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Landing />} />
        <Route path="login" element={<Login />} />
        <Route path="onboard" element={<Onboard />} />
        <Route path="building" element={<Building />} />
        <Route path="course" element={<Course />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="exam" element={<Exam />} />
        <Route path="certificate" element={<Certificate />} />
        <Route path="verify/:id" element={<Verify />} />
        <Route path="business" element={<Business />} />
        <Route path="*" element={<Soon />} />
      </Route>
    </Routes>
  )
}
