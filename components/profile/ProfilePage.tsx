'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/lib/hooks/useAuth';
import { User, Mail, Lock, FileText, CheckCircle, AlertCircle, Eye, EyeOff, PiggyBank } from 'lucide-react';
import Button from '@/components/ui/Button';
import clsx from 'clsx';

type Tab = 'info' | 'password';

export default function ProfilePage() {
  const { user, updateProfile, updatePassword } = useAuth();

  const [activeTab, setActiveTab] = useState<Tab>('info');

  // --- Tab: Info ---
  const [infoForm, setInfoForm] = useState({ fullName: '', username: '', bio: '' });
  const [infoErrors, setInfoErrors] = useState<Record<string, string>>({});
  const [infoLoading, setInfoLoading] = useState(false);
  const [infoSuccess, setInfoSuccess] = useState(false);

  // --- Tab: Password ---
  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [pwErrors, setPwErrors] = useState<Record<string, string>>({});
  const [pwLoading, setPwLoading] = useState(false);
  const [pwSuccess, setPwSuccess] = useState(false);
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (!user) return;
    const frameId = requestAnimationFrame(() => {
      setInfoForm({
        fullName: user.fullName || '',
        username: user.username || user.fullName || '',
        bio: user.bio || '',
      });
    });
    return () => cancelAnimationFrame(frameId);
  }, [user]);

  // ---- Handlers info ----
  const handleInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setInfoForm((p) => ({ ...p, [name]: value }));
    if (infoErrors[name]) setInfoErrors((p) => { const n = { ...p }; delete n[name]; return n; });
    setInfoSuccess(false);
  };

  const validateInfo = () => {
    const errs: Record<string, string> = {};
    if (!infoForm.fullName.trim()) errs.fullName = 'Nama wajib diisi';
    else if (infoForm.fullName.trim().length < 2) errs.fullName = 'Nama minimal 2 karakter';
    setInfoErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleInfoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateInfo()) return;
    setInfoLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    updateProfile({
      fullName: infoForm.fullName.trim(),
      username: infoForm.username.trim() || infoForm.fullName.trim(),
      bio: infoForm.bio.trim(),
    });
    setInfoLoading(false);
    setInfoSuccess(true);
    setTimeout(() => setInfoSuccess(false), 3000);
  };

  // ---- Handlers password ----
  const handlePwChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPwForm((p) => ({ ...p, [name]: value }));
    if (pwErrors[name]) setPwErrors((p) => { const n = { ...p }; delete n[name]; return n; });
    setPwSuccess(false);
  };

  const validatePw = () => {
    const errs: Record<string, string> = {};
    if (!pwForm.oldPassword) errs.oldPassword = 'Password lama wajib diisi';
    if (!pwForm.newPassword) errs.newPassword = 'Password baru wajib diisi';
    else if (pwForm.newPassword.length < 6) errs.newPassword = 'Password baru minimal 6 karakter';
    if (!pwForm.confirmPassword) errs.confirmPassword = 'Konfirmasi password wajib diisi';
    else if (pwForm.newPassword !== pwForm.confirmPassword) errs.confirmPassword = 'Konfirmasi password tidak cocok';
    setPwErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePwSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePw()) return;
    setPwLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const result = updatePassword(pwForm.oldPassword, pwForm.newPassword);
    setPwLoading(false);
    if (result.success) {
      setPwSuccess(true);
      setPwForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => setPwSuccess(false), 3000);
    } else {
      setPwErrors({ oldPassword: result.error || 'Password lama salah' });
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#F5C518] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'info', label: 'Info Profil', icon: <User className="w-4 h-4" /> },
    { key: 'password', label: 'Ganti Password', icon: <Lock className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header card */}
      <div className="bg-gradient-to-r from-[#FFFDF7] via-[#FFFBEB] to-[#FEF9C3] rounded-3xl border border-[#FDE68A] p-6 sm:p-8 flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-[#F5C518] shadow-[0_4px_16px_rgba(245,197,24,0.3)] flex items-center justify-center shrink-0">
          <span className="text-2xl font-extrabold text-[#111827]">
            {(user.fullName || 'U').charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="min-w-0">
          <h1 className="text-xl font-extrabold text-[#111827] leading-tight truncate">
            {user.fullName}
          </h1>
          <p className="text-sm text-[#6B7280] mt-0.5 truncate">{user.email}</p>
          {user.bio && (
            <p className="text-xs text-[#9CA3AF] mt-1 line-clamp-2">{user.bio}</p>
          )}
        </div>
      </div>

      {/* Tab nav */}
      <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] overflow-hidden">
        <div className="flex border-b border-[#EAEAEA]">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={clsx(
                'flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-bold transition-colors cursor-pointer',
                activeTab === tab.key
                  ? 'text-[#111827] bg-[#FFFBEB] border-b-2 border-[#F5C518]'
                  : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#FAFAFA]'
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="p-5 sm:p-8">
          {/* ---- Tab: Info ---- */}
          {activeTab === 'info' && (
            <form onSubmit={handleInfoSubmit} className="space-y-5">
              {/* Email – read only */}
              <div className="w-full space-y-1.5">
                <label className="block text-sm font-semibold text-[#111827] flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#9CA3AF]" />
                  Email
                  <span className="ml-auto text-[11px] font-semibold text-[#9CA3AF] bg-[#F3F4F6] px-2 py-0.5 rounded-full">
                    Tidak dapat diubah
                  </span>
                </label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="w-full px-4 py-3 rounded-2xl text-sm font-medium text-[#9CA3AF] border border-[#E5E7EB] bg-[#F3F4F6] cursor-not-allowed opacity-70"
                />
                <p className="text-xs text-[#9CA3AF]">Email terdaftar tidak bisa diubah.</p>
              </div>

              {/* Nama lengkap */}
              <div className="w-full space-y-1.5">
                <label className="block text-sm font-semibold text-[#111827] flex items-center gap-2">
                  <User className="w-4 h-4 text-[#6B7280]" />
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={infoForm.fullName}
                  onChange={handleInfoChange}
                  disabled={infoLoading}
                  placeholder="Nama lengkap Anda"
                  className={clsx(
                    'w-full px-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF]',
                    'border bg-[#FAFAFA] focus:bg-white outline-none transition-all duration-200',
                    infoErrors.fullName
                      ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100'
                      : 'border-[#E5E7EB] focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15',
                    infoLoading && 'opacity-50 cursor-not-allowed'
                  )}
                />
                {infoErrors.fullName && (
                  <p className="text-xs font-semibold text-red-600 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />{infoErrors.fullName}
                  </p>
                )}
              </div>

              {/* Username */}
              <div className="w-full space-y-1.5">
                <label className="block text-sm font-semibold text-[#111827] flex items-center gap-2">
                  <PiggyBank className="w-4 h-4 text-[#6B7280]" />
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  value={infoForm.username}
                  onChange={handleInfoChange}
                  disabled={infoLoading}
                  placeholder="Username Anda"
                  className={clsx(
                    'w-full px-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF]',
                    'border bg-[#FAFAFA] focus:bg-white outline-none transition-all duration-200',
                    'border-[#E5E7EB] focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15',
                    infoLoading && 'opacity-50 cursor-not-allowed'
                  )}
                />
              </div>

              {/* Bio */}
              <div className="w-full space-y-1.5">
                <label className="block text-sm font-semibold text-[#111827] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#6B7280]" />
                  Bio
                </label>
                <textarea
                  name="bio"
                  value={infoForm.bio}
                  onChange={handleInfoChange}
                  disabled={infoLoading}
                  rows={3}
                  placeholder="Ceritakan sedikit tentang diri Anda…"
                  className={clsx(
                    'w-full px-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] resize-none',
                    'border bg-[#FAFAFA] focus:bg-white outline-none transition-all duration-200',
                    'border-[#E5E7EB] focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15',
                    infoLoading && 'opacity-50 cursor-not-allowed'
                  )}
                />
                <p className="text-xs text-[#9CA3AF]">{infoForm.bio.length}/200 karakter</p>
              </div>

              {infoSuccess && (
                <div className="flex items-center gap-2 text-sm font-semibold text-green-700 bg-green-50 border border-green-200 rounded-2xl px-4 py-3">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Profil berhasil diperbarui!</span>
                </div>
              )}

              <Button type="submit" isLoading={infoLoading} fullWidth>
                Simpan Perubahan
              </Button>
            </form>
          )}

          {/* ---- Tab: Password ---- */}
          {activeTab === 'password' && (
            <form onSubmit={handlePwSubmit} className="space-y-5">
              {/* Password lama */}
              <PasswordField
                label="Password Lama"
                name="oldPassword"
                value={pwForm.oldPassword}
                onChange={handlePwChange}
                show={showOld}
                onToggle={() => setShowOld((p) => !p)}
                error={pwErrors.oldPassword}
                disabled={pwLoading}
              />

              {/* Password baru */}
              <PasswordField
                label="Password Baru"
                name="newPassword"
                value={pwForm.newPassword}
                onChange={handlePwChange}
                show={showNew}
                onToggle={() => setShowNew((p) => !p)}
                error={pwErrors.newPassword}
                disabled={pwLoading}
                hint="Minimal 6 karakter"
              />

              {/* Konfirmasi */}
              <PasswordField
                label="Konfirmasi Password Baru"
                name="confirmPassword"
                value={pwForm.confirmPassword}
                onChange={handlePwChange}
                show={showConfirm}
                onToggle={() => setShowConfirm((p) => !p)}
                error={pwErrors.confirmPassword}
                disabled={pwLoading}
              />

              {pwSuccess && (
                <div className="flex items-center gap-2 text-sm font-semibold text-green-700 bg-green-50 border border-green-200 rounded-2xl px-4 py-3">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Password berhasil diubah!</span>
                </div>
              )}

              <Button type="submit" isLoading={pwLoading} fullWidth>
                Ganti Password
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Sub-komponen input password ----
function PasswordField({
  label,
  name,
  value,
  onChange,
  show,
  onToggle,
  error,
  disabled,
  hint,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  show: boolean;
  onToggle: () => void;
  error?: string;
  disabled?: boolean;
  hint?: string;
}) {
  return (
    <div className="w-full space-y-1.5">
      <label className="block text-sm font-semibold text-[#111827]">{label}</label>
      <div className="relative flex items-center">
        <input
          type={show ? 'text' : 'password'}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={clsx(
            'w-full px-4 pr-11 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF]',
            'border bg-[#FAFAFA] focus:bg-white outline-none transition-all duration-200',
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100'
              : 'border-[#E5E7EB] focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 text-[#9CA3AF] hover:text-[#4B5563] transition-colors cursor-pointer"
          aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'}
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      {error && (
        <p className="text-xs font-semibold text-red-600 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5" />{error}
        </p>
      )}
      {hint && !error && <p className="text-xs text-[#9CA3AF]">{hint}</p>}
    </div>
  );
}
