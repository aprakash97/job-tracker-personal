import { axiosPublicInstance } from '.'

const loginUser = (email: string, password: string) => {
  return axiosPublicInstance.post('/api/auth/login', {
    email: email,
    password: password
  })
}

export const authService = {
  loginUser
}
