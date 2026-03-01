'use client'

import Link from 'next/link'
import { useState } from 'react'
import MobileMenu from './MobileMenu'

const navItems = [
  { href: '/', label: '홈' },
  { href: '/products', label: '제품' },
  { href: '/about', label: '회사소개' },
  { href: '/quote', label: '견적요청' },
  { href: '/contact', label: '문의하기' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const shopUrl = process.env.NEXT_PUBLIC_CAFE24_SHOP_URL || '#'

  return (
    <header className="bg-primary text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold tracking-tight">
            CH테크
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-gray-200 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm py-2 px-4"
            >
              쇼핑몰 바로가기
            </a>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="메뉴 열기"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && <MobileMenu items={navItems} shopUrl={shopUrl} onClose={() => setMobileOpen(false)} />}
    </header>
  )
}
