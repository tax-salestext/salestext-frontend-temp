'use client';

import { useAuth } from '@/lib/hooks/useAuth';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Oversikt</h1>
        <p className="text-gray-600 mt-2">Velkommen, {user?.name || 'Bruker'}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white">
          <div className="text-sm font-medium text-gray-500">Totale saker</div>
          <div className="text-3xl font-bold text-gray-900 mt-2">0</div>
          <div className="text-sm text-success mt-2">+0 denne måneden</div>
        </Card>

        <Card className="bg-white">
          <div className="text-sm font-medium text-gray-500">Under behandling</div>
          <div className="text-3xl font-bold text-gray-900 mt-2">0</div>
        </Card>

        <Card className="bg-white">
          <div className="text-sm font-medium text-gray-500">Godkjente</div>
          <div className="text-3xl font-bold text-gray-900 mt-2">0</div>
        </Card>

        <Card className="bg-white">
          <div className="text-sm font-medium text-gray-500">Estimert gevinst</div>
          <div className="text-3xl font-bold text-gray-900 mt-2">0 kr</div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="mb-8">
        <CardHeader>Kom i gang</CardHeader>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="font-semibold text-lg mb-2">📁 Opprett ny sak</h3>
            <p className="text-gray-600 mb-4">
              Start prosessen med å registrere et konkurstap og få vurdert om du kvalifiserer for § 6-2 fradrag.
            </p>
            <Link href="/dashboard/cases/new">
              <Button variant="primary">Opprett sak</Button>
            </Link>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="font-semibold text-lg mb-2">✓ Gi samtykke til Altinn</h3>
            <p className="text-gray-600 mb-4">
              Gi oss tilgang til å hente din skattedata fra Skatteetaten via Altinn for automatisk behandling.
            </p>
            <Link href="/dashboard/consent">
              <Button variant="secondary">Administrer samtykke</Button>
            </Link>
          </div>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>Siste aktivitet</CardHeader>
        <div className="text-center py-12 text-gray-500">
          <p>Ingen aktivitet ennå</p>
          <p className="text-sm mt-2">Opprett din første sak for å komme i gang</p>
        </div>
      </Card>
    </div>
  );
}
