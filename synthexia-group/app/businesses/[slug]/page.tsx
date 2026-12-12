import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { divisions } from '@/lib/data';
import Link from 'next/link';

export function generateStaticParams() { return divisions.map(d => ({ slug: d.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const division = divisions.find(d => d.slug === slug);
  if (!division) return { title: 'Business division not found' };
  return { title: division.name, description: division.summary };
}
export default async function DivisionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const division = divisions.find(d => d.slug === slug);
  if (!division) notFound();
  return <main className="division-detail-page">
    <section className="division-detail-hero"><div className="hero-grid"/><div className="wrap division-detail-content"><Link href="/#businesses" className="back-link"><ArrowLeft size={15}/> All business divisions</a><span className="eyebrow">SYNTHEXIA GROUP · BUSINESS DIVISION {division.number}</span><h1>{division.name}</h1><p>{division.summary}</p><Link className="button button-primary" href="/#contact">Discuss an opportunity <ArrowUpRight size={16}/></Link></div></section>
    <section className="section"><div className="wrap division-detail-grid"><div><span className="eyebrow">OUR CAPABILITY</span><h2>Focused expertise.<br/><span className="muted-heading">Connected perspective.</span></h2></div><div><p className="lead">This division is part of Synthexia Group&apos;s connected business ecosystem. Our aim is to understand the opportunity, define a thoughtful approach and build towards practical outcomes.</p><div className="tag-list detail-tags">{division.tags.map(tag => <span key={tag}>{tag}</span>)}</div><p className="detail-note">Service scope, case studies and team information will be published as they are formally established and approved.</p></div></div></section>
    <section className="division-detail-cta"><div className="wrap"><span className="eyebrow">LET&apos;S EXPLORE WHAT&apos;S POSSIBLE</span><h2>Have a challenge<br/>in mind?</h2><Link className="button button-primary" href="/#contact">Contact Synthexia Group <ArrowUpRight size={16}/></Link></div></section>
  </main>;
}
