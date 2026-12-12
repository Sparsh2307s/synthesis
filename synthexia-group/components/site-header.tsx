'use client';
import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { divisions, navItems } from '@/lib/data';
import { BrandMark } from './brand-mark';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <BrandMark />
        <nav className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navItems.map(item => item.mega ? (
            <div className="nav-mega-wrap" key={item.label} onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
              <button className="nav-link nav-trigger" onClick={() => setMega(v => !v)} aria-expanded={mega}>{item.label}<ChevronDown size={14}/></button>
              {mega && <div className="mega-panel"><div className="mega-intro"><span className="eyebrow">OUR BUSINESSES</span><h3>One group.<br/>Nine capabilities.</h3><p>Connected expertise for a changing world.</p><a href="#businesses" onClick={() => {setMega(false);setOpen(false)}}>Explore all divisions <ArrowUpRight size={15}/></a></div><div className="mega-grid">{divisions.map(d => <a key={d.slug} href={`/businesses/${d.slug}`} onClick={() => {setMega(false);setOpen(false)}}><span>{d.number}</span>{d.name}<ArrowUpRight size={13}/></a>)}</div></div>}
            </div>
          ) : <a className="nav-link" key={item.label} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let&apos;s talk <ArrowUpRight size={15}/></a>
        </nav>
        <button className="mobile-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(v => !v)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </header>
  );
}
