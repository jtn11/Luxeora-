// src/components/ui/ToastContainer.tsx
'use client';

import { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';
import { useToastStore, type Toast } from '@/store/toast.store';

const toastConfig = {
  success: {
    icon: CheckCircle,
    className: 'border-green-200 bg-green-50 dark:bg-green-950/50 dark:border-green-800',
    iconClass: 'text-green-600 dark:text-green-400',
    textClass: 'text-green-900 dark:text-green-100',
  },
  error: {
    icon: XCircle,
    className: 'border-red-200 bg-red-50 dark:bg-red-950/50 dark:border-red-800',
    iconClass: 'text-red-600 dark:text-red-400',
    textClass: 'text-red-900 dark:text-red-100',
  },
  warning: {
    icon: AlertCircle,
    className: 'border-amber-200 bg-amber-50 dark:bg-amber-950/50 dark:border-amber-800',
    iconClass: 'text-amber-600 dark:text-amber-400',
    textClass: 'text-amber-900 dark:text-amber-100',
  },
  info: {
    icon: Info,
    className: 'border-blue-200 bg-blue-50 dark:bg-blue-950/50 dark:border-blue-800',
    iconClass: 'text-blue-600 dark:text-blue-400',
    textClass: 'text-blue-900 dark:text-blue-100',
  },
};

function ToastItem({ toast }: { toast: Toast }) {
  const { removeToast } = useToastStore();
  const config = toastConfig[toast.type];
  const Icon = config.icon;

  return (
    <div
      className={`flex items-start gap-3 p-4 border shadow-lg max-w-sm w-full animate-in slide-in-from-right-5 fade-in duration-300 ${config.className}`}
    >
      <Icon size={18} className={`shrink-0 mt-0.5 ${config.iconClass}`} />
      <p className={`text-sm font-medium flex-1 ${config.textClass}`}>{toast.message}</p>
      <button
        onClick={() => removeToast(toast.id)}
        className="text-stone-400 hover:text-stone-600 transition-colors shrink-0"
      >
        <X size={14} />
      </button>
    </div>
  );
}

export function ToastContainer() {
  const { toasts } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
