'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  type LucideIcon,
} from 'lucide-react';

type FieldName = 'email' | 'password';
type FormErrors = Partial<Record<FieldName, string>>;

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: FieldName;
  label: string;
  icon: LucideIcon;
  error?: string;
  trailing?: React.ReactNode;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (email: string, password: string): FormErrors => {
  const errors: FormErrors = {};

  if (!email.trim()) errors.email = 'Email wajib diisi';
  else if (!EMAIL_REGEX.test(email)) errors.email = 'Format email tidak valid';

  if (!password.trim()) errors.password = 'Password wajib diisi';
  else if (password.length < 6) errors.password = 'Password minimal 6 karakter';

  return errors;
};

function Field({ name, label, icon: Icon, error, trailing, ...props }: FieldProps) {
  const errorId = `${name}-error`;

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-semibold text-gray-800">
        {label}
      </label>

      <div
        className={`group flex h-14 items-center gap-3 rounded-2xl border px-4 shadow-sm transition-all duration-300 focus-within:bg-white focus-within:ring-4 ${error
            ? 'border-red-300 bg-red-50/50 focus-within:border-red-400 focus-within:ring-red-100'
            : 'border-gray-200 bg-gray-50/80 hover:border-gray-300 focus-within:border-[#F5C518] focus-within:shadow-lg focus-within:shadow-[#F5C518]/10 focus-within:ring-[#F5C518]/15'
          }`}
      >
        <Icon
          className={`h-5 w-5 shrink-0 transition-colors ${error ? 'text-red-400' : 'text-gray-400 group-focus-within:text-[#CA8A04]'
            }`}
        />
        <input
          id={name}
          name={name}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="min-w-0 flex-1 bg-transparent text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400 disabled:cursor-not-allowed disabled:opacity-60"
          {...props}
        />
        {trailing}
      </div>

      {error && (
        <p id={errorId} className="flex items-center gap-1.5 text-xs font-semibold text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [authError, setAuthError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setAuthError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = validate(formData.email, formData.password);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsLoading(true);
    setAuthError('');

    try {
      const { loginUser, initializeStorage } = await import('@/lib/storage/localStorage');
      initializeStorage();

      if (!loginUser(formData.email, formData.password)) {
        setAuthError('Email atau password salah. Belum punya akun? Daftar dulu.');
        setIsLoading(false);
        return;
      }

      router.push('/dashboard');
    } catch {
      setAuthError('Terjadi kesalahan. Silakan coba lagi.');
      setIsLoading(false);
    }
  };

  const PasswordIcon = showPassword ? EyeOff : Eye;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {authError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-gradient-to-r from-red-50 to-rose-50 p-4 text-sm font-semibold text-red-700 shadow-sm"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{authError}</span>
        </div>
      )}

      <Field
        name="email"
        type="email"
        label="Email"
        icon={Mail}
        placeholder="nama@email.com"
        autoComplete="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        disabled={isLoading}
      />

      <Field
        name="password"
        type={showPassword ? 'text' : 'password'}
        label="Password"
        icon={Lock}
        placeholder="Minimal 6 karakter"
        autoComplete="current-password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        disabled={isLoading}
        trailing={
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={isLoading}
            aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
            className="cursor-pointer rounded-xl p-2 text-gray-400 transition-all hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
          >
            <PasswordIcon className="h-4 w-4" />
          </button>
        }
      />

      <label className="flex w-fit cursor-pointer select-none items-center gap-3">
        <input
          type="checkbox"
          name="rememberMe"
          checked={formData.rememberMe}
          onChange={handleChange}
          disabled={isLoading}
          className="peer sr-only"
        />
        <span className="flex h-5 w-5 items-center justify-center rounded-md border border-gray-300 bg-white transition-all peer-checked:border-[#EAB308] peer-checked:bg-[#F5C518] peer-focus-visible:ring-4 peer-focus-visible:ring-[#F5C518]/30 [&>svg]:scale-0 peer-checked:[&>svg]:scale-100">
          <Check className="h-3.5 w-3.5 text-gray-900 transition-transform" strokeWidth={3} />
        </span>
        <span className="text-sm font-medium text-gray-600">Ingat saya</span>
      </label>

      <button
        type="submit"
        disabled={isLoading}
        className="group relative flex h-14 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-[#FACC15] via-[#F5C518] to-[#F59E0B] text-sm font-bold text-gray-900 shadow-lg shadow-[#F5C518]/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#F5C518]/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C518]/40 active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-70"
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        {isLoading ? (
          <>
            <Loader2 className="relative h-5 w-5 animate-spin" />
            <span className="relative">Memproses...</span>
          </>
        ) : (
          <>
            <span className="relative">Masuk</span>
            <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>

      <p className="pt-2 text-center text-sm text-gray-500">
        Belum punya akun?{' '}
        <Link
          href="/register"
          className="font-bold text-gray-900 underline decoration-[#F5C518] decoration-2 underline-offset-4 transition-colors hover:text-[#CA8A04]"
        >
          Daftar di sini
        </Link>
      </p>
    </form>
  );
}