import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { authService } from '../service'
import axios from 'axios'

type AuthResult = { ok: true } | { ok: false; message: string }
export interface AuthState {
  token: string | null

  // Actions
  loginUser: (email: string, password: string) => Promise<AuthResult>
  signUpUser: (
    firstName: string,
    lastName: string,
    email: string,
    password: string
  ) => Promise<AuthResult>
}

export const useAuthStore = create<AuthState>()(
  devtools(
    (set) => ({
      token: null,

      loginUser: async (email, password) => {
        try {
          const loginRes = await authService.loginUser(email, password)

          set({
            token: loginRes.data.token
          })
          localStorage.setItem('loggedInUser', loginRes.data.token)
          return { ok: true }
        } catch (error) {
          if (axios.isAxiosError(error)) {
            return {
              ok: false,
              message: error.response?.data?.error ?? 'Login failed'
            }
          }

          return {
            ok: false,
            message: 'Unexpected error'
          }
        }
      },
      signUpUser: async (firstName, lastName, email, password) => {
        try {
          const signUpResult = await authService.signUpUser(
            firstName,
            lastName,
            email,
            password
          )

          set({
            token: signUpResult.data.token
          })
          localStorage.setItem('loggedInUser', signUpResult.data.token)
          return { ok: true }
        } catch (error) {
          if (axios.isAxiosError(error)) {
            return {
              ok: false,
              message: error.response?.data?.error ?? 'Signup failed'
            }
          }

          return {
            ok: false,
            message: 'Unexpected error'
          }
        }
      }
    }),
    { name: 'job-tracker-auth-69' }
  )
)
