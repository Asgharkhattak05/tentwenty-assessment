import LoginForm from '@/components/LoginForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign in — ticktock',
}

export default function LoginPage() {
  return (
    <main className="min-h-screen flex">
      <div className="
        flex flex-col justify-center
        w-full px-6
        sm:px-12
        md:w-1/2 md:px-10
        lg:px-16
        xl:px-20
      ">
        <div className="w-full max-w-md  mx-auto">
          <LoginForm />
        </div>
      </div>


      <div className="
        hidden md:flex
        md:w-1/2
        bg-[#1C64F2]
        flex-col justify-center
        px-12 lg:px-16 xl:px-24
      ">
        <div className="max-w-md">
          <h2 className="
            text-4xl lg:text-5xl
            font-bold text-white
            mb-6 tracking-tight
          ">
            ticktock
          </h2>
          <p className="
            text-blue-100
            text-sm lg:text-base
            leading-relaxed
          ">
            Introducing ticktock, our cutting-edge timesheet web application
            designed to revolutionize how you manage employee work hours. With
            ticktock, you can effortlessly track and monitor employee attendance
            and productivity from anywhere, anytime, using any
            internet-connected device.
          </p>
        </div>
      </div>

    </main>
  )
}