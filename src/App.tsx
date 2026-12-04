import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Onboard from './pages/Onboard'
import Building from './pages/Building'
import Course from './pages/Course'
import Dashboard from './pages/Dashboard'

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
        <Route path="*" element={<Soon />} />
      </Route>
    </Routes>
  )
}
