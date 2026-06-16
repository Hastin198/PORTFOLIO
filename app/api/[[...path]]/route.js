import { NextResponse } from 'next/server'

export async function GET(request, { params }) {
  return NextResponse.json({ ok: true, message: 'Hastin Magimai J — Portfolio API' })
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}))
    return NextResponse.json({ ok: true, received: body })
  } catch (e) {
    return NextResponse.json({ ok: false, error: e.message }, { status: 500 })
  }
}
