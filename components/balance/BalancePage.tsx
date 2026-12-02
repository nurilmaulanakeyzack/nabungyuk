'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useBalance } from '@/lib/hooks/useBalance';
import { useAuth } from '@/lib/hooks/useAuth';
import { useGoals } from '@/lib/hooks/useGoals';
import { BalanceTransaction } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils/format';
import { calculateRemainingAmount } from '@/lib/utils/goalCalculations';
import TransactionInvoice from '@/components/balance/TransactionInvoice';
import {
  Wallet,
  QrCode,
  Building2,
  CheckCircle,
  Loader2,
  ChevronDown,
  History,
  Target,
  Send,
  Smartphone,
  ArrowUpRight,
  ArrowDownLeft,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import clsx from 'clsx';

type ActiveTab = 'topup' | 'allocate' | 'bank' | 'ewallet';
type Method = 'qr' | 'va' | null;
type Step = 'select' | 'amount' | 'instruction' | 'verifying' | 'success';

const BANKS = [
  { code: 'BCA', name: 'BCA', prefix: '1234' },
  { code: 'BNI', name: 'BNI', prefix: '8808' },
  { code: 'MANDIRI', name: 'Mandiri', prefix: '7000' },
  { code: 'BRI', name: 'BRI', prefix: '9881' },
  { code: 'CIMB', name: 'CIMB Niaga', prefix: '8059' },
  { code: 'BSI', name: 'BSI', prefix: '9000' },
  { code: 'PERMATA', name: 'Permata Bank', prefix: '8988' },
  { code: 'JATIM', name: 'Bank Jatim', prefix: '1120' },
  { code: 'BTPN', name: 'BTPN', prefix: '6888' },
  { code: 'OTHER', name: 'Bank Lain', prefix: '5500' },
];

const EWALLETS = [
  { code: 'GOPAY', name: 'GoPay' },
  { code: 'OVO', name: 'OVO' },
  { code: 'DANA', name: 'DANA' },
  { code: 'SHOPEEPAY', name: 'ShopeePay' },
  { code: 'LINKAJA', name: 'LinkAja' },
];

const QUICK_AMOUNTS = [10000, 25000, 50000, 100000, 250000, 500000];

function generateVA(bankPrefix: string, userId: string): string {
  const uid = userId.replace(/\D/g, '').slice(-6).padStart(6, '0');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${bankPrefix}${uid}${random}`;
}

export default function BalancePage() {
  const {
    balance,
    records,
    transactions,
    loading,
    doTopUp,
    doAllocateToGoal,
    doTransferBank,
    doTransferEwallet,
  } = useBalance();
  const { user, refresh: refreshUser } = useAuth();
  const { goals, refresh: refreshGoals } = useGoals();

  const [activeTab, setActiveTab] = useState<ActiveTab>('topup');
  const [activeInvoice, setActiveInvoice] = useState<BalanceTransaction | null>(null);

  // Top Up states
  const [method, setMethod] = useState<Method>(null);
  const [step, setStep] = useState<Step>('select');
  const [amountDisplay, setAmountDisplay] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [vaNumber, setVaNumber] = useState('');
  const [amountError, setAmountError] = useState('');

  // Allocate to Goal states
  const [selectedGoalId, setSelectedGoalId] = useState('');
  const [allocAmountDisplay, setAllocAmountDisplay] = useState('');
  const [allocNote, setAllocNote] = useState('');
  const [allocError, setAllocError] = useState('');

  // Bank Transfer states
  const [tfBankCode, setTfBankCode] = useState('');
  const [tfAccountNumber, setTfAccountNumber] = useState('');
  const [tfBankAmountDisplay, setTfBankAmountDisplay] = useState('');
  const [tfBankNote, setTfBankNote] = useState('');
  const [tfBankError, setTfBankError] = useState('');
  const [isSendingBank, setIsSendingBank] = useState(false);

  // E-Wallet Transfer states
  const [ewalletName, setEwalletName] = useState('');
  const [ewalletPhone, setEwalletPhone] = useState('');
  const [ewalletAmountDisplay, setEwalletAmountDisplay] = useState('');
  const [ewalletNote, setEwalletNote] = useState('');
  const [ewalletError, setEwalletError] = useState('');
  const [isSendingEwallet, setIsSendingEwallet] = useState(false);

  const numericAmount = Number(amountDisplay.replace(/\./g, '').replace(/,/g, '')) || 0;
  const allocNumericAmount = Number(allocAmountDisplay.replace(/\./g, '').replace(/,/g, '')) || 0;
  const tfBankNumericAmount = Number(tfBankAmountDisplay.replace(/\./g, '').replace(/,/g, '')) || 0;
  const ewalletNumericAmount = Number(ewalletAmountDisplay.replace(/\./g, '').replace(/,/g, '')) || 0;

  const activeGoals = goals.filter((g) => g.status === 'active');
  const selectedGoal = activeGoals.find((g) => g.id === selectedGoalId) || null;

  const formatDigitsInput = (raw: string): string => {
    const digits = raw.replace(/\D/g, '');
    return digits ? Number(digits).toLocaleString('id-ID') : '';
  };

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    setActiveInvoice(null);
    setAllocError('');
    setTfBankError('');
    setEwalletError('');
  };

  // ---- Top Up Handlers ----
  const handleAmountInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmountDisplay(formatDigitsInput(e.target.value));
    setAmountError('');
  };

  const handleQuickAmount = (val: number) => {
    setAmountDisplay(val.toLocaleString('id-ID'));
    setAmountError('');
  };

  const validateAmount = () => {
    if (!numericAmount || numericAmount <= 0) {
      setAmountError('Nominal top up wajib diisi');
      return false;
    }
    if (numericAmount < 10000) {
      setAmountError('Minimal top up Rp 10.000');
      return false;
    }
    return true;
  };

  const handleProceedToInstruction = () => {
    if (!validateAmount()) return;
    if (method === 'va' && !selectedBank) return;
    if (method === 'va' && user) {
      const bank = BANKS.find((b) => b.code === selectedBank);
      setVaNumber(generateVA(bank?.prefix || '5500', user.id));
    }
    setStep('instruction');
  };

  const handleVerify = async () => {
    setStep('verifying');
    await doTopUp(
      numericAmount,
      method!,
      method === 'va' ? selectedBank : undefined,
      method === 'va' ? vaNumber : undefined
    );
    refreshUser();
    setStep('success');
  };

  const handleResetTopUp = () => {
    setMethod(null);
    setStep('select');
    setAmountDisplay('');
    setSelectedBank('');
    setVaNumber('');
    setAmountError('');
  };

  // ---- Allocate to Goal Handler ----
  const handleAllocateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGoalId) {
      setAllocError('Pilih target tabungan terlebih dahulu');
      return;
    }
    if (!allocNumericAmount || allocNumericAmount <= 0) {
      setAllocError('Nominal alokasi wajib diisi');
      return;
    }
    if (allocNumericAmount > balance) {
      setAllocError(`Saldo tidak mencukupi (tersedia ${formatCurrency(balance)})`);
      return;
    }

    const res = doAllocateToGoal(selectedGoalId, allocNumericAmount, allocNote);
    if (!res) {
      setAllocError('Gagal mengalokasikan saldo ke target');
      return;
    }

    refreshGoals();
    refreshUser();
    setAllocAmountDisplay('');
    setAllocNote('');
    setSelectedGoalId('');
    setAllocError('');
    setActiveInvoice(res.transaction);
  };

  // ---- Bank Transfer Handler ----
  const handleBankTransferSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tfBankCode) {
      setTfBankError('Pilih bank tujuan terlebih dahulu');
      return;
    }
    const cleanAcc = tfAccountNumber.replace(/\D/g, '');
    if (cleanAcc.length < 6) {
      setTfBankError('Nomor rekening minimal 6 digit');
      return;
    }
    if (!tfBankNumericAmount || tfBankNumericAmount < 10000) {
      setTfBankError('Minimal transfer bank Rp 10.000');
      return;
    }
    if (tfBankNumericAmount > balance) {
      setTfBankError(`Saldo tidak mencukupi (tersedia ${formatCurrency(balance)})`);
      return;
    }

    setIsSendingBank(true);
    setTfBankError('');
    const bankObj = BANKS.find((b) => b.code === tfBankCode);
    const tx = await doTransferBank({
      bankCode: tfBankCode,
      bankName: bankObj?.name || tfBankCode,
      accountNumber: cleanAcc,
      amount: tfBankNumericAmount,
      note: tfBankNote,
    });
    setIsSendingBank(false);

    if (!tx) {
      setTfBankError('Gagal memproses transfer bank');
      return;
    }

    refreshUser();
    setTfBankCode('');
    setTfAccountNumber('');
    setTfBankAmountDisplay('');
    setTfBankNote('');
    setActiveInvoice(tx);
  };

  // ---- E-Wallet Transfer Handler ----
  const handleEwalletTransferSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ewalletName) {
      setEwalletError('Pilih jenis E-Wallet terlebih dahulu');
      return;
    }
    const cleanPhone = ewalletPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 15 || !/^(08|62)/.test(cleanPhone)) {
      setEwalletError('Masukkan nomor telepon terdaftar yang valid (awal 08 atau 62, 10–15 digit)');
      return;
    }
    if (!ewalletNumericAmount || ewalletNumericAmount < 10000) {
      setEwalletError('Minimal kirim e-wallet Rp 10.000');
      return;
    }
    if (ewalletNumericAmount > balance) {
      setEwalletError(`Saldo tidak mencukupi (tersedia ${formatCurrency(balance)})`);
      return;
    }

    setIsSendingEwallet(true);
    setEwalletError('');
    const tx = await doTransferEwallet({
      ewalletName,
      phoneNumber: cleanPhone,
      amount: ewalletNumericAmount,
      note: ewalletNote,
    });
    setIsSendingEwallet(false);

    if (!tx) {
      setEwalletError('Gagal memproses transfer e-wallet');
      return;
    }

    refreshUser();
    setEwalletName('');
    setEwalletPhone('');
    setEwalletAmountDisplay('');
    setEwalletNote('');
    setActiveInvoice(tx);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#F5C518] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Saldo card */}
      <div className="bg-gradient-to-br from-[#111827] to-[#1F2937] rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#F5C518]/10" />
        <div className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full bg-[#F5C518]/5" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Wallet className="w-5 h-5 text-[#F5C518]" />
            <span className="text-sm font-semibold text-white/70">Saldo Anda</span>
          </div>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">
            {formatCurrency(balance)}
          </p>
          <p className="text-white/50 text-sm mt-2">
            Halo, <span className="text-white/80 font-semibold">{user?.fullName}</span>
          </p>
        </div>
      </div>

      {/* Action Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white p-2 rounded-2xl border border-[#EAEAEA] shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
        {[
          { id: 'topup' as const, label: 'Top Up', icon: Wallet },
          { id: 'allocate' as const, label: 'Alokasi Target', icon: Target },
          { id: 'bank' as const, label: 'Transfer Bank', icon: Building2 },
          { id: 'ewallet' as const, label: 'E-Wallet', icon: Smartphone },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={clsx(
                'flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer',
                isActive
                  ? 'bg-[#F5C518] text-[#111827] shadow-[0_2px_8px_rgba(245,197,24,0.28)]'
                  : 'text-[#6B7280] hover:bg-[#FAFAFA] hover:text-[#111827]'
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Invoice View (when any allocation/transfer completes or clicked from history) */}
      {activeInvoice && (
        <TransactionInvoice
          transaction={activeInvoice}
          onDone={() => setActiveInvoice(null)}
          doneLabel="Kembali"
        />
      )}

      {/* TAB 1: TOP UP */}
      {!activeInvoice && activeTab === 'topup' && (
        <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] overflow-hidden">
          <div className="px-5 py-4 sm:px-7 sm:py-5 bg-gradient-to-r from-[#FFFDF7] to-[#FFFBEB] border-b border-[#FDE68A]">
            <h2 className="text-base font-extrabold text-[#111827]">Top Up Saldo</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Pilih metode dan masukkan nominal</p>
          </div>

          <div className="p-5 sm:p-7">
            {/* Step: Select method */}
            {step === 'select' && (
              <div className="space-y-4">
                <p className="text-sm font-semibold text-[#374151]">Pilih metode top up:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => { setMethod('qr'); setStep('amount'); }}
                    className="group flex items-center gap-4 p-4 rounded-2xl border-2 border-[#EAEAEA] hover:border-[#F5C518] hover:bg-[#FFFBEB] transition-all cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center shrink-0 group-hover:bg-[#F5C518] transition-colors">
                      <QrCode className="w-6 h-6 text-[#854D0E] group-hover:text-[#111827]" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-[#111827]">Top Up via QR</p>
                      <p className="text-xs text-[#6B7280] mt-0.5">Scan QR code untuk bayar</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setMethod('va'); setStep('amount'); }}
                    className="group flex items-center gap-4 p-4 rounded-2xl border-2 border-[#EAEAEA] hover:border-[#F5C518] hover:bg-[#FFFBEB] transition-all cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center shrink-0 group-hover:bg-[#F5C518] transition-colors">
                      <Building2 className="w-6 h-6 text-[#854D0E] group-hover:text-[#111827]" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-[#111827]">Virtual Account</p>
                      <p className="text-xs text-[#6B7280] mt-0.5">Transfer ke nomor VA</p>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Step: Input amount */}
            {step === 'amount' && (
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#6B7280]">
                  <button type="button" onClick={handleResetTopUp} className="text-[#F5C518] hover:underline cursor-pointer">
                    Metode
                  </button>
                  <span>/</span>
                  <span className="text-[#111827]">Nominal</span>
                </div>

                {/* Quick amounts */}
                <div>
                  <p className="text-xs font-semibold text-[#6B7280] mb-2">Nominal cepat:</p>
                  <div className="grid grid-cols-3 gap-2">
                    {QUICK_AMOUNTS.map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => handleQuickAmount(val)}
                        className={clsx(
                          'py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer',
                          numericAmount === val
                            ? 'bg-[#F5C518] border-[#EAB308] text-[#111827]'
                            : 'border-[#E5E7EB] text-[#374151] hover:border-[#F5C518] hover:bg-[#FFFBEB]'
                        )}
                      >
                        {formatCurrency(val)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom amount */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-[#111827]">Atau masukkan nominal lain:</label>
                  <div className="relative flex items-center">
                    <span className="absolute left-4 text-sm font-semibold text-[#6B7280] pointer-events-none">Rp</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={amountDisplay}
                      onChange={handleAmountInput}
                      placeholder="Contoh: 75.000"
                      className={clsx(
                        'w-full pl-10 pr-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF]',
                        'border bg-[#FAFAFA] focus:bg-white outline-none transition-all duration-200',
                        amountError
                          ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100'
                          : 'border-[#E5E7EB] focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15'
                      )}
                    />
                  </div>
                  {amountError && (
                    <p className="text-xs font-semibold text-red-600">{amountError}</p>
                  )}
                </div>

                {/* Pilih bank (hanya jika VA) */}
                {method === 'va' && (
                  <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-[#111827]">Pilih Bank:</label>
                    <div className="relative">
                      <select
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                        className="w-full px-4 pr-10 py-3 rounded-2xl text-sm font-medium text-[#111827] border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 outline-none appearance-none cursor-pointer"
                      >
                        <option value="">-- Pilih Bank --</option>
                        {BANKS.map((b) => (
                          <option key={b.code} value={b.code}>{b.name}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                    </div>
                    {!selectedBank && (
                      <p className="text-xs text-[#9CA3AF]">Wajib pilih bank untuk melanjutkan.</p>
                    )}
                  </div>
                )}

                <div className="flex gap-3 pt-1">
                  <Button variant="outline" onClick={handleResetTopUp} className="flex-1">Kembali</Button>
                  <Button
                    onClick={handleProceedToInstruction}
                    disabled={method === 'va' && !selectedBank}
                    className="flex-1"
                  >
                    Lanjutkan
                  </Button>
                </div>
              </div>
            )}

            {/* Step: Instruction */}
            {step === 'instruction' && (
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#6B7280]">
                  <button type="button" onClick={() => setStep('amount')} className="text-[#F5C518] hover:underline cursor-pointer">
                    Nominal
                  </button>
                  <span>/</span>
                  <span className="text-[#111827]">Instruksi Pembayaran</span>
                </div>

                <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-4 space-y-1">
                  <p className="text-xs font-semibold text-[#92400E]">Total yang harus dibayar</p>
                  <p className="text-2xl font-extrabold text-[#111827]">{formatCurrency(numericAmount)}</p>
                </div>

                {method === 'qr' && (
                  <div className="space-y-4">
                    <p className="text-sm font-semibold text-[#374151]">
                      Scan QR code di bawah menggunakan aplikasi dompet digitalmu:
                    </p>
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-48 h-48 rounded-2xl border-2 border-[#FDE68A] bg-white flex items-center justify-center p-3 shadow-sm">
                        <StaticQRCode />
                      </div>
                      <p className="text-xs text-[#9CA3AF]">
                        QR ini bersifat simulasi dan tidak terhubung ke payment gateway sungguhan.
                      </p>
                    </div>
                    <ol className="space-y-1.5 text-sm text-[#374151]">
                      <li className="flex gap-2"><span className="font-bold text-[#F5C518]">1.</span>Buka aplikasi e-wallet atau mobile banking Anda</li>
                      <li className="flex gap-2"><span className="font-bold text-[#F5C518]">2.</span>Pilih menu Scan QR / QRIS</li>
                      <li className="flex gap-2"><span className="font-bold text-[#F5C518]">3.</span>Arahkan kamera ke QR code di atas</li>
                      <li className="flex gap-2"><span className="font-bold text-[#F5C518]">4.</span>Konfirmasi pembayaran sebesar {formatCurrency(numericAmount)}</li>
                      <li className="flex gap-2"><span className="font-bold text-[#F5C518]">5.</span>Klik <strong>Verifikasi</strong> di bawah setelah selesai</li>
                    </ol>
                  </div>
                )}

                {method === 'va' && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-[#EAEAEA] overflow-hidden">
                      <div className="bg-[#F9FAFB] px-4 py-2.5 border-b border-[#EAEAEA]">
                        <p className="text-xs font-bold text-[#6B7280] uppercase tracking-wide">
                          {BANKS.find((b) => b.code === selectedBank)?.name} Virtual Account
                        </p>
                      </div>
                      <div className="px-4 py-4 flex items-center justify-between gap-3">
                        <p className="text-xl font-extrabold text-[#111827] tracking-widest">{vaNumber}</p>
                        <button
                          type="button"
                          onClick={() => navigator.clipboard.writeText(vaNumber)}
                          className="text-xs font-bold text-[#854D0E] bg-[#FEF9C3] border border-[#FDE68A] px-3 py-1.5 rounded-xl hover:bg-[#FDE68A] transition-colors cursor-pointer"
                        >
                          Salin
                        </button>
                      </div>
                    </div>
                    <ol className="space-y-1.5 text-sm text-[#374151]">
                      <li className="flex gap-2"><span className="font-bold text-[#F5C518]">1.</span>Login ke mobile banking atau ATM</li>
                      <li className="flex gap-2"><span className="font-bold text-[#F5C518]">2.</span>Pilih menu Transfer / Virtual Account</li>
                      <li className="flex gap-2"><span className="font-bold text-[#F5C518]">3.</span>Masukkan nomor VA: <strong>{vaNumber}</strong></li>
                      <li className="flex gap-2"><span className="font-bold text-[#F5C518]">4.</span>Pastikan nominal {formatCurrency(numericAmount)} sudah benar</li>
                      <li className="flex gap-2"><span className="font-bold text-[#F5C518]">5.</span>Klik <strong>Verifikasi</strong> di bawah setelah transfer selesai</li>
                    </ol>
                    <p className="text-xs text-[#9CA3AF]">
                      Nomor VA dan metode ini bersifat simulasi, tidak terhubung ke sistem perbankan sungguhan.
                    </p>
                  </div>
                )}

                <Button onClick={handleVerify} fullWidth size="lg">
                  Verifikasi Pembayaran
                </Button>
              </div>
            )}

            {/* Step: Verifying */}
            {step === 'verifying' && (
              <div className="flex flex-col items-center gap-5 py-8">
                <div className="w-16 h-16 rounded-full bg-[#FFFBEB] border-2 border-[#FDE68A] flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-[#F5C518] animate-spin" />
                </div>
                <div className="text-center">
                  <p className="text-base font-extrabold text-[#111827]">Sedang diverifikasi…</p>
                  <p className="text-sm text-[#6B7280] mt-1">
                    Mohon tunggu, sistem sedang memproses pembayaran Anda.
                  </p>
                </div>
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full bg-[#F5C518] animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Step: Success */}
            {step === 'success' && (
              <div className="flex flex-col items-center gap-5 py-6">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-9 h-9 text-green-600" />
                </div>
                <div className="text-center">
                  <p className="text-lg font-extrabold text-[#111827]">Top Up Berhasil!</p>
                  <p className="text-sm text-[#6B7280] mt-1">
                    <span className="font-bold text-green-700">{formatCurrency(numericAmount)}</span> telah ditambahkan ke saldo Anda.
                  </p>
                </div>
                <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl px-6 py-3 text-center">
                  <p className="text-xs text-[#92400E]">Saldo sekarang</p>
                  <p className="text-xl font-extrabold text-[#111827] mt-0.5">{formatCurrency(balance)}</p>
                </div>
                <Button onClick={handleResetTopUp} fullWidth>Top Up Lagi</Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: ALOKASI KE TARGET */}
      {!activeInvoice && activeTab === 'allocate' && (
        <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] overflow-hidden">
          <div className="px-5 py-4 sm:px-7 sm:py-5 bg-gradient-to-r from-[#FFFDF7] to-[#FFFBEB] border-b border-[#FDE68A]">
            <h2 className="text-base font-extrabold text-[#111827]">Alokasikan Saldo ke Target</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Pindahkan saldo Anda ke salah satu target tabungan</p>
          </div>

          <div className="p-5 sm:p-7">
            {balance <= 0 ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center mx-auto">
                  <Wallet className="w-6 h-6 text-[#854D0E]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#111827]">Saldo Anda masih kosong</p>
                  <p className="text-xs text-[#6B7280] mt-1">Top up saldo terlebih dahulu untuk mengalokasikan ke target.</p>
                </div>
                <Button onClick={() => handleTabChange('topup')}>Top Up Sekarang</Button>
              </div>
            ) : activeGoals.length === 0 ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center mx-auto">
                  <Target className="w-6 h-6 text-[#854D0E]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#111827]">Belum ada target tabungan aktif</p>
                  <p className="text-xs text-[#6B7280] mt-1">Buat target tabungan terlebih dahulu untuk mengalokasikan saldo.</p>
                </div>
                <Link href="/goals/new" className="inline-block">
                  <Button>Buat Target Baru</Button>
                </Link>
              </div>
            ) : (
              <form onSubmit={handleAllocateSubmit} className="space-y-5">
                {allocError && (
                  <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                    {allocError}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-[#111827]">Pilih Target Tabungan:</label>
                  <div className="relative">
                    <select
                      value={selectedGoalId}
                      onChange={(e) => {
                        setSelectedGoalId(e.target.value);
                        setAllocError('');
                      }}
                      className="w-full px-4 pr-10 py-3 rounded-2xl text-sm font-medium text-[#111827] border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 outline-none appearance-none cursor-pointer"
                    >
                      <option value="">-- Pilih Target --</option>
                      {activeGoals.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.title} (Terkumpul {formatCurrency(g.totalSaved)} / {formatCurrency(g.targetAmount)})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                  </div>
                </div>

                {selectedGoal && (
                  <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#92400E]">Sisa kebutuhan target</p>
                      <p className="text-base font-extrabold text-[#111827] tabular-nums">
                        {formatCurrency(calculateRemainingAmount(selectedGoal))}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const suggested = Math.min(calculateRemainingAmount(selectedGoal), balance);
                          if (suggested > 0) {
                            setAllocAmountDisplay(suggested.toLocaleString('id-ID'));
                            setAllocError('');
                          }
                        }}
                        className="text-xs font-bold text-[#854D0E] bg-white border border-[#FDE68A] px-3 py-1.5 rounded-xl hover:bg-[#FEF9C3] transition-colors cursor-pointer"
                      >
                        Sesuai Sisa
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAllocAmountDisplay(balance.toLocaleString('id-ID'));
                          setAllocError('');
                        }}
                        className="text-xs font-bold text-[#854D0E] bg-white border border-[#FDE68A] px-3 py-1.5 rounded-xl hover:bg-[#FEF9C3] transition-colors cursor-pointer"
                      >
                        Semua Saldo
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-[#111827]">Nominal Alokasi</label>
                  <div className="relative flex items-center">
                    <span className="absolute left-4 text-sm font-semibold text-[#6B7280] pointer-events-none">Rp</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={allocAmountDisplay}
                      onChange={(e) => {
                        setAllocAmountDisplay(formatDigitsInput(e.target.value));
                        setAllocError('');
                      }}
                      placeholder="Contoh: 100.000"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-[#111827]">Catatan (Opsional)</label>
                  <input
                    type="text"
                    value={allocNote}
                    onChange={(e) => setAllocNote(e.target.value)}
                    placeholder="Contoh: Alokasi tabungan bulanan"
                    className="w-full px-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 outline-none transition-all"
                  />
                </div>

                <Button type="submit" fullWidth size="lg">
                  <Target className="w-4 h-4" />
                  <span>Alokasikan ke Target</span>
                </Button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: TRANSFER BANK */}
      {!activeInvoice && activeTab === 'bank' && (
        <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] overflow-hidden">
          <div className="px-5 py-4 sm:px-7 sm:py-5 bg-gradient-to-r from-[#FFFDF7] to-[#FFFBEB] border-b border-[#FDE68A]">
            <h2 className="text-base font-extrabold text-[#111827]">Transfer ke Bank</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Pilih bank tujuan, masukkan nomor rekening, dan kirim</p>
          </div>

          <div className="p-5 sm:p-7">
            <form onSubmit={handleBankTransferSubmit} className="space-y-5">
              {tfBankError && (
                <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {tfBankError}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[#111827]">Pilih Bank Tujuan</label>
                <div className="relative">
                  <select
                    value={tfBankCode}
                    onChange={(e) => {
                      setTfBankCode(e.target.value);
                      setTfBankError('');
                    }}
                    disabled={isSendingBank}
                    className="w-full px-4 pr-10 py-3 rounded-2xl text-sm font-medium text-[#111827] border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 outline-none appearance-none cursor-pointer"
                  >
                    <option value="">-- Pilih Bank --</option>
                    {BANKS.map((b) => (
                      <option key={b.code} value={b.code}>{b.name}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[#111827]">Nomor Rekening</label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={tfAccountNumber}
                  onChange={(e) => {
                    setTfAccountNumber(e.target.value.replace(/\D/g, ''));
                    setTfBankError('');
                  }}
                  placeholder="Contoh: 1234567890"
                  disabled={isSendingBank}
                  className="w-full px-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 outline-none transition-all font-mono"
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-[#6B7280] mb-2">Nominal cepat:</p>
                <div className="grid grid-cols-3 gap-2">
                  {QUICK_AMOUNTS.map((val) => (
                    <button
                      key={val}
                      type="button"
                      disabled={isSendingBank}
                      onClick={() => {
                        setTfBankAmountDisplay(val.toLocaleString('id-ID'));
                        setTfBankError('');
                      }}
                      className={clsx(
                        'py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer',
                        tfBankNumericAmount === val
                          ? 'bg-[#F5C518] border-[#EAB308] text-[#111827]'
                          : 'border-[#E5E7EB] text-[#374151] hover:border-[#F5C518] hover:bg-[#FFFBEB]'
                      )}
                    >
                      {formatCurrency(val)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[#111827]">Nominal Transfer</label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-sm font-semibold text-[#6B7280] pointer-events-none">Rp</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={tfBankAmountDisplay}
                    onChange={(e) => {
                      setTfBankAmountDisplay(formatDigitsInput(e.target.value));
                      setTfBankError('');
                    }}
                    placeholder="Minimal Rp 10.000"
                    disabled={isSendingBank}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[#111827]">Catatan (Opsional)</label>
                <input
                  type="text"
                  value={tfBankNote}
                  onChange={(e) => setTfBankNote(e.target.value)}
                  placeholder="Contoh: Transfer ke rekening pribadi"
                  disabled={isSendingBank}
                  className="w-full px-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 outline-none transition-all"
                />
              </div>

              <Button type="submit" fullWidth size="lg" isLoading={isSendingBank}>
                <Send className="w-4 h-4" />
                <span>Kirim</span>
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 4: TRANSFER E-WALLET */}
      {!activeInvoice && activeTab === 'ewallet' && (
        <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] overflow-hidden">
          <div className="px-5 py-4 sm:px-7 sm:py-5 bg-gradient-to-r from-[#FFFDF7] to-[#FFFBEB] border-b border-[#FDE68A]">
            <h2 className="text-base font-extrabold text-[#111827]">Kirim ke E-Wallet</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Pilih e-wallet dan masukkan nomor telepon terdaftar</p>
          </div>

          <div className="p-5 sm:p-7">
            <form onSubmit={handleEwalletTransferSubmit} className="space-y-5">
              {ewalletError && (
                <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {ewalletError}
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-[#111827]">Pilih E-Wallet</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {EWALLETS.map((ew) => (
                    <button
                      key={ew.code}
                      type="button"
                      disabled={isSendingEwallet}
                      onClick={() => {
                        setEwalletName(ew.name);
                        setEwalletError('');
                      }}
                      className={clsx(
                        'py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer',
                        ewalletName === ew.name
                          ? 'bg-[#F5C518] border-[#EAB308] text-[#111827] shadow-xs'
                          : 'border-[#E5E7EB] bg-[#FAFAFA] text-[#374151] hover:border-[#F5C518] hover:bg-[#FFFBEB]'
                      )}
                    >
                      {ew.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[#111827]">Nomor Telepon Terdaftar</label>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={ewalletPhone}
                  onChange={(e) => {
                    setEwalletPhone(e.target.value.replace(/\D/g, ''));
                    setEwalletError('');
                  }}
                  placeholder="Contoh: 081234567890"
                  disabled={isSendingEwallet}
                  className="w-full px-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 outline-none transition-all font-mono"
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-[#6B7280] mb-2">Nominal cepat:</p>
                <div className="grid grid-cols-3 gap-2">
                  {QUICK_AMOUNTS.map((val) => (
                    <button
                      key={val}
                      type="button"
                      disabled={isSendingEwallet}
                      onClick={() => {
                        setEwalletAmountDisplay(val.toLocaleString('id-ID'));
                        setEwalletError('');
                      }}
                      className={clsx(
                        'py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer',
                        ewalletNumericAmount === val
                          ? 'bg-[#F5C518] border-[#EAB308] text-[#111827]'
                          : 'border-[#E5E7EB] text-[#374151] hover:border-[#F5C518] hover:bg-[#FFFBEB]'
                      )}
                    >
                      {formatCurrency(val)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[#111827]">Nominal Kirim</label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-sm font-semibold text-[#6B7280] pointer-events-none">Rp</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={ewalletAmountDisplay}
                    onChange={(e) => {
                      setEwalletAmountDisplay(formatDigitsInput(e.target.value));
                      setEwalletError('');
                    }}
                    placeholder="Minimal Rp 10.000"
                    disabled={isSendingEwallet}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[#111827]">Catatan (Opsional)</label>
                <input
                  type="text"
                  value={ewalletNote}
                  onChange={(e) => setEwalletNote(e.target.value)}
                  placeholder="Contoh: Isi saldo GoPay"
                  disabled={isSendingEwallet}
                  className="w-full px-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 outline-none transition-all"
                />
              </div>

              <Button type="submit" fullWidth size="lg" isLoading={isSendingEwallet}>
                <Send className="w-4 h-4" />
                <span>Kirim</span>
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Riwayat Transaksi Saldo (Alokasi, Penarikan, Transfer Bank, E-Wallet) */}
      {transactions.length > 0 && (
        <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] overflow-hidden">
          <div className="px-5 py-4 sm:px-7 sm:py-5 border-b border-[#EAEAEA] flex items-center gap-2">
            <History className="w-4 h-4 text-[#6B7280]" />
            <h2 className="text-sm font-extrabold text-[#111827]">Riwayat Transaksi Saldo</h2>
          </div>
          <ul className="divide-y divide-[#F3F4F6]">
            {transactions.slice(0, 10).map((tx) => {
              const isIncoming = tx.type === 'withdraw_goal';
              const label =
                tx.type === 'transfer_bank'
                  ? `Transfer ${tx.bankName} (${tx.accountNumber})`
                  : tx.type === 'transfer_ewallet'
                    ? `${tx.ewalletName} (${tx.phoneNumber})`
                    : tx.type === 'allocate_goal'
                      ? `Alokasi ke "${tx.goalTitle}"`
                      : `Tarik dari "${tx.goalTitle}"`;

              return (
                <li key={tx.id}>
                  <button
                    type="button"
                    onClick={() => setActiveInvoice(tx)}
                    className="w-full flex items-center gap-3 px-5 py-3.5 sm:px-7 hover:bg-[#FFFDF7] transition-colors text-left cursor-pointer"
                  >
                    <div
                      className={clsx(
                        'w-9 h-9 rounded-xl border flex items-center justify-center shrink-0',
                        isIncoming
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-[#FEF9C3] border-[#FDE68A] text-[#854D0E]'
                      )}
                    >
                      {isIncoming ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#111827] truncate">{label}</p>
                      <p className="text-xs text-[#9CA3AF]">
                        {tx.referenceId} • {formatDate(tx.createdAt as string)}
                      </p>
                    </div>
                    <p
                      className={clsx(
                        'text-sm font-extrabold shrink-0 tabular-nums',
                        isIncoming ? 'text-emerald-600' : 'text-red-600'
                      )}
                    >
                      {isIncoming ? '+' : '-'}
                      {formatCurrency(tx.amount)}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Riwayat top up */}
      {records.length > 0 && (
        <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] overflow-hidden">
          <div className="px-5 py-4 sm:px-7 sm:py-5 border-b border-[#EAEAEA] flex items-center gap-2">
            <History className="w-4 h-4 text-[#6B7280]" />
            <h2 className="text-sm font-extrabold text-[#111827]">Riwayat Top Up</h2>
          </div>
          <ul className="divide-y divide-[#F3F4F6]">
            {records.slice(0, 10).map((r) => (
              <li key={r.id} className="flex items-center gap-3 px-5 py-3.5 sm:px-7">
                <div className="w-9 h-9 rounded-xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center shrink-0">
                  {r.method === 'qr' ? (
                    <QrCode className="w-4 h-4 text-[#854D0E]" />
                  ) : (
                    <Building2 className="w-4 h-4 text-[#854D0E]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-[#111827]">
                    {r.method === 'qr' ? 'QR Code' : `VA ${BANKS.find((b) => b.code === r.bank)?.name || r.bank}`}
                  </p>
                  <p className="text-xs text-[#9CA3AF]">{formatDate(r.createdAt as string)}</p>
                </div>
                <p className="text-sm font-extrabold text-green-600 shrink-0 tabular-nums">+{formatCurrency(r.amount)}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// ---- QR Code statis (SVG) ----
function StaticQRCode() {
  const cells = [
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,0,1,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,0,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0],
    [1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,0],
    [0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,1,1,0,1],
    [1,1,0,1,0,1,1,1,0,0,1,0,1,0,1,1,0,0,1,1,0],
    [0,0,1,0,1,0,0,0,1,1,0,1,0,1,0,0,1,0,0,0,1],
    [1,0,0,1,0,1,1,1,0,0,1,0,0,0,1,0,0,1,1,0,0],
    [0,0,0,0,0,0,0,0,1,1,0,1,0,1,0,0,1,0,1,1,0],
    [1,1,1,1,1,1,1,0,0,0,1,0,1,0,1,0,0,1,0,0,1],
    [1,0,0,0,0,0,1,0,1,1,0,1,0,0,0,1,0,0,1,1,0],
    [1,0,1,1,1,0,1,0,0,0,1,0,1,0,1,1,1,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,1,0,1,0,1,0,0,0,1,1,0,0],
    [1,0,1,1,1,0,1,0,0,0,1,0,0,0,1,0,1,0,0,1,0],
    [1,0,0,0,0,0,1,0,1,1,0,1,0,1,0,0,0,1,0,0,1],
    [1,1,1,1,1,1,1,0,0,0,1,0,1,0,1,1,1,0,1,1,0],
  ];

  return (
    <svg viewBox="0 0 21 21" className="w-full h-full" shapeRendering="crispEdges">
      {cells.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#111827" />
          ) : null
        )
      )}
    </svg>
  );
}
