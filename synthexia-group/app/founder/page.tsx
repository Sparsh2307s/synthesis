import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, GraduationCap, Linkedin, Sparkles, Target } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Founder & CEO | Sparsh Sharma',
  description: 'Meet Sparsh Sharma, Founder and Chief Executive Officer of Synthexia Group.',
};

export default function FounderPage() {
  return (
    <main className="founder-page">
      <section className="founder-hero">
        <div className="founder-ambient" aria-hidden="true" />
        <div className="wrap founder-hero-grid">
          <div className="founder-photo-frame">
            <div className="founder-photo-glow" />
            <Image
              src="/founder/sparsh-sharma.webp"
              alt="Sparsh Sharma, Founder and CEO of Synthexia Group"
              width={1152}
              height={1536}
              priority
              className="founder-photo"
              sizes="(max-width: 760px) 90vw, 46vw"
            />
            <div className="founder-photo-caption"><span>SYNTHEXIA GROUP</span><span>FOUNDER PROFILE · 01</span></div>
          </div>

          <div className="founder-intro">
            <Link href="/" className="founder-back"><ArrowLeft size={14} /> Back to home</Link>
            <div className="eyebrow founder-eyebrow"><span /> THE VISION BEHIND SYNTHEXIA GROUP</div>
            <h1>MR. <span>SPARSH<br className="founder-break" /> SHARMA</span></h1>
            <p className="founder-role">FOUNDER &amp; CHIEF EXECUTIVE OFFICER</p>
            <div className="founder-rule" />
            <p className="founder-lead">Building the future through innovation.</p>
            <p className="founder-summary">
              Sparsh Sharma is the Founder and Chief Executive Officer of Synthexia Group. With a strong interest in technology, artificial intelligence, entrepreneurship and business, he is working towards building an organization shaped by innovation and long-term ambition.
            </p>
            <a className="founder-linkedin" href="https://www.linkedin.com/in/sparsh-sharma-689027429" target="_blank" rel="noreferrer">
              <Linkedin size={17} /> Connect on LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section className="founder-story section">
        <div className="wrap founder-story-grid">
          <div>
            <span className="eyebrow">01 / ABOUT THE FOUNDER</span>
            <h2>A journey shaped by <em>curiosity</em> and ambition.</h2>
          </div>
          <div className="founder-story-copy">
            <p>Sparsh’s interests span software development, artificial intelligence, finance, entrepreneurship and business leadership. He believes technology can open new possibilities when it is guided by thoughtful ideas and a clear purpose.</p>
            <p>Through Synthexia Group, he aims to bring together multiple business capabilities under one identity and develop the group into a multinational organization with a meaningful presence across technology and other industries.</p>
          </div>
        </div>
      </section>

      <section className="founder-education">
        <div className="wrap">
          <div className="eyebrow">02 / EDUCATION</div>
          <h2>Learning today.<br /><em>Building for tomorrow.</em></h2>
          <div className="education-list">
            <article className="education-item">
              <div className="education-icon"><GraduationCap size={22} /></div>
              <div><span className="education-label">CURRENTLY PURSUING</span><h3>B.Tech — Computer Science &amp; Engineering</h3><p>Specialization in Artificial Intelligence &amp; Machine Learning (AI/ML)</p><strong>Lovely Professional University · Punjab, India</strong></div>
            </article>
            <article className="education-item">
              <div className="education-icon"><GraduationCap size={22} /></div>
              <div><span className="education-label">SECONDARY EDUCATION</span><h3>Secondary Education</h3><p>Shri Satya Sai School of Education</p><strong>Satwas, District Dewas · Madhya Pradesh</strong></div>
            </article>
          </div>
        </div>
      </section>

      <section className="founder-vision section">
        <div className="wrap">
          <div className="eyebrow">03 / DIRECTION &amp; PURPOSE</div>
          <div className="founder-vision-grid">
            <div><h2>Driven by ideas.<br /><em>Focused on what’s next.</em></h2><p>The ambition is to grow Synthexia Group into a multinational group of businesses, develop successful ventures and contribute to the future of AI and technology.</p></div>
            <div className="founder-values">
              <div><Sparkles size={20}/><span><strong>Innovation</strong><small>Exploring ideas and emerging technologies.</small></span></div>
              <div><Target size={20}/><span><strong>Entrepreneurship</strong><small>Building businesses with purpose and direction.</small></span></div>
              <div><GraduationCap size={20}/><span><strong>Continuous learning</strong><small>Growing through curiosity, knowledge and practice.</small></span></div>
            </div>
          </div>
          <blockquote>“Building the future through innovation.”<cite>— Sparsh Sharma</cite></blockquote>
        </div>
      </section>

      <section className="founder-cta">
        <div className="wrap founder-cta-inner"><div><span className="eyebrow">CONNECT WITH SYNTHEXIA GROUP</span><h2>Let’s build what’s next.</h2></div><Link className="button button-primary" href="/#contact">Get in touch <ArrowUpRight size={16}/></Link></div>
      </section>
    </main>
  );
}
