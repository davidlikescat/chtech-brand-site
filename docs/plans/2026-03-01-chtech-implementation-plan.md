# CH테크 브랜드 사이트 구현 계획서

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** CH테크(볼트/너트 도소매) 종합 브랜드 사이트를 Next.js + 카페24 API 연동으로 구축

**Architecture:** Next.js 14 App Router + Tailwind CSS v4 + TypeScript. 카페24 REST API를 Route Handler로 프록시하여 상품 데이터를 ISR 캐싱. Vercel 무료 플랜 배포.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS v4, Pretendard 폰트, Resend (이메일), Cafe24 REST API

**Design Doc:** `docs/plans/2026-03-01-chtech-brand-site-design.md`

---

## Task 1: 프로젝트 초기 설정

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`
- Create: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- Create: `.env.local`, `.env.example`, `.gitignore`

**Step 1: Next.js 프로젝트 생성**

```bash
cd /Users/hh/Library/CloudStorage/GoogleDrive-davidlikessangria@gmail.com/My\ Drive/Python/017-01_landing_page
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

Expected: 프로젝트 파일 생성, `npm run dev`로 확인 가능

**Step 2: Pretendard 폰트 설정**

`src/app/layout.tsx`:
```tsx
import localFont from 'next/font/local'

const pretendard = localFont({
  src: '../fonts/PretendardVariable.woff2',
  display: 'swap',
  weight: '100 900',
  variable: '--font-pretendard',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
```

```bash
mkdir -p src/fonts
# Pretendard 폰트 다운로드
curl -L -o src/fonts/PretendardVariable.woff2 https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css
```

Note: CDN 링크로 대체 가능. `next/font/local` 대신 `<link>` 태그 사용도 가능.

**Step 3: 환경변수 파일 생성**

`.env.example`:
```env
# 카페24 API
CAFE24_MALL_ID=your_mall_id
CAFE24_CLIENT_ID=your_client_id
CAFE24_CLIENT_SECRET=your_client_secret
CAFE24_ACCESS_TOKEN=your_access_token

# 카페24 쇼핑몰 URL
NEXT_PUBLIC_CAFE24_SHOP_URL=https://your-shop.cafe24.com

# 이메일 (Resend)
RESEND_API_KEY=your_resend_api_key
QUOTE_NOTIFICATION_EMAIL=quote@chtech.co.kr
```

`.env.local` → 실제 값 입력 (gitignore 대상)

**Step 4: .gitignore 확인**

`.gitignore`에 `.env.local` 포함 확인

**Step 5: 개발 서버 실행 확인**

```bash
npm run dev
```
Expected: `http://localhost:3000`에서 Next.js 기본 페이지 확인

**Step 6: git init & 첫 커밋**

```bash
git init
git add .
git commit -m "chore: init Next.js 14 project with TypeScript + Tailwind"
```

---

## Task 2: 디자인 시스템 — Tailwind 커스텀 설정

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `src/app/globals.css`

**Step 1: Tailwind 커스텀 토큰 설정**

`tailwind.config.ts`:
```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1B2A4A',
          light: '#2D4A7A',
        },
        accent: '#E8A020',
        surface: '#F5F6F8',
        success: '#059669',
      },
      fontFamily: {
        sans: ['var(--font-pretendard)', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        'hero': ['3rem', { lineHeight: '1.1', fontWeight: '700' }],
        'section': ['2rem', { lineHeight: '1.2', fontWeight: '600' }],
        'card-title': ['1.25rem', { lineHeight: '1.4', fontWeight: '500' }],
        'spec': ['0.875rem', { lineHeight: '1.5', fontWeight: '500' }],
      },
    },
  },
  plugins: [],
};
export default config;
```

**Step 2: 글로벌 CSS 리셋 및 기본 스타일**

`src/app/globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply text-gray-900 bg-white;
  }

  h1 {
    @apply text-hero;
  }
  h2 {
    @apply text-section;
  }
  h3 {
    @apply text-card-title;
  }
}

@layer components {
  .btn-primary {
    @apply bg-accent text-white font-semibold px-6 py-3 rounded-lg
           hover:bg-amber-600 transition-colors duration-200;
  }
  .btn-secondary {
    @apply bg-primary text-white font-medium px-6 py-3 rounded-lg
           hover:bg-primary-light transition-colors duration-200;
  }
  .card {
    @apply bg-white rounded-xl border border-gray-200 p-4
           hover:shadow-lg transition-shadow duration-200;
  }
}
```

**Step 3: 개발 서버에서 스타일 반영 확인**

```bash
npm run dev
```

**Step 4: 커밋**

```bash
git add tailwind.config.ts src/app/globals.css
git commit -m "style: add design system tokens and component classes"
```

---

## Task 3: 공통 레이아웃 — Header & Footer

**Files:**
- Create: `src/components/layout/Header.tsx`
- Create: `src/components/layout/Footer.tsx`
- Create: `src/components/layout/MobileMenu.tsx`
- Modify: `src/app/layout.tsx`

**Step 1: Header 컴포넌트 생성**

`src/components/layout/Header.tsx`:
```tsx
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
          {/* 로고 */}
          <Link href="/" className="text-xl font-bold tracking-tight">
            CH테크
          </Link>

          {/* 데스크톱 네비게이션 */}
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

          {/* 모바일 메뉴 버튼 */}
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

      {/* 모바일 메뉴 */}
      {mobileOpen && <MobileMenu items={navItems} shopUrl={shopUrl} onClose={() => setMobileOpen(false)} />}
    </header>
  )
}
```

**Step 2: MobileMenu 컴포넌트 생성**

`src/components/layout/MobileMenu.tsx`:
```tsx
import Link from 'next/link'

interface MobileMenuProps {
  items: { href: string; label: string }[]
  shopUrl: string
  onClose: () => void
}

export default function MobileMenu({ items, shopUrl, onClose }: MobileMenuProps) {
  return (
    <div className="md:hidden bg-primary border-t border-primary-light">
      <div className="px-4 py-3 space-y-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block py-2 text-sm text-gray-200 hover:text-white"
            onClick={onClose}
          >
            {item.label}
          </Link>
        ))}
        <a
          href={shopUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block btn-primary text-sm text-center mt-2"
          onClick={onClose}
        >
          쇼핑몰 바로가기
        </a>
      </div>
    </div>
  )
}
```

**Step 3: Footer 컴포넌트 생성**

`src/components/layout/Footer.tsx`:
```tsx
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-primary text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 회사 정보 */}
          <div className="md:col-span-2">
            <h3 className="text-white text-lg font-bold mb-3">CH테크</h3>
            <p className="text-sm leading-relaxed">
              볼트, 너트, 패스너 전문 유통.<br />
              정확한 규격, 빠른 납품, 합리적 가격.
            </p>
            <div className="mt-4 text-sm space-y-1">
              <p>전화: 000-0000-0000</p>
              <p>이메일: info@chtech.co.kr</p>
              <p>주소: 서울특별시 OO구 OO로 000</p>
            </div>
          </div>

          {/* 빠른 링크 */}
          <div>
            <h4 className="text-white font-semibold mb-3">빠른 링크</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-white transition-colors">제품 카탈로그</Link></li>
              <li><Link href="/quote" className="hover:text-white transition-colors">견적요청</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">회사소개</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">문의하기</Link></li>
            </ul>
          </div>

          {/* 쇼핑몰 */}
          <div>
            <h4 className="text-white font-semibold mb-3">온라인 쇼핑</h4>
            <p className="text-sm mb-3">카페24 쇼핑몰에서 바로 주문하세요.</p>
            <a
              href={process.env.NEXT_PUBLIC_CAFE24_SHOP_URL || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm inline-block py-2 px-4"
            >
              쇼핑몰 바로가기
            </a>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} CH테크. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
```

**Step 4: layout.tsx에 Header/Footer 적용**

`src/app/layout.tsx` 수정:
```tsx
import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'CH테크 - 볼트/너트 전문 유통',
  description: '정확한 규격, 빠른 납품. 볼트, 너트, 패스너 전문 도소매 CH테크입니다.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="font-sans antialiased flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
```

**Step 5: 개발 서버에서 레이아웃 확인**

```bash
npm run dev
```
Expected: Header(다크 네이비, 내비게이션) + Footer(회사 정보) 렌더링

**Step 6: 커밋**

```bash
git add src/components/layout/ src/app/layout.tsx
git commit -m "feat: add Header, Footer, MobileMenu layout components"
```

---

## Task 4: 메인페이지 — 히어로 + 카테고리 + 신뢰요소

**Files:**
- Create: `src/components/home/HeroSection.tsx`
- Create: `src/components/home/CategoryGrid.tsx`
- Create: `src/components/home/TrustSection.tsx`
- Create: `src/components/home/B2BCtaSection.tsx`
- Modify: `src/app/page.tsx`

**Step 1: HeroSection 컴포넌트**

`src/components/home/HeroSection.tsx`:
```tsx
import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-3xl">
          <h1 className="text-4xl lg:text-hero mb-6">
            정확한 규격,<br />빠른 납품.
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-xl">
            볼트, 너트, 패스너 전문 도소매. 5,000여 종의 산업용 체결부품을
            합리적 가격에 공급합니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/products" className="btn-primary text-center">
              제품 카탈로그 보기
            </Link>
            <Link href="/quote" className="btn-secondary text-center border border-gray-500">
              견적요청
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
```

**Step 2: CategoryGrid 컴포넌트**

`src/components/home/CategoryGrid.tsx`:
```tsx
import Link from 'next/link'

const categories = [
  { name: '볼트', slug: 'bolts', icon: '🔩' },
  { name: '너트', slug: 'nuts', icon: '⚙️' },
  { name: '와셔', slug: 'washers', icon: '⭕' },
  { name: '앵커', slug: 'anchors', icon: '📌' },
  { name: '나사', slug: 'screws', icon: '🪛' },
  { name: '핀/리벳', slug: 'pins-rivets', icon: '📍' },
  { name: '특수체결', slug: 'special', icon: '🔧' },
  { name: '전체보기', slug: '', icon: '📋' },
]

export default function CategoryGrid() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center mb-10">제품 카테고리</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.slug ? `/products/${cat.slug}` : '/products'}
              className="card flex flex-col items-center py-6 hover:border-accent"
            >
              <span className="text-3xl mb-3">{cat.icon}</span>
              <span className="font-medium text-gray-800">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
```

Note: 이모지 아이콘은 MVP용. 2차에서 SVG 커스텀 아이콘으로 교체.

**Step 3: TrustSection 컴포넌트**

`src/components/home/TrustSection.tsx`:
```tsx
const stats = [
  { value: '5,000+', label: '취급 품목' },
  { value: '500+', label: '거래처' },
  { value: '15년+', label: '업력' },
  { value: '99%', label: '납기 준수율' },
]

export default function TrustSection() {
  return (
    <section className="py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center mb-10">CH테크를 선택하는 이유</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl lg:text-4xl font-bold text-accent mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

**Step 4: B2BCtaSection 컴포넌트**

`src/components/home/B2BCtaSection.tsx`:
```tsx
import Link from 'next/link'

export default function B2BCtaSection() {
  return (
    <section className="py-16 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-white mb-4">대량 구매가 필요하신가요?</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          B2B 고객을 위한 맞춤 견적을 제공합니다.
          수량, 규격, 납기에 맞춰 최적의 가격을 안내해 드립니다.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/quote" className="btn-primary text-center">
            견적요청 하기
          </Link>
          <Link href="/contact" className="btn-secondary text-center border border-gray-500">
            상담 문의
          </Link>
        </div>
      </div>
    </section>
  )
}
```

**Step 5: 메인 page.tsx 조합**

`src/app/page.tsx`:
```tsx
import HeroSection from '@/components/home/HeroSection'
import CategoryGrid from '@/components/home/CategoryGrid'
import TrustSection from '@/components/home/TrustSection'
import B2BCtaSection from '@/components/home/B2BCtaSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <TrustSection />
      <B2BCtaSection />
    </>
  )
}
```

**Step 6: 개발 서버에서 메인페이지 확인**

```bash
npm run dev
```
Expected: 히어로 → 카테고리 그리드 → 신뢰요소 → B2B CTA 순서로 렌더링

**Step 7: 커밋**

```bash
git add src/components/home/ src/app/page.tsx
git commit -m "feat: add main page sections (hero, categories, trust, B2B CTA)"
```

---

## Task 5: 회사소개 페이지

**Files:**
- Create: `src/app/about/page.tsx`

**Step 1: About 페이지 생성**

`src/app/about/page.tsx`:
```tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '회사소개 - CH테크',
  description: 'CH테크는 볼트, 너트, 패스너 전문 유통 기업입니다.',
}

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* 페이지 헤더 */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-primary mb-4">CH테크 소개</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          정확한 규격, 빠른 납품, 합리적 가격으로 산업 현장을 지원합니다.
        </p>
      </div>

      {/* 비전 */}
      <section className="mb-16">
        <h2 className="text-primary mb-6">비전과 미션</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="card p-8">
            <h3 className="text-accent mb-3">비전</h3>
            <p className="text-gray-600">
              대한민국 산업용 체결부품의 No.1 유통 파트너.
            </p>
          </div>
          <div className="card p-8">
            <h3 className="text-accent mb-3">미션</h3>
            <p className="text-gray-600">
              5,000여 종의 패스너를 정확한 규격과 빠른 납기로 공급하여
              고객의 생산성을 높입니다.
            </p>
          </div>
        </div>
      </section>

      {/* 연혁 */}
      <section className="mb-16">
        <h2 className="text-primary mb-6">연혁</h2>
        <div className="space-y-4">
          {[
            { year: '2024', desc: '온라인 쇼핑몰 오픈' },
            { year: '2020', desc: '취급 품목 5,000종 달성' },
            { year: '2015', desc: 'B2B 대량 납품 시스템 구축' },
            { year: '2010', desc: 'CH테크 설립' },
          ].map((item) => (
            <div key={item.year} className="flex items-start gap-4">
              <span className="text-accent font-bold text-lg min-w-[60px]">{item.year}</span>
              <span className="text-gray-700">{item.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 강점 */}
      <section>
        <h2 className="text-primary mb-6">핵심 강점</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { title: '정확한 규격', desc: 'KS, ISO, JIS 등 국제 표준 규격 완벽 대응' },
            { title: '빠른 납품', desc: '재고 보유 품목 당일 출고, 주문제작 최단 납기' },
            { title: '합리적 가격', desc: '제조사 직거래 기반 경쟁력 있는 가격 제공' },
          ].map((item) => (
            <div key={item.title} className="card p-6">
              <h3 className="text-primary mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
```

**Step 2: 개발 서버에서 확인**

```bash
npm run dev
# http://localhost:3000/about 확인
```

**Step 3: 커밋**

```bash
git add src/app/about/
git commit -m "feat: add about page with vision, history, strengths"
```

---

## Task 6: 카페24 API 클라이언트 구축

**Files:**
- Create: `src/lib/cafe24/client.ts`
- Create: `src/lib/cafe24/types.ts`
- Create: `src/app/api/products/route.ts`
- Create: `src/app/api/categories/route.ts`

**Step 1: 타입 정의**

`src/lib/cafe24/types.ts`:
```ts
export interface Cafe24Product {
  product_no: number
  product_code: string
  product_name: string
  price: string
  retail_price: string
  detail_image: string
  list_image: string
  small_image: string
  tiny_image: string
  product_tag: string
  description: string
  simple_description: string
  summary_description: string
  selling: string // T or F
  category: { category_no: number }[]
  created_date: string
  updated_date: string
}

export interface Cafe24Category {
  category_no: number
  category_depth: number
  parent_category_no: number
  category_name: string
  full_category_name: { 1?: string; 2?: string; 3?: string }
  product_count: number
}

export interface Cafe24ApiResponse<T> {
  products?: T[]
  categories?: T[]
  product?: T
  category?: T
}

export interface ProductListParams {
  category?: number
  product_name?: string
  limit?: number
  offset?: number
  since_product_no?: number
  selling?: 'T' | 'F'
}
```

**Step 2: API 클라이언트 생성**

`src/lib/cafe24/client.ts`:
```ts
import { Cafe24Product, Cafe24Category, ProductListParams } from './types'

const MALL_ID = process.env.CAFE24_MALL_ID!
const CLIENT_ID = process.env.CAFE24_CLIENT_ID!
const ACCESS_TOKEN = process.env.CAFE24_ACCESS_TOKEN!

const BASE_URL = `https://${MALL_ID}.cafe24api.com/api/v2`

async function cafe24Fetch<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`)
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value) url.searchParams.set(key, value)
    })
  }

  const res = await fetch(url.toString(), {
    headers: {
      'Authorization': `Bearer ${ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
      'X-Cafe24-Api-Version': '2024-06-01',
    },
  })

  if (!res.ok) {
    throw new Error(`Cafe24 API error: ${res.status} ${res.statusText}`)
  }

  return res.json()
}

export async function getProducts(params?: ProductListParams) {
  const queryParams: Record<string, string> = {
    limit: String(params?.limit || 24),
    selling: params?.selling || 'T',
  }
  if (params?.offset) queryParams.offset = String(params.offset)
  if (params?.category) queryParams.category = String(params.category)
  if (params?.product_name) queryParams.product_name = params.product_name
  if (params?.since_product_no) queryParams.since_product_no = String(params.since_product_no)

  const data = await cafe24Fetch<{ products: Cafe24Product[] }>('/products', queryParams)
  return data.products
}

export async function getProduct(productNo: number) {
  const data = await cafe24Fetch<{ product: Cafe24Product }>(`/products/${productNo}`)
  return data.product
}

export async function getCategories() {
  const data = await cafe24Fetch<{ categories: Cafe24Category[] }>('/categories')
  return data.categories
}

export async function getCategoryProducts(categoryNo: number, limit = 24, offset = 0) {
  const data = await cafe24Fetch<{ products: Cafe24Product[] }>(
    `/categories/${categoryNo}/products`,
    { limit: String(limit), offset: String(offset) }
  )
  return data.products
}
```

**Step 3: Products API Route 생성**

`src/app/api/products/route.ts`:
```ts
import { NextRequest, NextResponse } from 'next/server'
import { getProducts } from '@/lib/cafe24/client'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const category = searchParams.get('category')
  const search = searchParams.get('q')
  const limit = searchParams.get('limit')
  const offset = searchParams.get('offset')

  try {
    const products = await getProducts({
      category: category ? Number(category) : undefined,
      product_name: search || undefined,
      limit: limit ? Number(limit) : 24,
      offset: offset ? Number(offset) : 0,
    })

    return NextResponse.json({ products })
  } catch (error) {
    console.error('Products API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}
```

**Step 4: Categories API Route 생성**

`src/app/api/categories/route.ts`:
```ts
import { NextResponse } from 'next/server'
import { getCategories } from '@/lib/cafe24/client'

export async function GET() {
  try {
    const categories = await getCategories()
    return NextResponse.json({ categories })
  } catch (error) {
    console.error('Categories API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    )
  }
}
```

**Step 5: 커밋**

```bash
git add src/lib/cafe24/ src/app/api/
git commit -m "feat: add Cafe24 API client and proxy route handlers"
```

---

## Task 7: 제품 카탈로그 페이지

**Files:**
- Create: `src/app/products/page.tsx`
- Create: `src/app/products/[category]/page.tsx`
- Create: `src/components/products/ProductCard.tsx`
- Create: `src/components/products/CategorySidebar.tsx`
- Create: `src/components/products/SearchBar.tsx`
- Create: `src/components/products/Pagination.tsx`

**Step 1: ProductCard 컴포넌트**

`src/components/products/ProductCard.tsx`:
```tsx
import Image from 'next/image'
import type { Cafe24Product } from '@/lib/cafe24/types'

interface ProductCardProps {
  product: Cafe24Product
  shopUrl: string
}

export default function ProductCard({ product, shopUrl }: ProductCardProps) {
  const price = Number(product.price).toLocaleString('ko-KR')
  const productUrl = `${shopUrl}/product/detail.html?product_no=${product.product_no}`

  return (
    <div className="card group">
      {/* 이미지 */}
      <div className="aspect-square bg-surface rounded-lg mb-3 overflow-hidden relative">
        {product.list_image ? (
          <Image
            src={product.list_image}
            alt={product.product_name}
            fill
            className="object-contain p-2 group-hover:scale-105 transition-transform"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
            이미지 없음
          </div>
        )}
      </div>

      {/* 상품 정보 */}
      <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">
        {product.product_name}
      </h3>

      {product.summary_description && (
        <p className="text-xs text-gray-500 font-mono mb-2 line-clamp-1">
          {product.summary_description}
        </p>
      )}

      <p className="text-lg font-bold text-primary mb-3">
        {price}원
      </p>

      {/* CTA */}
      <a
        href={productUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block btn-primary text-sm text-center py-2"
      >
        구매하기
      </a>
    </div>
  )
}
```

**Step 2: SearchBar 컴포넌트**

`src/components/products/SearchBar.tsx`:
```tsx
'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

export default function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams(searchParams)
    if (query) {
      params.set('q', query)
    } else {
      params.delete('q')
    }
    params.delete('offset')
    router.push(`/products?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSearch} className="flex gap-2">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="상품명, 규격으로 검색 (예: M10 볼트)"
        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg
                   focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent
                   text-sm"
      />
      <button type="submit" className="btn-primary py-2 px-6 text-sm">
        검색
      </button>
    </form>
  )
}
```

**Step 3: Pagination 컴포넌트**

`src/components/products/Pagination.tsx`:
```tsx
'use client'

import { useRouter, useSearchParams } from 'next/navigation'

interface PaginationProps {
  currentOffset: number
  limit: number
  hasMore: boolean
}

export default function Pagination({ currentOffset, limit, hasMore }: PaginationProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentPage = Math.floor(currentOffset / limit) + 1

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams)
    const newOffset = (page - 1) * limit
    if (newOffset > 0) {
      params.set('offset', String(newOffset))
    } else {
      params.delete('offset')
    }
    router.push(`/products?${params.toString()}`)
  }

  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage <= 1}
        className="px-4 py-2 text-sm border rounded-lg disabled:opacity-30 hover:bg-surface transition-colors"
      >
        이전
      </button>
      <span className="text-sm text-gray-600">페이지 {currentPage}</span>
      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={!hasMore}
        className="px-4 py-2 text-sm border rounded-lg disabled:opacity-30 hover:bg-surface transition-colors"
      >
        다음
      </button>
    </div>
  )
}
```

**Step 4: CategorySidebar 컴포넌트**

`src/components/products/CategorySidebar.tsx`:
```tsx
import Link from 'next/link'
import type { Cafe24Category } from '@/lib/cafe24/types'

interface CategorySidebarProps {
  categories: Cafe24Category[]
  currentCategory?: string
}

export default function CategorySidebar({ categories, currentCategory }: CategorySidebarProps) {
  // depth=1만 사이드바에 표시 (대분류)
  const topCategories = categories.filter((c) => c.category_depth === 1)

  return (
    <nav className="w-full">
      <h3 className="text-primary font-semibold mb-4">카테고리</h3>
      <ul className="space-y-1">
        <li>
          <Link
            href="/products"
            className={`block px-3 py-2 rounded text-sm transition-colors
              ${!currentCategory ? 'bg-accent text-white' : 'hover:bg-surface'}`}
          >
            전체 제품
          </Link>
        </li>
        {topCategories.map((cat) => (
          <li key={cat.category_no}>
            <Link
              href={`/products/${cat.category_no}`}
              className={`block px-3 py-2 rounded text-sm transition-colors
                ${currentCategory === String(cat.category_no) ? 'bg-accent text-white' : 'hover:bg-surface'}`}
            >
              {cat.category_name}
              {cat.product_count > 0 && (
                <span className="text-xs text-gray-400 ml-1">({cat.product_count})</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
```

**Step 5: 제품 목록 페이지 (products/page.tsx)**

`src/app/products/page.tsx`:
```tsx
import type { Metadata } from 'next'
import { getProducts, getCategories } from '@/lib/cafe24/client'
import ProductCard from '@/components/products/ProductCard'
import CategorySidebar from '@/components/products/CategorySidebar'
import SearchBar from '@/components/products/SearchBar'
import Pagination from '@/components/products/Pagination'

export const metadata: Metadata = {
  title: '제품 카탈로그 - CH테크',
  description: '볼트, 너트, 와셔, 앵커 등 5,000여 종의 체결부품을 확인하세요.',
}

const LIMIT = 24

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { q?: string; offset?: string }
}) {
  const offset = Number(searchParams.offset || 0)
  const shopUrl = process.env.NEXT_PUBLIC_CAFE24_SHOP_URL || '#'

  const [products, categories] = await Promise.all([
    getProducts({
      product_name: searchParams.q,
      limit: LIMIT,
      offset,
    }),
    getCategories(),
  ])

  const hasMore = products.length === LIMIT

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-primary mb-8">제품 카탈로그</h1>

      {/* 검색 */}
      <div className="mb-8">
        <SearchBar />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* 사이드바 */}
        <aside className="lg:w-56 shrink-0">
          <CategorySidebar categories={categories} />
        </aside>

        {/* 상품 그리드 */}
        <div className="flex-1">
          {searchParams.q && (
            <p className="text-sm text-gray-500 mb-4">
              &quot;{searchParams.q}&quot; 검색 결과
            </p>
          )}

          {products.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              <p className="text-lg mb-2">상품이 없습니다</p>
              <p className="text-sm">다른 검색어로 시도해 보세요.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map((product) => (
                  <ProductCard
                    key={product.product_no}
                    product={product}
                    shopUrl={shopUrl}
                  />
                ))}
              </div>
              <Pagination currentOffset={offset} limit={LIMIT} hasMore={hasMore} />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
```

**Step 6: 카테고리별 제품 페이지**

`src/app/products/[category]/page.tsx`:
```tsx
import type { Metadata } from 'next'
import { getCategoryProducts, getCategories } from '@/lib/cafe24/client'
import ProductCard from '@/components/products/ProductCard'
import CategorySidebar from '@/components/products/CategorySidebar'
import Pagination from '@/components/products/Pagination'

const LIMIT = 24

export async function generateMetadata({ params }: { params: { category: string } }): Promise<Metadata> {
  const categories = await getCategories()
  const cat = categories.find((c) => c.category_no === Number(params.category))
  return {
    title: `${cat?.category_name || '카테고리'} - CH테크`,
    description: `${cat?.category_name || ''} 제품 목록을 확인하세요.`,
  }
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: { category: string }
  searchParams: { offset?: string }
}) {
  const categoryNo = Number(params.category)
  const offset = Number(searchParams.offset || 0)
  const shopUrl = process.env.NEXT_PUBLIC_CAFE24_SHOP_URL || '#'

  const [products, categories] = await Promise.all([
    getCategoryProducts(categoryNo, LIMIT, offset),
    getCategories(),
  ])

  const currentCat = categories.find((c) => c.category_no === categoryNo)
  const hasMore = products.length === LIMIT

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-primary mb-8">
        {currentCat?.category_name || '카테고리'}
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-56 shrink-0">
          <CategorySidebar categories={categories} currentCategory={params.category} />
        </aside>

        <div className="flex-1">
          {products.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              <p>이 카테고리에 등록된 상품이 없습니다.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map((product) => (
                  <ProductCard
                    key={product.product_no}
                    product={product}
                    shopUrl={shopUrl}
                  />
                ))}
              </div>
              <Pagination currentOffset={offset} limit={LIMIT} hasMore={hasMore} />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
```

**Step 7: 커밋**

```bash
git add src/app/products/ src/components/products/
git commit -m "feat: add product catalog with search, category filter, pagination"
```

---

## Task 8: 견적요청 페이지

**Files:**
- Create: `src/app/quote/page.tsx`
- Create: `src/app/api/quote/route.ts`

**Step 1: 견적요청 API Route**

`src/app/api/quote/route.ts`:
```ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { company, name, phone, email, items, message } = body

  // 필수 필드 검증
  if (!company || !name || !phone || !email || !items) {
    return NextResponse.json(
      { error: '필수 항목을 입력해주세요.' },
      { status: 400 }
    )
  }

  try {
    // Resend 또는 Nodemailer로 이메일 발송
    // MVP: console.log로 대체, 이메일 연동은 환경변수 설정 후
    console.log('견적요청 접수:', { company, name, phone, email, items, message })

    // TODO: Resend API 연동
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'noreply@chtech.co.kr',
    //   to: process.env.QUOTE_NOTIFICATION_EMAIL!,
    //   subject: `[견적요청] ${company} - ${name}`,
    //   html: `<p>회사: ${company}</p><p>담당자: ${name}</p>...`,
    // })

    return NextResponse.json({ success: true, message: '견적요청이 접수되었습니다.' })
  } catch (error) {
    console.error('Quote API error:', error)
    return NextResponse.json(
      { error: '견적요청 처리 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
```

**Step 2: 견적요청 페이지**

`src/app/quote/page.tsx`:
```tsx
'use client'

import { useState } from 'react'
import type { Metadata } from 'next'

// metadata는 클라이언트 컴포넌트에서 사용 불가 → layout 또는 별도 처리
// export const metadata: Metadata = { title: '견적요청 - CH테크' }

export default function QuotePage() {
  const [form, setForm] = useState({
    company: '',
    name: '',
    phone: '',
    email: '',
    items: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (res.ok) {
        setStatus('success')
        setForm({ company: '', name: '', phone: '', email: '', items: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-primary mb-4">견적요청</h1>
      <p className="text-gray-600 mb-8">
        필요한 제품과 수량을 알려주시면 빠르게 견적서를 보내드립니다.
      </p>

      {status === 'success' ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <p className="text-green-800 font-semibold text-lg mb-2">
            견적요청이 접수되었습니다!
          </p>
          <p className="text-green-600 text-sm">
            영업일 기준 1일 이내에 회신드리겠습니다.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-4 btn-primary text-sm"
          >
            추가 견적요청
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                회사명 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-sm"
                placeholder="(주)OO기업"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                담당자명 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-sm"
                placeholder="홍길동"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                연락처 <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-sm"
                placeholder="010-0000-0000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                이메일 <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-sm"
                placeholder="email@company.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              요청 품목 및 수량 <span className="text-red-500">*</span>
            </label>
            <textarea
              name="items"
              value={form.items}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-sm font-mono"
              placeholder={"예시:\nM10x30 육각볼트 SUS304 - 1,000개\nM10 너트 SUS304 - 1,000개\nM10 와셔 SUS304 - 2,000개"}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              추가 요청사항
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-sm"
              placeholder="납기, 포장, 인증서 등 추가 요청사항"
            />
          </div>

          {status === 'error' && (
            <p className="text-red-600 text-sm">오류가 발생했습니다. 다시 시도해주세요.</p>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-primary w-full disabled:opacity-50"
          >
            {status === 'loading' ? '전송 중...' : '견적요청 보내기'}
          </button>
        </form>
      )}
    </div>
  )
}
```

**Step 3: 견적요청 페이지 metadata (layout 방식)**

`src/app/quote/layout.tsx`:
```tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '견적요청 - CH테크',
  description: '볼트, 너트, 패스너 견적을 요청하세요. 영업일 기준 1일 이내 회신.',
}

export default function QuoteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
```

**Step 4: 확인**

```bash
npm run dev
# http://localhost:3000/quote 확인
```

**Step 5: 커밋**

```bash
git add src/app/quote/ src/app/api/quote/
git commit -m "feat: add quote request page with form and API route"
```

---

## Task 9: 문의하기 페이지

**Files:**
- Create: `src/app/contact/page.tsx`

**Step 1: Contact 페이지 생성**

`src/app/contact/page.tsx`:
```tsx
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '문의하기 - CH테크',
  description: 'CH테크에 문의하세요. 전화, 이메일, 방문 상담 안내.',
}

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-primary mb-4">문의하기</h1>
      <p className="text-gray-600 mb-12">
        제품이나 서비스에 대해 궁금한 점이 있으시면 연락해 주세요.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* 연락처 정보 */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-primary mb-2">전화 상담</h3>
            <p className="text-2xl font-bold text-accent mb-1">000-0000-0000</p>
            <p className="text-sm text-gray-500">평일 09:00 ~ 18:00 (점심 12:00 ~ 13:00)</p>
          </div>

          <div className="card p-6">
            <h3 className="text-primary mb-2">이메일</h3>
            <a href="mailto:info@chtech.co.kr" className="text-lg text-accent hover:underline">
              info@chtech.co.kr
            </a>
            <p className="text-sm text-gray-500 mt-1">영업일 기준 1일 이내 회신</p>
          </div>

          <div className="card p-6">
            <h3 className="text-primary mb-2">주소</h3>
            <p className="text-gray-700">서울특별시 OO구 OO로 000</p>
            <p className="text-sm text-gray-500 mt-1">방문 상담은 사전 예약 부탁드립니다.</p>
          </div>
        </div>

        {/* 견적요청 유도 */}
        <div className="bg-surface rounded-xl p-8 flex flex-col justify-center">
          <h3 className="text-primary text-xl mb-4">견적이 필요하신가요?</h3>
          <p className="text-gray-600 mb-6">
            필요한 품목과 수량을 알려주시면 빠르게 견적서를 보내드립니다.
            온라인으로 간편하게 견적을 요청하세요.
          </p>
          <Link href="/quote" className="btn-primary text-center">
            견적요청 바로가기
          </Link>
        </div>
      </div>
    </div>
  )
}
```

**Step 2: 확인 및 커밋**

```bash
npm run dev
# http://localhost:3000/contact 확인
git add src/app/contact/
git commit -m "feat: add contact page with phone, email, address info"
```

---

## Task 10: 메인페이지 — 베스트셀러 섹션 (카페24 연동)

**Files:**
- Create: `src/components/home/BestSellers.tsx`
- Modify: `src/app/page.tsx`

**Step 1: BestSellers 컴포넌트 (서버 컴포넌트)**

`src/components/home/BestSellers.tsx`:
```tsx
import { getProducts } from '@/lib/cafe24/client'
import ProductCard from '@/components/products/ProductCard'

export default async function BestSellers() {
  const shopUrl = process.env.NEXT_PUBLIC_CAFE24_SHOP_URL || '#'

  let products
  try {
    products = await getProducts({ limit: 8 })
  } catch {
    // API 연결 전 fallback
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-10">인기 제품</h2>
          <p className="text-center text-gray-500">카페24 연동 후 표시됩니다.</p>
        </div>
      </section>
    )
  }

  if (!products || products.length === 0) return null

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center mb-10">인기 제품</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.product_no}
              product={product}
              shopUrl={shopUrl}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
```

**Step 2: page.tsx에 BestSellers 추가**

`src/app/page.tsx` 수정:
```tsx
import HeroSection from '@/components/home/HeroSection'
import CategoryGrid from '@/components/home/CategoryGrid'
import BestSellers from '@/components/home/BestSellers'
import TrustSection from '@/components/home/TrustSection'
import B2BCtaSection from '@/components/home/B2BCtaSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <BestSellers />
      <TrustSection />
      <B2BCtaSection />
    </>
  )
}
```

**Step 3: 커밋**

```bash
git add src/components/home/BestSellers.tsx src/app/page.tsx
git commit -m "feat: add best sellers section with Cafe24 API integration"
```

---

## Task 11: next.config 설정 + 빌드 확인

**Files:**
- Modify: `next.config.ts`

**Step 1: next.config 설정**

`next.config.ts`:
```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.cafe24.com',
      },
      {
        protocol: 'https',
        hostname: '*.cafe24img.com',
      },
    ],
  },
}

export default nextConfig
```

**Step 2: 빌드 테스트**

```bash
npm run build
```
Expected: 빌드 성공 (카페24 API 없이도 fallback으로 빌드 가능)

**Step 3: 커밋**

```bash
git add next.config.ts
git commit -m "chore: configure Next.js image domains for Cafe24"
```

---

## Task 12: Vercel 배포 준비 + 최종 정리

**Files:**
- Create: `vercel.json` (optional)
- Verify: `.env.example`

**Step 1: vercel.json (선택사항)**

배포 시 특별 설정 필요 없으면 생략. Next.js는 Vercel 기본 설정으로 배포됨.

**Step 2: 최종 빌드 확인**

```bash
npm run build && npm run start
```
Expected: `http://localhost:3000`에서 전체 페이지 동작 확인

**Step 3: Vercel 배포**

```bash
# Vercel CLI 설치 (없으면)
npm i -g vercel

# 배포
vercel
```
- Vercel 대시보드에서 환경변수 설정 필요 (CAFE24_*, NEXT_PUBLIC_CAFE24_SHOP_URL 등)

**Step 4: 최종 커밋**

```bash
git add -A
git commit -m "chore: finalize MVP for deployment"
```

---

## 요약: Task 순서

| Task | 내용 | 의존성 |
|------|------|--------|
| 1 | 프로젝트 초기 설정 (Next.js + Tailwind + TS) | 없음 |
| 2 | 디자인 시스템 (Tailwind 커스텀) | Task 1 |
| 3 | Header + Footer 레이아웃 | Task 2 |
| 4 | 메인페이지 (히어로, 카테고리, 신뢰, B2B) | Task 3 |
| 5 | 회사소개 페이지 | Task 3 |
| 6 | 카페24 API 클라이언트 | Task 1 |
| 7 | 제품 카탈로그 페이지 | Task 3, 6 |
| 8 | 견적요청 페이지 | Task 3 |
| 9 | 문의하기 페이지 | Task 3 |
| 10 | 베스트셀러 섹션 (API 연동) | Task 4, 6 |
| 11 | next.config + 빌드 확인 | Task 7 |
| 12 | Vercel 배포 | Task 11 |

**병렬 실행 가능:**
- Task 4 + Task 5 + Task 8 + Task 9 (모두 Task 3에만 의존)
- Task 6은 Task 1 이후 독립 실행 가능
