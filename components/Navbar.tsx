'use client';

import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { FaUserShield } from 'react-icons/fa';

export default function Navbar() {
  const { data: session } = useSession();
  return (
    <nav className="sticky top-0 z-50 glass-card">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-white glow-text">
          Devlink
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/" className="text-white/90 hover:text-white transition-all font-medium">
            Home
          </Link>
          <Link href="/about" className="text-white/90 hover:text-white transition-all font-medium">
            About
          </Link>
          <Link href="/services" className="text-white/90 hover:text-white transition-all font-medium">
            Services
          </Link>
          <Link href="/portfolio" className="text-white/90 hover:text-white transition-all font-medium">
            Portfolio
          </Link>
          <Link href="/case-studies" className="text-white/90 hover:text-white transition-all font-medium">
            Case Studies
          </Link>
          <Link href="/blog" className="text-white/90 hover:text-white transition-all font-medium">
            Blog
          </Link>
          <Link href="/guestbook" className="text-white/90 hover:text-white transition-all font-medium">
            Guestbook
          </Link>
          <Link href="/contact" className="text-white/90 hover:text-white transition-all font-medium">
            Contact
          </Link>
          {session?.user?.isAdmin && (
            <Link href="/admin" className="text-emerald-400 hover:text-emerald-300 transition-all font-medium flex items-center gap-1">
              <FaUserShield />
              Admin
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
