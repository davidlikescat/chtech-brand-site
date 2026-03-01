import { NextResponse } from 'next/server'
import { searchCustomerByEmail } from '@/lib/cafe24/client'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json({ error: '이메일과 비밀번호를 입력해주세요.' }, { status: 400 })
    }

    // 카페24에서 고객 검색
    const customer = await searchCustomerByEmail(email)
    if (!customer) {
      return NextResponse.json({ error: '등록되지 않은 이메일입니다.' }, { status: 401 })
    }

    // MVP: 카페24 고객 정보가 존재하면 로그인 허용
    // 프로덕션에서는 카페24 OAuth 또는 별도 인증 시스템 필요
    return NextResponse.json({
      user: {
        member_id: customer.member_id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
      },
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: '로그인 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' },
      { status: 500 }
    )
  }
}
