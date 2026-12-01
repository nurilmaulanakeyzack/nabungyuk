'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

function PasswordField({
  name,
  label,
  placeholder,
  value,
  onChange,
  error,
  disabled,
  autoComplete,
}: {
  name: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled: boolean;
  autoComplete?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-dark-800">{label}</label>
      <div className={`flex items-center gap-2 px-4 py-3 rounded-2xl border-2 bg-bg-subtle focus-within:bg-white transition-all duration-200 ${
        error
          ? 'border-red-400 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100'
          : 'border-border-light focus-within:border-yellow-brand focus-within:ring-2 focus-within:ring-yellow-brand/20'
      }`}>
        <input
          type={show ? 'text' : 'password'}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          autoComplete={autoComplete}
          className="flex-1 min-w-0 bg-transparent text-sm font-medium text-dark-800 placeholder:text-text-tertiary outline-none"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          disabled={disabled}
          className="p-1 rounded-lg text-text-tertiary hover:text-dark-800 transition-colors"
          aria-label="Toggle password visibility"
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      {error && (
        <p className="text-xs font-semibold text-red-500 flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );
}

export default function RegisterForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [authError, setAuthError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Nama lengkap wajib diisi';
    else if (formData.fullName.trim().length < 3) newErrors.fullName = 'Nama minimal 3 karakter';
    if (!formData.email.trim()) newErrors.email = 'Email wajib diisi';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Format email tidak valid';
    if (!formData.password.trim()) newErrors.password = 'Password wajib diisi';
    else if (formData.password.length < 6) newErrors.password = 'Password minimal 6 karakter';
    if (!formData.confirmPassword.trim()) newErrors.confirmPassword = 'Konfirmasi password wajib diisi';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Password tidak cocok';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    setAuthError('');

    const { registerUser, initializeStorage } = await import('@/lib/storage/localStorage');
    initializeStorage();
    const user = registerUser(formData.email, formData.password, formData.fullName);

    if (!user) {
      setAuthError('Email sudah terdaftar. Silakan gunakan email lain atau login.');
      setIsLoading(false);
      return;
    }

    setSuccessMessage('Akun berhasil dibuat! Mengalihkan ke halaman login...');
    await new Promise((resolve) => setTimeout(resolve, 1200));
    router.push('/login');
    setIsLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => { const n = { ...prev }; delete n[name]; return n; });
      setAuthError('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {authError && (
        <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-red-50 border border-red-100 text-red-700 text-sm font-semibold">
          <span>⚠️</span>
          <span>{authError}</span>
        </div>
      )}
      {successMessage && (
        <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-green-50 border border-green-100 text-green-700 text-sm font-semibold">
          <span>✅</span>
          <span>{successMessage}</span>
        </div>
      )}

      <Input
        label="Nama Lengkap"
        type="text"
        name="fullName"
        placeholder="Nama kamu"
        value={formData.fullName}
        onChange={handleChange}
        error={errors.fullName}
        disabled={isLoading}
        autoComplete="name"
      />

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

      <PasswordField
        name="password"
        label="Password"
        placeholder="Minimal 6 karakter"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        disabled={isLoading}
        autoComplete="new-password"
      />

      <PasswordField
        name="confirmPassword"
        label="Konfirmasi Password"
        placeholder="Ketik ulang password kamu"
        value={formData.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        disabled={isLoading}
        autoComplete="new-password"
      />

      <Button type="submit" fullWidth isLoading={isLoading} size="lg">
        Daftar Sekarang →
      </Button>

      <p className="text-center text-text-secondary text-sm">
        Sudah punya akun?{' '}
        <Link href="/login" className="font-bold text-dark-800 hover:text-yellow-brand transition-colors">
          Masuk di sini
        </Link>
      </p>
    </form>
  );
}
