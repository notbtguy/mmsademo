import config from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import { verifyCaptchaToken } from '../../../../lib/captcha'
import { checkRateLimit, getClientIp } from '../../../../lib/rateLimit'
import { contactSchema } from '../../../../lib/validation/contactSchema'

export async function POST(req: Request) {
  const ip = getClientIp(req.headers)

  const { allowed, retryAfterMs } = checkRateLimit(`contact:${ip}`)
  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again shortly.' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil(retryAfterMs / 1000)) } },
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please check the submitted details.', issues: parsed.error.flatten() },
      { status: 400 },
    )
  }

  const { name, email, phone, subject, message, captchaToken } = parsed.data

  const captchaOk = await verifyCaptchaToken(captchaToken, ip)
  if (!captchaOk) {
    return NextResponse.json({ error: 'CAPTCHA verification failed.' }, { status: 400 })
  }

  const payload = await getPayload({ config })

  await payload.create({
    collection: 'contact-enquiries',
    data: {
      name,
      email,
      phone: phone || undefined,
      subject,
      message,
      status: 'new',
      ipAddress: ip,
    },
    overrideAccess: true,
  })

  return NextResponse.json({ success: true })
}
