import config from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import { verifyCaptchaToken } from '../../../../../../lib/captcha'
import { checkRateLimit, getClientIp } from '../../../../../../lib/rateLimit'
import { eventRegistrationSchema } from '../../../../../../lib/validation/eventRegistrationSchema'

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id: eventId } = await params
  const ip = getClientIp(req.headers)

  const { allowed, retryAfterMs } = checkRateLimit(`event-register:${ip}`)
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

  const parsed = eventRegistrationSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please check the submitted details.', issues: parsed.error.flatten() },
      { status: 400 },
    )
  }

  const captchaOk = await verifyCaptchaToken(parsed.data.captchaToken, ip)
  if (!captchaOk) {
    return NextResponse.json({ error: 'CAPTCHA verification failed.' }, { status: 400 })
  }

  const payload = await getPayload({ config })
  const { captchaToken: _captchaToken, qualification, medicalRegistrationNumber, institution, city, district, additionalInformation, ...rest } = parsed.data

  try {
    const registration = await payload.create({
      collection: 'event-registrations',
      data: {
        ...rest,
        event: eventId,
        // referenceNumber and status are always overwritten by the
        // assignRegistrationStatus beforeChange hook based on live
        // capacity — these placeholders exist only to satisfy the
        // generated type's required-field shape at the call site.
        referenceNumber: '',
        status: 'confirmed',
        qualification: qualification || undefined,
        medicalRegistrationNumber: medicalRegistrationNumber || undefined,
        institution: institution || undefined,
        city: city || undefined,
        district: district || undefined,
        additionalInformation: additionalInformation || undefined,
      },
      overrideAccess: true,
    })

    return NextResponse.json({
      success: true,
      referenceNumber: registration.referenceNumber,
      status: registration.status,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Registration failed.'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}
