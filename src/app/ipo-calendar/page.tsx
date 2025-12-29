import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import IPOCalendarInteractive from './components/IPOCalendarInteractive';

export const metadata: Metadata = {
  title: 'IPO Calendar - IPO Tracker Pro',
  description: 'Timeline-based view of IPO market activity with subscription status monitoring. Track opening dates, closing dates, allotment dates, and listing dates across all active IPOs with real-time updates.',
};

export default function IPOCalendarPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-20 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-primary"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-heading font-bold text-text-primary">
                  IPO Calendar
                </h1>
                <p className="text-sm font-mono text-text-intelligent mt-1">
                  Real-time tracking of IPO lifecycle events
                </p>
              </div>
            </div>
            <p className="text-base text-text-secondary max-w-3xl">
              Monitor all IPO activities with our comprehensive calendar system. Track opening dates, closing dates, allotment schedules, and listing dates across mainboard and SME segments with live subscription status updates.
            </p>
          </div>

          <IPOCalendarInteractive />
        </div>
      </main>
    </>
  );
}