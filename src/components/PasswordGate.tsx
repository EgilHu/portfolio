import { useState, type FormEvent, type ReactNode } from 'react'

const PASSWORD = '000000'
const STORAGE_KEY = 'store-ai-unlocked'

export function PasswordGate({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(STORAGE_KEY) === '1',
  )
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  if (unlocked) return <>{children}</>

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (value === PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, '1')
      setUnlocked(true)
    } else {
      setError(true)
      setValue('')
    }
  }

  return (
    <div className="flex min-h-[70dvh] items-center justify-center px-6">
      <div className="w-full max-w-sm text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Confidential
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          This case study is password protected
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Enter the password to view the Store AI project.
        </p>
        <form onSubmit={handleSubmit} className="mt-8">
          <input
            type="password"
            inputMode="numeric"
            autoFocus
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              setError(false)
            }}
            placeholder="Password"
            aria-label="Password"
            className={`w-full rounded-lg border bg-background px-4 py-3 text-center text-lg tracking-[0.5em] outline-none transition-colors placeholder:tracking-normal placeholder:text-muted-foreground/60 focus:border-foreground ${
              error ? 'border-red-500' : 'border-border'
            }`}
          />
          {error && (
            <p className="mt-2 text-sm text-red-500">
              Incorrect password, please try again.
            </p>
          )}
          <button
            type="submit"
            className="mt-4 w-full rounded-lg bg-foreground py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            Unlock
          </button>
        </form>
      </div>
    </div>
  )
}
