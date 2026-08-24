'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError('')
    const data = new FormData(event.currentTarget)
    const result = mode === 'sign-up' ? await authClient.signUp.email({ name: String(data.get('name')), email: String(data.get('email')), password: String(data.get('password')) }) : await authClient.signIn.email({ email: String(data.get('email')), password: String(data.get('password')) })
    if (result.error) setError('Unable to authenticate. Check your details and try again.')
    else { router.push('/'); router.refresh() }
    setPending(false)
  }
  return <form onSubmit={submit} className="mx-auto flex w-full max-w-sm flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm"><div><h1 className="font-serif text-3xl font-bold">{mode === 'sign-up' ? 'Join BeatBox' : 'Welcome back'}</h1><p className="mt-1 font-sans text-sm text-muted-foreground">{mode === 'sign-up' ? 'Create your free account.' : 'Sign in to keep listening.'}</p></div>{mode === 'sign-up' && <input name="name" required placeholder="Your name" className="rounded-xl border border-input bg-background px-4 py-3 font-sans outline-none" /> }<input name="email" type="email" required placeholder="Email address" className="rounded-xl border border-input bg-background px-4 py-3 font-sans outline-none" /><input name="password" type="password" minLength={8} required placeholder="Password" className="rounded-xl border border-input bg-background px-4 py-3 font-sans outline-none" />{error && <p role="alert" className="font-sans text-sm text-destructive">{error}</p>}<button disabled={pending} className="rounded-xl bg-primary px-4 py-3 font-sans font-semibold text-primary-foreground disabled:opacity-60">{pending ? 'Please wait...' : mode === 'sign-up' ? 'Create account' : 'Sign in'}</button></form>
}
