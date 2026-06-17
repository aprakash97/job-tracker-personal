import { Navigate, Outlet } from 'react-router'

export function PrivateRoute() {
  const token = localStorage.getItem('loggedInUser')

  return token ? <Outlet /> : <Navigate to="/" />
}
