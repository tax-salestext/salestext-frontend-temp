import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-light to-white">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Image 
              src="/images/salestext-tax-logo-light.svg" 
              alt="Salestext Tax"
              width={240}
              height={80}
              priority
            />
          </div>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="ghost">Logg inn</Button>
            </Link>
            <Link href="/signup">
              <Button variant="primary">Kom i gang</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Digital løsning for trygg og strukturert<br />
            håndtering av skattemessig behandling av tap
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Vi bistår eiere og långivere med å få oversikt over skattemessig behandling av endelige tap i tråd med gjeldende skatteregler. 
            AI-drevet analyse og komplett håndtering av prosessen.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/signup">
              <Button variant="primary" size="lg">
                Opprett gratis konto
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="secondary" size="lg">
                Logg inn
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-3xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2">AI-drevet analyse</h3>
            <p className="text-gray-600">
              Avansert AI vurderer dokumentene dine opp mot sentrale kriterier i skatteregelverket
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-3xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">Skattemessig effekt på hele tapet</h3>
            <p className="text-gray-600">
              Få fradrag for hele tapet - ikke bare 22% som ved vanlig aksjetap. Dette kan bety hundretusenvis i besparelse
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2">Rask prosess</h3>
            <p className="text-gray-600">
              Analysen ferdigstilles normalt innen 48 timer. Vi legger til rette for kommunikasjon med Skatteetaten via Altinn
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-3xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-2">Trygt og sikkert</h3>
            <p className="text-gray-600">
              BankID-autentisering, Maskinporten-integrasjon, og GDPR-compliant datahåndtering
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Full transparens</h3>
            <p className="text-gray-600">
              Se nøyaktig hvordan AI vurderer saken din, med detaljert gjennomgang av hvert kriterium
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-3xl mb-4">💵</div>
            <h3 className="text-xl font-semibold mb-2">Suksesshonorar</h3>
            <p className="text-gray-600">
              Honorar beregnes som 30% av eventuell skattebesparelse basert på endelig skatteoppgjør. Dersom det ikke oppstår redusert skatt, faktureres det ikke honorar
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>© 2024 Salestext AS - FLI Org.nr: [DITT ORG.NR]</p>
            <p className="mt-2 text-sm">
              Digital løsning for skattemessig behandling av tap
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
