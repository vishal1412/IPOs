import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import AllotmentCenterInteractive from './components/AllotmentCenterInteractive';

export const metadata: Metadata = {
  title: 'Allotment Status Center - IPO Tracker Pro',
  description: 'Check your IPO allotment status across all major registrars with real-time updates. Direct access to Link Intime, KFin Technologies, Bigshare Services, and other registrar portals for instant allotment verification.',
};

export default function AllotmentStatusCenterPage() {
  return (
    <>
      <Header />
      <AllotmentCenterInteractive />
    </>
  );
}