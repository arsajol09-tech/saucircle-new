import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { Empty, MenuPage } from './pages/Placeholder'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Empty title="Campus" note="The batch feed will appear here in Phase 3." />} />
        <Route path="connect" element={<Empty title="Connect" note="Messages arrive in Phase 4." />} />
        <Route path="research" element={<Empty title="Research" note="Search and directory arrive in a later phase." />} />
        <Route path="profile" element={<Empty title="Profile" note="Profiles arrive in Phase 2 and 3." />} />
        <Route path="updates" element={<Empty title="Updates" note="No updates yet." />} />
        <Route path="compose/post" element={<Empty title="What's Happening" note="The composer arrives in Phase 3." />} />
        <Route path="compose/shoutout" element={<Empty title="ShoutOUT" note="The composer arrives in Phase 3." />} />
        <Route path="m/:slug" element={<MenuPage />} />
        <Route path="*" element={<Empty title="Page not found" note="Check the address or go back to Campus." />} />
      </Route>
    </Routes>
  )
}
