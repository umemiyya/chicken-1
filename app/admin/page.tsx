'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/context/auth-context'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Upload, Users, Settings, BarChart3, AlertCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function AdminPage() {
  const router = useRouter()
  const { isLoggedIn, user } = useAuth()
  const [isAuthorized, setIsAuthorized] = useState(false)

  // Check if admin
  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/login')
    } else if (user?.role !== 'admin') {
      router.push('/deteksi')
    } else {
      setIsAuthorized(true)
    }
  }, [isLoggedIn, user, router])

  if (!isAuthorized) {
    return null
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground text-lg">
              Kelola model AI, dataset, dan konfigurasi sistem
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Total Deteksi</p>
                  <p className="text-3xl font-bold text-foreground">1,234</p>
                </div>
                <div className="text-4xl opacity-20">📊</div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Pengguna Aktif</p>
                  <p className="text-3xl font-bold text-foreground">45</p>
                </div>
                <div className="text-4xl opacity-20">👥</div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Model Accuracy</p>
                  <p className="text-3xl font-bold text-foreground">94.2%</p>
                </div>
                <div className="text-4xl opacity-20">🎯</div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Dataset Images</p>
                  <p className="text-3xl font-bold text-foreground">5,678</p>
                </div>
                <div className="text-4xl opacity-20">📸</div>
              </div>
            </div>
          </div>

          {/* Admin Features */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Dataset Management */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Upload className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Upload Dataset</h3>
                    <p className="text-muted-foreground text-sm">Tambah training data baru</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Upload Batch Dataset
                  </label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <div className="text-4xl mb-2">📁</div>
                    <p className="text-sm text-muted-foreground">
                      Drag & drop atau klik untuk memilih folder dataset
                    </p>
                  </div>
                </div>
                <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors font-medium">
                  Upload Dataset
                </button>
              </div>
            </div>

            {/* Model Training */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <BarChart3 className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Training Model</h3>
                    <p className="text-muted-foreground text-sm">Train model dengan dataset baru</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Pilih Konfigurasi
                  </label>
                  <select className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground">
                    <option>YOLOv12 - High Accuracy</option>
                    <option>YOLOv12 - Balanced</option>
                    <option>YOLOv12 - Fast</option>
                  </select>
                </div>
                <button className="w-full bg-accent text-accent-foreground py-2 rounded-lg hover:bg-accent/90 transition-colors font-medium">
                  Mulai Training
                </button>
              </div>
            </div>

            {/* User Management */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="bg-secondary p-3 rounded-lg">
                    <Users className="text-foreground" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Manajemen Pengguna</h3>
                    <p className="text-muted-foreground text-sm">Kelola akun pengguna</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium text-foreground text-sm">user@example.com</p>
                    <p className="text-xs text-muted-foreground">Regular User</p>
                  </div>
                  <button className="text-xs px-3 py-1 bg-secondary hover:bg-secondary/80 rounded transition-colors">
                    Edit
                  </button>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium text-foreground text-sm">admin@example.com</p>
                    <p className="text-xs text-accent">Administrator</p>
                  </div>
                  <button className="text-xs px-3 py-1 bg-secondary hover:bg-secondary/80 rounded transition-colors">
                    Edit
                  </button>
                </div>
              </div>
              <button className="w-full bg-secondary text-foreground py-2 rounded-lg hover:bg-secondary/80 transition-colors font-medium text-sm">
                Tambah Pengguna Baru
              </button>
            </div>

            {/* System Settings */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="bg-muted p-3 rounded-lg">
                    <Settings className="text-foreground" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Pengaturan Sistem</h3>
                    <p className="text-muted-foreground text-sm">Konfigurasi aplikasi</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="text-sm text-foreground">Confidence Threshold</span>
                  <input type="range" min="0" max="100" defaultValue="80" className="w-24" />
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="text-sm text-foreground">Max Upload Size (MB)</span>
                  <input type="number" defaultValue="100" className="w-20 px-2 py-1 bg-background border border-border rounded text-foreground" />
                </div>
                <button className="w-full bg-secondary text-foreground py-2 rounded-lg hover:bg-secondary/80 transition-colors font-medium text-sm">
                  Simpan Pengaturan
                </button>
              </div>
            </div>
          </div>

          {/* Alert */}
          <div className="bg-accent/10 border border-accent rounded-xl p-6 flex items-start gap-4">
            <AlertCircle className="text-accent flex-shrink-0 mt-1" size={20} />
            <div>
              <h4 className="font-bold text-foreground mb-1">Info Demo</h4>
              <p className="text-sm text-muted-foreground">
                Ini adalah dashboard admin demo. Semua fitur hanya untuk tampilan UI. Untuk fitur sebenarnya, diperlukan backend development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
