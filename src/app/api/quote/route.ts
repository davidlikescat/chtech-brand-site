import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { company, name, phone, email, items, message } = body

  if (!company || !name || !phone || !email || !items) {
    return NextResponse.json({ error: '필수 항목을 입력해주세요.' }, { status: 400 })
  }

  try {
    // MVP: log to console. Email integration (Resend) to be added later.
    console.log('견적요청 접수:', { company, name, phone, email, items, message })
    return NextResponse.json({ success: true, message: '견적요청이 접수되었습니다.' })
  } catch (error) {
    console.error('Quote API error:', error)
    return NextResponse.json({ error: '견적요청 처리 중 오류가 발생했습니다.' }, { status: 500 })
  }
}
