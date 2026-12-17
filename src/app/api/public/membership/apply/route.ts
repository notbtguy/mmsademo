import config from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import { z } from 'zod'
import { verifyCaptchaToken } from '../../../../../lib/captcha'
import { validateUploadedFile } from '../../../../../lib/fileValidation'
import { checkRateLimit, getClientIp } from '../../../../../lib/rateLimit'
import { membershipApplicationSchema } from '../../../../../lib/validation/membershipSchema'

type DocumentType = 'medical_registration_certificate' | 'qualification_certificate' | 'photograph' | 'other'

const DOCUMENT_FIELDS: Record<string, DocumentType> = {
  medicalRegistrationCertificate: 'medical_registration_certificate',
  qualificationCertificate: 'qualification_certificate',
  photograph: 'photograph',
  otherDocument: 'other',
}

/** Uploads the public application cannot be filed without. The remaining
 * two document fields stay optional. */
const REQUIRED_DOCUMENT_FIELDS: Record<string, string> = {
  photograph: 'Please upload a photograph.',
  qualificationCertificate: 'Please upload the qualification certificate.',
}

/** The two mandatory uploads are capped at 1 MB each so a phone photo has to
 * be compressed first. The optional documents keep the 5 MB default. */
const DOCUMENT_SIZE_LIMITS: Record<string, { bytes: number; message: string }> = {
  photograph: {
    bytes: 1024 * 1024,
    message: 'Photograph must be 1 MB or smaller. Please compress the file before uploading.',
  },
  qualificationCertificate: {
    bytes: 1024 * 1024,
    message: 'Qualification certificate must be 1 MB or smaller. Please compress the file before uploading.',
  },
}

/** Converts empty-string form values to undefined so optional Payload
 * select fields never receive "" (which Payload's generated types reject
 * — they expect the literal enum values, null, or undefined). */
const emptyToUndefined = <T extends Record<string, unknown>>(obj: T): T => {
  const result = { ...obj }
  for (const key of Object.keys(result)) {
    if (result[key] === '') (result as Record<string, unknown>)[key] = undefined
  }
  return result
}

export async function POST(req: Request) {
  const ip = getClientIp(req.headers)

  const { allowed, retryAfterMs } = checkRateLimit(`membership-apply:${ip}`)
  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again shortly.' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil(retryAfterMs / 1000)) } },
    )
  }

  let formData: FormData
  try {
    formData = await req.formData()
  } catch {
    return NextResponse.json({ error: 'Invalid form submission.' }, { status: 400 })
  }

  const fields: Record<string, string> = {}
  for (const [key, value] of formData.entries()) {
    if (typeof value === 'string') fields[key] = value
  }

  const parsed = membershipApplicationSchema.safeParse(fields)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please check the submitted details.', issues: parsed.error.flatten() },
      { status: 400 },
    )
  }

  // Reject a submission without the mandatory uploads, or with one above its
  // size cap, before any further work: nothing is created and the applicant
  // gets a field-level message.
  const documentErrors: Record<string, string[]> = {}
  for (const [fieldName, requiredMessage] of Object.entries(REQUIRED_DOCUMENT_FIELDS)) {
    const value = formData.get(fieldName)
    if (!(value instanceof File) || value.size === 0) {
      documentErrors[fieldName] = [requiredMessage]
      continue
    }
    const limit = DOCUMENT_SIZE_LIMITS[fieldName]
    if (limit && value.size > limit.bytes) {
      documentErrors[fieldName] = [limit.message]
    }
  }
  if (Object.keys(documentErrors).length > 0) {
    return NextResponse.json(
      {
        error: 'Please check the submitted details.',
        issues: { formErrors: [], fieldErrors: documentErrors },
      },
      { status: 400 },
    )
  }

  const captchaOk = await verifyCaptchaToken(parsed.data.captchaToken, ip)
  if (!captchaOk) {
    return NextResponse.json({ error: 'CAPTCHA verification failed.' }, { status: 400 })
  }

  // Validate every provided file's actual content before touching the DB.
  const fileEntries: Array<{ fieldName: string; file: File }> = []
  for (const fieldName of Object.keys(DOCUMENT_FIELDS)) {
    const value = formData.get(fieldName)
    if (value instanceof File && value.size > 0) {
      fileEntries.push({ fieldName, file: value })
    }
  }

  const validatedFiles: Array<{ fieldName: string; buffer: Buffer; mimeType: string; name: string }> = []
  for (const { fieldName, file } of fileEntries) {
    const buffer = Buffer.from(await file.arrayBuffer())
    const result = await validateUploadedFile(buffer)
    if (!result.valid) {
      return NextResponse.json({ error: `${fieldName}: ${result.error}` }, { status: 400 })
    }
    validatedFiles.push({ fieldName, buffer, mimeType: result.detectedMimeType!, name: file.name })
  }

  const {
    accuracyDeclaration: _accuracyDeclaration,
    privacyAcknowledgement: _privacyAcknowledgement,
    consentToProcessing: _consentToProcessing,
    captchaToken: _captchaToken,
    yearsOfExperience,
    ...rest
  } = parsed.data

  try {
    const payload = await getPayload({ config })
    const categoryId = z.string().uuid().safeParse(rest.membershipCategory)
    const category = categoryId.success
      ? await payload.findByID({
          collection: 'membership-categories',
          id: categoryId.data,
          depth: 0,
          disableErrors: true,
          overrideAccess: true,
        })
      : null

    if (!category) {
      return NextResponse.json(
        {
          error: 'Please check the submitted details.',
          issues: {
            formErrors: [],
            fieldErrors: { membershipCategory: ['Please select a valid membership category.'] },
          },
        },
        { status: 400 },
      )
    }

    const sanitized = emptyToUndefined(rest) as Omit<typeof rest, 'gender' | 'practiceType'> & {
      gender?: 'Male' | 'Female' | 'Other' | 'Prefer not to say'
      practiceType?: 'Government' | 'Private' | 'Academic' | 'Other'
    }

    const application = await payload.create({
      collection: 'membership-applications',
      data: {
        ...sanitized,
        // Keep the existing NOT NULL database column compatible with optional input.
        medicalRegistrationNumber: sanitized.medicalRegistrationNumber ?? '',
        yearsOfExperience,
        accuracyDeclaration: true,
        privacyAcknowledgement: true,
        consentToProcessing: true,
        status: 'submitted',
      },
      overrideAccess: true,
    })

    const documentIds: string[] = []
    for (const { fieldName, buffer, mimeType, name } of validatedFiles) {
      const doc = await payload.create({
        collection: 'membership-documents',
        data: {
          application: application.id,
          documentType: DOCUMENT_FIELDS[fieldName],
        },
        file: { data: buffer, mimetype: mimeType, name, size: buffer.byteLength },
        overrideAccess: true,
      })
      documentIds.push(String(doc.id))
    }

    if (documentIds.length > 0) {
      await payload.update({
        collection: 'membership-applications',
        id: application.id,
        data: { documents: documentIds },
        overrideAccess: true,
      })
    }

    return NextResponse.json({ success: true, referenceNumber: application.referenceNumber })
  } catch (err) {
    console.error('Membership application submission failed:', err)
    return NextResponse.json({ error: 'Submission failed.' }, { status: 400 })
  }
}
