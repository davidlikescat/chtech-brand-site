'use client'

import { useState } from 'react'

export default function QuotePage() {
  const [form, setForm] = useState({
    company: '', name: '', phone: '', email: '', items: '', message: '',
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
      <p className="text-gray-600 mb-8">필요한 제품과 수량을 알려주시면 빠르게 견적서를 보내드립니다.</p>

      {status === 'success' ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <p className="text-green-800 font-semibold text-lg mb-2">견적요청이 접수되었습니다!</p>
          <p className="text-green-600 text-sm">영업일 기준 1일 이내에 회신드리겠습니다.</p>
          <button onClick={() => setStatus('idle')} className="mt-4 btn-primary text-sm">추가 견적요청</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">회사명 <span className="text-red-500">*</span></label>
              <input type="text" name="company" value={form.company} onChange={handleChange} required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-sm" placeholder="(주)OO기업" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">담당자명 <span className="text-red-500">*</span></label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-sm" placeholder="홍길동" />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">연락처 <span className="text-red-500">*</span></label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-sm" placeholder="010-0000-0000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">이메일 <span className="text-red-500">*</span></label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-sm" placeholder="email@company.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">요청 품목 및 수량 <span className="text-red-500">*</span></label>
            <textarea name="items" value={form.items} onChange={handleChange} required rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-sm font-mono"
              placeholder={"예시:\nM10x30 육각볼트 SUS304 - 1,000개\nM10 너트 SUS304 - 1,000개\nM10 와셔 SUS304 - 2,000개"} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">추가 요청사항</label>
            <textarea name="message" value={form.message} onChange={handleChange} rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-sm"
              placeholder="납기, 포장, 인증서 등 추가 요청사항" />
          </div>
          {status === 'error' && <p className="text-red-600 text-sm">오류가 발생했습니다. 다시 시도해주세요.</p>}
          <button type="submit" disabled={status === 'loading'} className="btn-primary w-full disabled:opacity-50">
            {status === 'loading' ? '전송 중...' : '견적요청 보내기'}
          </button>
        </form>
      )}
    </div>
  )
}
