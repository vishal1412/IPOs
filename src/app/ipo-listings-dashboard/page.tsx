import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import IPODashboardInteractive from './components/IPODashboardInteractive';

export const metadata: Metadata = {
  title: 'IPO Listings Dashboard - IPO Tracker Pro',
  description:
    'Real-time tracking and filtering of all IPOs with actionable status updates. Access comprehensive company profiles, GMP trends, subscription monitoring, and advanced filtering tools for informed investment decisions.',
};

export default function IPOListingsDashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <IPODashboardInteractive />
    </main>
  );
}