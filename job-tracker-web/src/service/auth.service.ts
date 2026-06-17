import { axiosPublicInstance } from '.'

const loginUser = (email: string, password: string) => {
  return axiosPublicInstance.post('/api/auth/login', {
    email: email,
    password: password
  })
}

const signUpUser = (
  firstName: string,
  lastName: string,
  email: string,
  password: string
) => {
  return axiosPublicInstance.post('/api/auth/register', {
    firstName,
    lastName,
    email,
    password
  })
}

export const authService = {
  loginUser,
  signUpUser
}
