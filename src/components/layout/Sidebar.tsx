'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { useAuth } from '@/lib/hooks/useAuth';

interface NavItem {
  label: string;
  href: string;
  icon: string;
}

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const navItems: NavItem[] = [
    { label: 'Oversikt', href: '/dashboard', icon: '📊' },
    { label: 'Mine saker', href: '/dashboard/cases', icon: '📁' },
    { label: 'Dokumenter', href: '/dashboard/documents', icon: '📄' },
    { label: 'Samtykke', href: '/dashboard/consent', icon: '✓' },
    { label: 'Meldinger', href: '/dashboard/messages', icon: '💬' },
    { label: 'Aktivitet', href: '/dashboard/activity', icon: '📈' },
    { label: 'Innstillinger', href: '/dashboard/settings', icon: '⚙️' },
    { label: 'Hjelp', href: '/dashboard/help', icon: '❓' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 fixed h-screen flex flex-col">
      {/* Logo */}
      <Link href="/dashboard" className="p-4 border-b border-gray-200 flex items-center justify-center">
        <Image 
          src="/images/salestext-tax-logo-light.svg" 
          alt="Salestext Tax"
          width={200}
          height={67}
          priority
        />
      </Link>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <div className="mb-6">
          <div className="px-6 mb-2 text-xs font-semibold text-gray-500 uppercase">
            Hovedmeny
          </div>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors',
                pathname === item.href || pathname?.startsWith(item.href + '/')
                  ? 'bg-primary-light text-primary border-l-3 border-primary'
                  : 'text-gray-700 hover:bg-gray-100'
              )}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* User footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-primary font-semibold">
            {user?.name?.[0] || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-gray-900 truncate">
              {user?.name || 'Bruker'}
            </div>
            <div className="text-xs text-gray-500 truncate">
              {user?.role === 'admin' ? 'Administrator' : 'Bruker'}
            </div>
          </div>
        </div>
        <Link
          href="/login"
          className="block w-full px-4 py-2 text-sm text-center text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Logg ut
        </Link>
      </div>
    </div>
  );
}
