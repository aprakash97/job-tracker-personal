import { useEffect } from 'react'
import { Login } from './pages/Login/Login'
// import { useAuthStore } from './store/auth'
import { Spinner } from '../@/components/ui/spinner'

function App() {
  // const { token, loginUser } = useAuthStore()
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('loggedInUser')

      if (!token) return <Spinner className="size-8" strokeWidth={2} />
    }

    initAuth()
  }, [])
  return (
    <div className="flex justify-center h-screen">
      <Login />
    </div>
  )
}

export default App
