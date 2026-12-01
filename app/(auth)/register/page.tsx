import React from 'react';
import AuthLayout from '@/components/layout/AuthLayout';
import RegisterForm from '@/components/auth/RegisterForm';

export const metadata = {
  title: 'Daftar - NabungYuk',
  description: 'Buat akun NabungYuk baru',
};

export default function RegisterPage() {
  return (
    <AuthLayout title="Daftar" subtitle="Mulai tracking tabungan Anda sekarang">
      <RegisterForm />
    </AuthLayout>
  );
}
