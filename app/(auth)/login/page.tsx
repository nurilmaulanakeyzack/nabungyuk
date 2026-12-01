import React from 'react';
import AuthLayout from '@/components/layout/AuthLayout';
import LoginForm from '@/components/auth/LoginForm';

export const metadata = {
  title: 'Masuk - NabungYuk',
  description: 'Masuk ke akun NabungYuk Anda',
};

export default function LoginPage() {
  return (
    <AuthLayout title="Masuk" subtitle="Kelola target tabungan Anda">
      <LoginForm />
    </AuthLayout>
  );
}
