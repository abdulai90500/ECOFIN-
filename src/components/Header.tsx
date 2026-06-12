"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header style={{ backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--bg-offset)', padding: '1rem 0', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
          <Image src="/logo.jpg" alt="ECOFIN Logo" width={80} height={28} style={{ objectFit: 'contain' }} />
        </Link>
        
        <button 
          className="mobile-menu-btn" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={`nav-links ${isOpen ? 'open' : ''}`}>
          <Link href="/" style={{ fontWeight: 600, color: 'var(--text-main)' }} onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about" style={{ fontWeight: 600, color: 'var(--text-main)' }} onClick={() => setIsOpen(false)}>About</Link>
          <Link href="/services" style={{ fontWeight: 600, color: 'var(--text-main)' }} onClick={() => setIsOpen(false)}>Services</Link>
          <Link href="/projects" style={{ fontWeight: 600, color: 'var(--text-main)' }} onClick={() => setIsOpen(false)}>Experience</Link>
          <Link href="/contact" style={{ fontWeight: 600, color: 'var(--text-main)' }} onClick={() => setIsOpen(false)}>Contact</Link>
          <Link href="/contact" className="btn btn-primary" onClick={() => setIsOpen(false)}>
            Get in Touch
          </Link>
        </nav>
      </div>
    </header>
  );
}
