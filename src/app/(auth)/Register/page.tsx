import { Logo } from "@/components/atoms/logo"
import { RegisterCard } from "@/components/organisms/Auth/register-card"

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#F7F8FC]">
      <div className="p-6">
        <Logo />
      </div>

      <div className="flex min-h-[calc(100vh-72px)] items-center justify-center px-4 py-10">
        <RegisterCard />
      </div>
    </main>
  )
}