import { Route, Routes } from 'react-router-dom'

function Placeholder() {
  return <main className="p-8">Sekho · শেখো — scaffold</main>
}

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<Placeholder />} />
    </Routes>
  )
}
