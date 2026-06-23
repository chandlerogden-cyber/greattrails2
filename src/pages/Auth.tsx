import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { supabase } from '../lib/supabase'

type Tab = 'login' | 'signup'

export default function Auth() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const handleSubmit = async () => {
    setError(null)
    setMessage(null)

    if (!email || !password) {
      setError('Please enter your email and password.')
      return
    }
    if (tab === 'signup' && !fullName) {
      setError('Please enter your name.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)

    try {
      if (tab === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
        if (error) {
          if (error.message.includes('Invalid login')) {
            throw new Error('Incorrect email or password. Please try again.')
          }
          throw error
        }
        navigate('/')
      } else {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: fullName.trim() } },
        })
        if (error) throw error
        setMessage('Account created! Check your email to confirm, then log in.')
        setTab('login')
        setPassword('')
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = async () => {
    if (!email) {
      setError('Enter your email address above first.')
      return
    }
    setLoading(true)
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: window.location.origin,
    })
    setLoading(false)
    if (error) setError(error.message)
    else setMessage('Password reset email sent — check your inbox.')
  }

  return (
    <div className="flex flex-col min-h-dvh bg-turf-800">
      {/* Header */}
      <div className="flex flex-col items-center justify-center pt-14 pb-8 px-6">
        <img
          src="https://greattrailgc.com/wp-content/uploads/2026/03/Great-Trail-Golf-Course-no-Ring-WHITE-Background-for-Website.png"
          alt="Great Trail Golf Course"
          className="w-40 object-contain mb-4"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none'
          }}
        />
        <p className="text-turf-300 text-sm">Minerva, Ohio</p>
      </div>

      {/* White card */}
      <div className="flex-1 bg-cream-100 rounded-t-3xl px-5 pt-6 pb-10">
        {/* Tab switcher */}
        <div className="flex bg-cream-200 rounded-2xl p-1 mb-5">
          {(['login', 'signup'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setError(null); setMessage(null) }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
                ${tab === t ? 'bg-white text-turf-800 shadow-card' : 'text-turf-500'}`}
            >
              {t === 'login' ? 'Log In' : 'Sign Up'}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {tab === 'signup' && (
            <div>
              <label className="text-xs font-semibold text-turf-600 uppercase tracking-wide block mb-1">Full Name</label>
              <input
                className="gt-input"
                type="text"
                placeholder="Jane Smith"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
              />
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-turf-600 uppercase tracking-wide block mb-1">Email</label>
            <input
              className="gt-input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              inputMode="email"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-turf-600 uppercase tracking-wide block mb-1">Password</label>
            <div className="relative">
              <input
                className="gt-input pr-12"
                type={showPass ? 'text' : 'password'}
                placeholder={tab === 'signup' ? 'At least 6 characters' : '••••••••'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-turf-400 active:text-turf-700 p-1"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-4 text-sm text-red-700 bg-red-50 border border-red-100 rounded-xl p-3">
            {error}
          </div>
        )}
        {message && (
          <div className="mt-4 text-sm text-turf-700 bg-turf-50 border border-turf-100 rounded-xl p-3">
            {message}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="btn-primary w-full mt-5"
        >
          {loading
            ? <Loader2 size={18} className="animate-spin" />
            : tab === 'login' ? 'Log In' : 'Create Account'
          }
        </button>

        {tab === 'login' && (
          <button
            onClick={handleForgotPassword}
            disabled={loading}
            className="w-full mt-3 text-turf-500 text-sm text-center py-2 active:opacity-60"
          >
            Forgot password?
          </button>
        )}

        <p className="text-center text-turf-400 text-xs mt-6">
          By continuing you agree to our{' '}
          <a href="https://greattrailgc.com/terms/" target="_blank" rel="noopener noreferrer"
            className="underline text-turf-600">Terms of Use</a>
        </p>
      </div>
    </div>
  )
}
