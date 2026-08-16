import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate('/admin/dashboard', { replace: true })
    })
  }, [navigate])

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) {
      setError('Incorrect email or password.')
      return
    }
    navigate('/admin/dashboard')
  }

  async function handleReset() {
    if (!email) {
      setError('Enter your email above first, then click "Forgot Password".')
      return
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    setError(error ? error.message : 'Password reset email sent — check your inbox.')
  }

  return (
    <div className="min-h-screen bg-void-black flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-10">
          <img src="/assets/images/void-logo.png" alt="VOID.CAFE" className="h-12 w-auto mb-4" />
          <p className="text-xs tracking-widest2 uppercase text-void-gold">Owner Login</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <label className="flex flex-col gap-2">
            <span className="text-xs tracking-widest2 uppercase text-void-gray">Email</span>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-void"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs tracking-widest2 uppercase text-void-gray">Password</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-void"
            />
          </label>

          {error && <p className="text-sm text-void-gold">{error}</p>}

          <button type="submit" disabled={loading} className="btn-gold disabled:opacity-50">
            {loading ? 'Logging in…' : 'Login'}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-void-gray hover:text-void-white transition-colors text-center"
          >
            Forgot Password
          </button>
        </form>
      </div>
    </div>
  )
}
