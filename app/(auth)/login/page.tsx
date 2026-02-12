import { Suspense } from "react"
import { LoginForm } from "./login-form"

function LoginFallback() {
  return (
    <div className="mb-6 text-center">
      <h1 className="text-xl font-semibold text-card-foreground">Modulara</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Inicia sesión en tu cuenta
      </p>
      <div className="mt-4 h-10 animate-pulse rounded-xl bg-muted" />
      <div className="mt-4 h-10 animate-pulse rounded-xl bg-muted" />
      <div className="mt-4 h-10 animate-pulse rounded-xl bg-muted" />
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  )
}
