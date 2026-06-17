import Dashboard from '../pages/Dashboard/Dashboard'
import { Route, Routes } from 'react-router'
import { PrivateRoute } from './PrivateRoute'
import Profile from '../pages/Profile/Profile'
import Authentication from '../pages/Auth/Authentication'

const AppRoutes = () => {
  return (
    <Routes>
      <Route index element={<Authentication />} />

      <Route element={<PrivateRoute />}>
        <Route path="/home" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
