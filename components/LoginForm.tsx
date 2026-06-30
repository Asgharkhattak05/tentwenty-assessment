'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { signIn, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { LoginFormData } from '@/types'

const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().default(false),
})

export default function LoginForm() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (status === 'authenticated') {
      router.replace('/timesheets')
    }
  }, [status, router])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  })

  useEffect(() => {
    if (typeof window === 'undefined') return

    const remembered = localStorage.getItem('rememberMe') === 'true'
    const rememberedEmail = localStorage.getItem('rememberedEmail') ?? ''

    if (remembered && rememberedEmail) {
      reset({ email: rememberedEmail, password: '', rememberMe: true })
    }
  }, [reset])


  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)

    try {
      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false,
      })

      if (result?.error) {
        toast.error('Invalid email or password')
        return
      }

      if (typeof window !== 'undefined') {
        if (data.rememberMe) {
          localStorage.setItem('rememberMe', 'true')
          localStorage.setItem('rememberedEmail', data.email)
        } else {
          localStorage.removeItem('rememberMe')
          localStorage.removeItem('rememberedEmail')
        }
      }

      toast.success('Welcome back!')
      router.push('/timesheets')
      router.refresh()
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 w-full"
      noValidate
    >
      {/* Title */}
      <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>

      {/* Email */}
      <Input
        label="Email"
        type="email"
        placeholder="name@example.com"
        error={errors.email?.message}
        {...register('email')}
      />

      {/* Password */}
      <Input
        label="Password"
        type="password"
        placeholder="••••••••••"
        error={errors.password?.message}
        {...register('password')}
      />

      {/* Remember me */}
      <label className="flex items-center gap-2 cursor-pointer w-fit">
        <input
          type="checkbox"
          {...register('rememberMe')}
          className="w-4 h-4 rounded border-gray-300 accent-blue-600 cursor-pointer"
        />
        <span className="text-sm text-gray-600">Remember me</span>
      </label>

      {/* Submit */}
      <Button
        type="submit"
        isLoading={isLoading}
        className="w-full py-2.5"
      >
        Sign in
      </Button>
    </form>
  )
}