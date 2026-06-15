import Dashboard from '@/pages/Dashboard/Dashboard'
import { Login } from '@/pages/Login/Login'
import { Route, Routes } from 'react-router'
import { PrivateRoute } from './PrivateRoute'

const AppRoutes = () => {
  return (
    <Routes>
      <Route index element={<Login />} />

      <Route
        path="/home"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
    </Routes>
  )
}

export default AppRoutes
