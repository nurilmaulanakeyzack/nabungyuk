'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [authError, setAuthError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email wajib diisi';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid';
    }
    if (!formData.password.trim()) {
      newErrors.password = 'Password wajib diisi';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    setAuthError('');

    const { loginUser, initializeStorage } = await import('@/lib/storage/localStorage');
    initializeStorage();
    const user = loginUser(formData.email, formData.password);

    if (!user) {
      setAuthError('Email atau password salah. Belum punya akun? Daftar dulu.');
      setIsLoading(false);
      return;
    }

    router.push('/dashboard');
    setIsLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => { const n = { ...prev }; delete n[name]; return n; });
    }
    if (authError) setAuthError('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {authError && (
        <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-red-50 border border-red-100 text-red-700 text-sm font-semibold">
          <span>⚠️</span>
          <span>{authError}</span>
        </div>
      )}

      <Input
        label="Email"
        type="email"
        name="email"
        placeholder="nama@email.com"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        disabled={isLoading}
        autoComplete="email"
      />

      {/* Password field */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-dark-800">Password</label>
        <div className={`flex items-center gap-2 px-4 py-3 rounded-2xl border-2 bg-bg-subtle focus-within:bg-white transition-all duration-200 ${
          errors.password
            ? 'border-red-400 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100'
            : 'border-border-light focus-within:border-yellow-brand focus-within:ring-2 focus-within:ring-yellow-brand/20'
        }`}>
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Minimal 6 karakter"
            value={formData.password}
            onChange={handleChange}
            disabled={isLoading}
            autoComplete="current-password"
            className="flex-1 min-w-0 bg-transparent text-sm font-medium text-dark-800 placeholder:text-text-tertiary outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            disabled={isLoading}
            className="p-1 rounded-lg text-text-tertiary hover:text-dark-800 transition-colors"
            aria-label="Toggle password visibility"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        {errors.password && (
          <p className="text-xs font-semibold text-red-500 flex items-center gap-1">
            <span>⚠</span> {errors.password}
          </p>
        )}
      </div>

      {/* Remember me */}
      <label className="flex items-center gap-3 cursor-pointer select-none group">
        <div className="relative">
          <input
            type="checkbox"
            id="rememberMe"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={handleChange}
            disabled={isLoading}
            className="sr-only"
          />
          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
            formData.rememberMe ? 'border-yellow-brand' : 'border-border-medium group-hover:border-yellow-brand'
          }`}
            style={formData.rememberMe ? { background: 'linear-gradient(135deg, #F5C518, #FFE55A)' } : {}}>
            {formData.rememberMe && <span className="text-dark-800 text-xs font-black">✓</span>}
          </div>
        </div>
        <span className="text-sm font-medium text-text-secondary">Ingat saya</span>
      </label>

      <Button type="submit" fullWidth isLoading={isLoading} size="lg">
        Masuk →
      </Button>

      <p className="text-center text-text-secondary text-sm">
        Belum punya akun?{' '}
        <Link href="/register" className="font-bold text-dark-800 hover:text-yellow-brand transition-colors">
          Daftar di sini
        </Link>
      </p>
    </form>
  );
}
