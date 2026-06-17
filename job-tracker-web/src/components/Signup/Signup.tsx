import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, type SubmitHandler } from 'react-hook-form'
import z from 'zod'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '../../../@/components/ui/card'
import { Button } from '../../../@/components/ui/button'
import { Label } from '../../../@/components/ui/label'
import { Input } from '../../../@/components/ui/input'
import { useState } from 'react'
import { Eye, EyeClosed } from 'lucide-react'
import { useAuthStore } from '../../store/auth.ts'
import { useNavigate } from 'react-router'

const schema = z
  .object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.email(),
    password: z.string().nonempty().min(8),
    confirmPassword: z.string().nonempty().min(8)
  })
  .refine(
    (values) => {
      return values.password === values.confirmPassword
    },
    {
      message: `Passwords Don't Match`,
      path: ['confirmPassword']
    }
  )

type FormFields = z.infer<typeof schema>

const Signup = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError
  } = useForm<FormFields>({
    resolver: zodResolver(schema)
  })

  const signUpState = useAuthStore()
  const navigate = useNavigate()

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    const result = await signUpState.signUpUser(
      data.firstName,
      data.password,
      data.email,
      data.password
    )

    if (!result.ok) {
      setError('root', {
        message: result.message
      })
    } else {
      navigate('/home')
    }
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Create your account</CardTitle>
        <CardDescription>
          Enter your details and create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" type="text" {...register('firstName')} />
              {errors.firstName && (
                <div className="text-left text-red-500">
                  {errors.firstName.message}
                </div>
              )}
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" type="text" {...register('lastName')} />
              {errors.lastName && (
                <div className="text-left text-red-500">
                  {errors.lastName.message}
                </div>
              )}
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
            <Label htmlFor="password">Password</Label>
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
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              {...register('confirmPassword')}
              endIcon={
                <button
                  type="button"
                  title={
                    !showConfirmPassword ? 'Show Password' : 'Hide Password'
                  }
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {!showConfirmPassword ? (
                    <Eye className="cursor-pointer absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  ) : (
                    <EyeClosed className="cursor-pointer absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  )}
                </button>
              }
            />
            {errors.confirmPassword && (
              <div className="text-red-500 text-left">
                {errors.confirmPassword.message}
              </div>
            )}
            <Button disabled={isSubmitting} type="submit" className="w-full">
              {isSubmitting ? 'Loading...' : 'Sigup'}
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

export default Signup
