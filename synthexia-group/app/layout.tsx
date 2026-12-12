import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { IntroOverlay } from '@/components/intro-overlay';

export const metadata: Metadata = {
  metadataBase: new URL('https://synthexia-group.in'),
  title: { default: 'Synthexia Group | Building the future through innovation', template: '%s | Synthexia Group' },
  description: 'Synthexia Group is a global business group headquartered in India, bringing together technology, software, AI, digital, cybersecurity, cloud and consulting capabilities.',
  openGraph: { title: 'Synthexia Group', description: 'Building the future through innovation', url: 'https://synthexia-group.in', siteName: 'Synthexia Group', type: 'website' },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><IntroOverlay/><SiteHeader/>{children}<footer className="site-footer"><div className="wrap footer-main"><div><a className="footer-brand" href="#top">SYNTHEXIA <span>GROUP</span></a><p>Building the future<br/>through innovation</p></div><div className="footer-links"><a href="#about">About</a><a href="/founder">Founder</a><a href="#businesses">Businesses</a><a href="#careers">Careers</a><a href="#contact">Contact</a></div><div className="footer-meta"><span>HEADQUARTERS · INDIA</span><a href="tel:+919691912491">+91 96919 12491</a><a href="https://synthexia-group.in">synthexia-group.in</a></div></div><div className="wrap footer-bottom"><span>© 2026 Synthexia Group. All rights reserved.</span><span>Built for what&apos;s next.</span></div></footer></body></html>;
}
