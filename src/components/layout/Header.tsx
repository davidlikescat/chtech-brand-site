'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import MobileMenu from './MobileMenu'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'

const navItems = [
  { href: '/', label: '홈' },
  { href: '/products', label: '카탈로그' },
  { href: '/about', label: '회사소개' },
  { href: '/quote', label: '견적요청' },
  { href: '/contact', label: '문의하기' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { totalCount } = useCart()
  const { user, isLoggedIn, logout } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="relative z-50 px-4 py-8 bg-[#000000]">
      <div className="max-w-7xl mx-auto">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center font-black text-black group-hover:scale-110 transition-transform text-lg">
                C
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">
                CH TECH
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-10">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-black text-text-muted hover:text-white transition-colors uppercase tracking-widest"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/cart"
                className="relative btn-modern-primary text-xs py-2.5 px-8 uppercase tracking-tighter"
              >
                장바구니
                {totalCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalCount}
                  </span>
                )}
              </Link>
              {isLoggedIn ? (
                <div className="flex items-center gap-3">
                  <span className="text-xs text-text-muted font-bold">{user?.name}님</span>
                  <button
                    onClick={logout}
                    className="text-xs text-text-muted hover:text-white transition-colors uppercase tracking-widest font-bold"
                  >
                    로그아웃
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="btn-modern-outline text-xs py-2.5 px-6 uppercase tracking-tighter"
                >
                  로그인
                </Link>
              )}
            </nav>

            <div className="flex items-center gap-3 md:hidden">
              {isLoggedIn ? (
                <span className="text-[10px] text-text-muted font-bold">{user?.name}</span>
              ) : (
                <Link href="/login" className="text-xs text-text-muted font-bold">
                  로그인
                </Link>
              )}
              <Link href="/cart" className="relative p-2 text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                {totalCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {totalCount}
                  </span>
                )}
              </Link>
              <button
                className="p-2 text-white"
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
        </div>
      </div>

      {mobileOpen && <MobileMenu items={navItems} onClose={() => setMobileOpen(false)} />}
    </header>
  )
}
