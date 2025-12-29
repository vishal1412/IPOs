import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import AdvisoryInteractive from './components/AdvisoryInteractive';

export const metadata: Metadata = {
  title: 'IPO Advisory Services - IPO Tracker Pro',
  description: 'Expert IPO listing services with comprehensive support from documentation to post-listing. Join 150+ successful companies with 98.7% success rate. SEBI registered advisors with proven track record.',
};

export default function AdvisoryServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <AdvisoryInteractive />
      </main>
      
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-6 text-sm text-text-secondary">
              <a href="/homepage" className="hover:text-primary transition-colors duration-300">
                Home
              </a>
              <span>•</span>
              <a href="/ipo-listings-dashboard" className="hover:text-primary transition-colors duration-300">
                IPO Dashboard
              </a>
              <span>•</span>
              <a href="/ipo-calendar" className="hover:text-primary transition-colors duration-300">
                IPO Calendar
              </a>
              <span>•</span>
              <a href="/allotment-status-center" className="hover:text-primary transition-colors duration-300">
                Allotment Status
              </a>
            </div>
            
            <div className="text-xs text-text-secondary space-y-2">
              <p>
                <strong>Disclaimer:</strong> IPO Tracker Pro advisory services are provided for informational purposes. All investment decisions should be made after consulting with qualified financial advisors. Past performance does not guarantee future results.
              </p>
              <p>
                <strong>Risk Warning:</strong> Investing in IPOs involves substantial risk including loss of principal. Please read all offering documents carefully before making investment decisions.
              </p>
              <p>
                SEBI Registration: INZ000123456 | Compliance Officer: compliance@ipotrackerpro.com
              </p>
            </div>
            
            <div className="pt-4 border-t border-border">
              <p className="text-sm text-text-secondary">
                © {new Date().getFullYear()} IPO Tracker Pro. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}