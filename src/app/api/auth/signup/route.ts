import { NextResponse } from 'next/server'
import { createCustomer, searchCustomerByEmail } from '@/lib/cafe24/client'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { member_id, password, name, email, phone } = body

    if (!member_id || !password || !name || !email || !phone) {
      return NextResponse.json({ error: '모든 필드를 입력해주세요.' }, { status: 400 })
    }

    // 이메일 중복 확인
    const existing = await searchCustomerByEmail(email)
    if (existing) {
      return NextResponse.json({ error: '이미 가입된 이메일입니다.' }, { status: 409 })
    }

    // 카페24에 고객 생성
    const customer = await createCustomer({
      member_id,
      passwd: password,
      name,
      email,
      phone,
    })

    return NextResponse.json({
      user: {
        member_id: customer.member_id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
      },
    })
  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: '회원가입 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' },
      { status: 500 }
    )
  }
}
