import { useState } from 'react'
import { Button } from '../../../@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '../../../@/components/ui/card'
import { Input } from '../../../@/components/ui/input'
import { Label } from '../../../@/components/ui/label'
import { Eye, EyeClosed } from 'lucide-react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuthStore } from '../../store/auth.ts'
import { redirect } from 'react-router'

const schema = z.object({
  email: z.email(),
  password: z.string().nonempty().min(8)
})

type FormFields = z.infer<typeof schema>

export function Login() {
  const [showPassword, setShowPassword] = useState<boolean>(false)

  const loginState = useAuthStore()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError
  } = useForm<FormFields>({
    resolver: zodResolver(schema)
  })

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    try {
      loginState.loginUser(data.email, data.password)
      redirect('/home')
    } catch (e) {
      console.error('Form submission error', e)
      setError('root', {
        message: 'This email is already taken'
      })
    }
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
        <CardAction>
          <Button variant="link">Sign Up</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                {...register('email')}
              />
              {errors.email && (
                <div className="text-left text-red-500">
                  {errors.email.message}
                </div>
              )}
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                {...register('password')}
                endIcon={
                  <button
                    type="button"
                    title={!showPassword ? 'Show Password' : 'Hide Password'}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {!showPassword ? (
                      <Eye className="cursor-pointer absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    ) : (
                      <EyeClosed className="cursor-pointer absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    )}
                  </button>
                }
              />
              {errors.password && (
                <div className="text-red-500 text-left">
                  {errors.password.message}
                </div>
              )}
            </div>
            <Button disabled={isSubmitting} type="submit" className="w-full">
              {isSubmitting ? 'Loading...' : 'Login'}
            </Button>
            {errors.root && (
              <div className=" text-red-500">{errors.root.message}</div>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
