import { AuthTitle } from "@/components/atoms/AuthTitle/AuthTitle"
import { AuthFooter } from "@/components/molecules/AuthFooter/AuthFooter"
import { RegisterForm } from "./RegisterForm"

export function RegisterCard() {
  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
      <div className="space-y-6">
        <AuthTitle
          title="Create your workspace"
          description="Join the editorial approach to task management."
        />
        <RegisterForm />
        <AuthFooter />
      </div>
    </div>
  )
}