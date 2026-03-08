'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { useToastStore } from '@/store/toast.store';

export function LogoutButton() {
    const router = useRouter();
    const { success, error } = useToastStore();
    const [loading, setLoading] = useState(false);

    const handleLogout = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'logout' }),
            });

            if (!res.ok) throw new Error('Logout failed');

            success('Logged out successfully');
            router.push('/login');
            router.refresh(); // Force refresh to clear server auth state
        } catch {
            error('Failed to log out');
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleLogout}
            disabled={loading}
            className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 transition-colors disabled:opacity-50"
        >
            {loading ? (
                <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
                <LogOut size={16} />
            )}
            {loading ? 'Logging out...' : 'Log out'}
        </button>
    );
}
