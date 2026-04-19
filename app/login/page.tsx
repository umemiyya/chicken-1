'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useAuth } from '@/app/context/auth-context'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Eye, EyeOff, Mail, Lock } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const { login, isLoggedIn, user } = useAuth()
  const router = useRouter()

  // Redirect jika sudah login
  useEffect(() => {
    if (isLoggedIn && user) {
      if (user.role === 'admin') {
        router.push('/admin')
      } else {
        router.push('/deteksi')
      }
    }
  }, [isLoggedIn, user, router])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    const result = login(email, password)
    
    if (result.success) {
      setEmail('')
      setPassword('')
      // Redirect akan otomatis via useEffect
    } else {
      setError(result.message || 'Login gagal')
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          {/* Login Card */}
          <div className="bg-card border border-border rounded-2xl p-8 shadow-lg">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-xl mb-4">
                <Mail className="text-primary-foreground" size={32} />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Selamat Datang</h1>
              <p className="text-muted-foreground">
                Masuk ke akun AyamAI Anda
              </p>
            </div>

            {/* Error Display */}
            {error && (
              <div className="bg-destructive/10 border border-destructive rounded-lg p-3 mb-4">
                <p className="text-destructive text-sm">{error}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Email
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    <Mail size={20} />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@example.com"
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    <Lock size={20} />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-12 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-border bg-background cursor-pointer"
                    defaultChecked
                  />
                  <span className="text-muted-foreground">Ingat saya</span>
                </label>
                {/* <a href="#" className="text-primary hover:text-primary/80 font-medium transition-colors">
                  Lupa password?
                </a> */}
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    Memproses...
                  </>
                ) : (
                  'Masuk'
                )}
              </button>
            </form>

            {/* Divider */}
            {/* <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-card text-muted-foreground">atau</span>
              </div>
            </div> */}

            {/* Social Login Buttons */}
            {/* <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                className="py-3 px-4 border border-border rounded-lg hover:bg-secondary transition-colors font-medium text-foreground"
              >
                Google
              </button>
              <button
                type="button"
                className="py-3 px-4 border border-border rounded-lg hover:bg-secondary transition-colors font-medium text-foreground"
              >
                GitHub
              </button>
            </div>

            {/* Sign Up Link */}
            {/* <p className="text-center text-muted-foreground mt-6">
              Belum punya akun?{' '}
              <a href="#" className="text-primary hover:text-primary/80 font-bold transition-colors">
                Daftar sekarang
              </a>
            </p> */}
          </div>

          {/* Demo Credentials */}
          {/* <div className="mt-6 space-y-3">
            <div className="p-4 bg-secondary/50 rounded-lg border border-border">
              <p className="text-sm font-bold text-foreground mb-2">Demo Akun User:</p>
              <p className="text-xs text-muted-foreground font-mono">Email: user@example.com</p>
              <p className="text-xs text-muted-foreground font-mono">Password: password123</p>
            </div>
            <div className="p-4 bg-accent/10 rounded-lg border border-accent">
              <p className="text-sm font-bold text-foreground mb-2">Demo Akun Admin:</p>
              <p className="text-xs text-muted-foreground font-mono">Email: admin@example.com</p>
              <p className="text-xs text-muted-foreground font-mono">Password: admin123</p>
            </div>
          </div> */}
        </div>
      </div>

      <Footer />
    </main>
  )
}
