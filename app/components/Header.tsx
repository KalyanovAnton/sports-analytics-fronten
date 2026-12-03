// components/Header.tsx
'use client';

import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.replace('/login');
  };

  return (
    <header className="w-full bg-[#121824] border-b border-neutral-800 px-6 md:px-12 py-4 flex justify-between items-center shadow-md sticky top-0 z-50">
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-base">
          T
        </div>
        <span className="text-lg font-bold tracking-tight text-white">
          Triathlon Analytics
        </span>
      </div>

      <nav className="hidden md:flex items-center space-x-6 text-sm text-neutral-400 font-medium">
        <span className="text-emerald-400 cursor-pointer">Аналітика</span>
      </nav>

      {/* Кнопка виходу справа */}
      <button
        onClick={handleLogout}
        className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xl text-xs font-semibold transition-colors border border-neutral-700/50"
      >
        Вийти
      </button>
    </header>
  );
}