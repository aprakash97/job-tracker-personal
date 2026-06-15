import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { authService } from '../service'

export interface AuthState {
  token: string | null

  // Actions
  loginUser: (email: string, password: string) => void
}

export const useAuthStore = create<AuthState>()(
  devtools(
    (set) => ({
      token: null,

      loginUser: async (email, password) => {
        const loginRes = await authService.loginUser(email, password)

        set({
          token: loginRes.data.token
        })
        localStorage.setItem('loggedInUser', loginRes.data.token)
      }
    }),
    { name: 'job-tracker-auth-69' }
  )
)
