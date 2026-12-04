import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Landing from './pages/Landing'

function Soon() {
  return <div className="container-app py-24"><h1 className="text-section">Coming next</h1></div>
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Landing />} />
        <Route path="*" element={<Soon />} />
      </Route>
    </Routes>
  )
}
