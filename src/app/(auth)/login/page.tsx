'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { signIn, signUp } from '@/lib/auth-client';
import { loginSchema, registerSchema } from '@/lib/validators/auth.schema';
import { Button, Input, Label } from '@/components/ui/Primitives';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === 'login') {
        const parsed = loginSchema.safeParse({ email, password });
        if (!parsed.success) {
          toast.error(parsed.error.issues[0]?.message ?? 'Input tidak valid');
          return;
        }
        const { error } = await signIn.email({
          email: parsed.data.email,
          password: parsed.data.password,
        });
        if (error) {
          toast.error(error.message ?? 'Email atau password salah');
          return;
        }
        toast.success('Berhasil masuk!');
        router.push('/admin');
        router.refresh();
      } else {
        const parsed = registerSchema.safeParse({ name, email, password });
        if (!parsed.success) {
          toast.error(parsed.error.issues[0]?.message ?? 'Input tidak valid');
          return;
        }
        const { error } = await signUp.email({
          name: parsed.data.name,
          email: parsed.data.email,
          password: parsed.data.password,
        });
        if (error) {
          toast.error(error.message ?? 'Gagal membuat akun');
          return;
        }
        toast.success('Akun berhasil dibuat!');
        router.push('/admin');
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-md mx-auto px-6 py-24 md:py-32">
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-sm">
        <h1 className="font-display text-2xl font-bold text-[var(--foreground)]">
          {mode === 'login' ? 'Masuk ke Arkavia' : 'Buat Akun Baru'}
        </h1>
        <p className="mt-2 text-sm text-[var(--muted-foreground)]">
          {mode === 'login'
            ? 'Akses dashboard pesanan dan manajemen layanan Arkavia.'
            : 'Daftar untuk mulai memantau proyek dan pesanan Anda.'}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'register' && (
            <div className="space-y-1.5">
              <Label htmlFor="auth-name">Nama Lengkap</Label>
              <Input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap"
                required
              />
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="auth-email">Email</Label>
            <Input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@bisnis.com"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="auth-password">Password</Label>
            <Input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 8 karakter"
              required
              minLength={8}
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading
              ? 'Memproses...'
              : mode === 'login'
              ? 'Masuk'
              : 'Daftar'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-[var(--muted-foreground)]">
          {mode === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?'}{' '}
          <button
            type="button"
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            className="font-semibold text-[var(--primary)] hover:underline cursor-pointer"
          >
            {mode === 'login' ? 'Daftar sekarang' : 'Masuk di sini'}
          </button>
        </div>
      </div>
    </section>
  );
}
