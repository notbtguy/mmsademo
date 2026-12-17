'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

type CategoryOption = { id: string; name: string }

type FormValues = {
  fullName: string
  dateOfBirth: string
  gender: string
  mobileNumber: string
  email: string
  residentialAddress: string
  state: string
  district: string
  city: string
  pinCode: string
  medicalQualification: string
  specialization: string
  medicalCouncil: string
  medicalRegistrationNumber: string
  registrationDate: string
  yearsOfExperience: string
  currentDesignation: string
  practiceInstitution: string
  practiceType: string
  workAddress: string
  workDistrict: string
  workCity: string
  membershipCategory: string
  additionalInformation: string
  accuracyDeclaration: boolean
  privacyAcknowledgement: boolean
  consentToProcessing: boolean
}

const FIELD_SECTIONS_ERROR = 'Please check the submitted details.'

type DocumentField = {
  key: string
  label: string
  required: boolean
  message?: string
  maxBytes?: number
  sizeMessage?: string
  hint?: string
}

const FIVE_MB = 5 * 1024 * 1024
const ONE_MB = 1024 * 1024

/** The two uploads an application cannot be submitted without, both capped at
 * 1 MB. The medical registration certificate and the other supporting
 * document stay optional and keep the 5 MB limit. */
const DOCUMENT_FIELDS: DocumentField[] = [
  { key: 'medicalRegistrationCertificate', label: 'Medical Registration Certificate', required: false, maxBytes: FIVE_MB },
  {
    key: 'qualificationCertificate',
    label: 'Qualification Certificate',
    required: true,
    message: 'Please upload your qualification certificate.',
    maxBytes: ONE_MB,
    sizeMessage: 'Qualification certificate must be 1 MB or smaller. Please compress the file before uploading.',
    hint: 'Maximum 1 MB. Scanned certificates are often larger, so compress the file before uploading.',
  },
  {
    key: 'photograph',
    label: 'Photograph',
    required: true,
    message: 'Please upload a photograph.',
    maxBytes: ONE_MB,
    sizeMessage: 'Photograph must be 1 MB or smaller. Please compress the file before uploading.',
    hint: 'Maximum 1 MB. Phone photos are usually several MB, so compress the file before uploading.',
  },
  { key: 'otherDocument', label: 'Other Supporting Document', required: false, maxBytes: FIVE_MB },
]

export function MembershipApplicationForm({ categories }: { categories: CategoryOption[] }) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState<string | null>(null)
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null)
  const [files, setFiles] = useState<Record<string, File | null>>({})
  const [fileErrors, setFileErrors] = useState<Record<string, string>>({})

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>()

  const onSubmit = async (data: FormValues) => {
    const documentProblems: Record<string, string> = {}
    for (const field of DOCUMENT_FIELDS) {
      const file = files[field.key]
      if (!file) {
        if (field.required) {
          // Keep the more specific message from the picker (for example a
          // rejected oversized file) instead of replacing it.
          documentProblems[field.key] = fileErrors[field.key] ?? field.message ?? 'This document is required.'
        }
        continue
      }
      if (field.maxBytes && file.size > field.maxBytes) {
        documentProblems[field.key] = field.sizeMessage ?? 'This file is too large.'
      }
    }
    setFileErrors(documentProblems)
    if (Object.keys(documentProblems).length > 0) {
      setStatus('idle')
      setServerError(null)
      return
    }

    setStatus('submitting')
    setServerError(null)

    const formData = new FormData()
    for (const [key, value] of Object.entries(data)) {
      if (typeof value === 'boolean') {
        formData.set(key, value ? 'true' : 'false')
      } else {
        formData.set(key, value ?? '')
      }
    }
    for (const [fieldName, file] of Object.entries(files)) {
      if (file) formData.set(fieldName, file)
    }

    try {
      const res = await fetch('/api/public/membership/apply', { method: 'POST', body: formData })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) {
        setServerError(body.error || FIELD_SECTIONS_ERROR)
        setStatus('error')
        return
      }
      setReferenceNumber(body.referenceNumber)
      setStatus('success')
    } catch {
      setServerError('Network error. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-lg border border-[var(--color-teal)] bg-[var(--color-bg-soft)] p-8 text-center">
        <h2 className="font-[var(--font-heading)] text-xl font-bold text-[var(--color-paper)]">
          Application Submitted
        </h2>
        <p className="mt-2 text-[var(--color-text-secondary)]">
          Thank you for applying. Your application reference number is:
        </p>
        <p className="mt-3 font-mono text-2xl font-bold text-[var(--color-teal)]">{referenceNumber}</p>
        <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
          Please save this reference number. Administrators will review your application and may contact
          you if additional information is required.
        </p>
      </div>
    )
  }

  const inputClass = (hasError: boolean) => (hasError ? 'border-red-500' : undefined)

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-12" noValidate encType="multipart/form-data">
      {/* ── Personal information ───────────────────────────────── */}
      <fieldset className="space-y-5">
        <legend className="font-[var(--font-heading)] text-lg font-semibold text-[var(--color-paper)]">
          Personal Information
        </legend>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <Label htmlFor="fullName">Full Name *</Label>
            <Input id="fullName" className={inputClass(!!errors.fullName)} {...register('fullName', { required: true })} />
          </div>
          <div>
            <Label htmlFor="dateOfBirth">Date of Birth</Label>
            <Input id="dateOfBirth" type="date" {...register('dateOfBirth')} />
          </div>
          <div>
            <Label htmlFor="gender">Gender</Label>
            <Select id="gender" {...register('gender')}>
              <option value="">Select…</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="mobileNumber">Mobile Number *</Label>
            <Input id="mobileNumber" className={inputClass(!!errors.mobileNumber)} {...register('mobileNumber', { required: true })} />
          </div>
          <div>
            <Label htmlFor="email">Email *</Label>
            <Input id="email" type="email" className={inputClass(!!errors.email)} {...register('email', { required: true })} />
          </div>
          <div>
            <Label htmlFor="pinCode">PIN Code</Label>
            <Input id="pinCode" {...register('pinCode')} />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="residentialAddress">Residential Address</Label>
            <Textarea id="residentialAddress" rows={2} {...register('residentialAddress')} />
          </div>
          <div>
            <Label htmlFor="state">State</Label>
            <Input id="state" {...register('state')} />
          </div>
          <div>
            <Label htmlFor="district">District</Label>
            <Input id="district" {...register('district')} />
          </div>
          <div>
            <Label htmlFor="city">City</Label>
            <Input id="city" {...register('city')} />
          </div>
        </div>
      </fieldset>

      {/* ── Professional information ───────────────────────────── */}
      <fieldset className="space-y-5">
        <legend className="font-[var(--font-heading)] text-lg font-semibold text-[var(--color-paper)]">
          Professional Information
        </legend>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <Label htmlFor="medicalQualification">Medical Qualification *</Label>
            <Input id="medicalQualification" className={inputClass(!!errors.medicalQualification)} {...register('medicalQualification', { required: true })} />
          </div>
          <div>
            <Label htmlFor="specialization">Specialization</Label>
            <Input id="specialization" {...register('specialization')} />
          </div>
          <div>
            <Label htmlFor="medicalCouncil">Medical Council *</Label>
            <Input id="medicalCouncil" className={inputClass(!!errors.medicalCouncil)} {...register('medicalCouncil', { required: true })} />
          </div>
          <div>
            <Label htmlFor="medicalRegistrationNumber">Medical Registration Number</Label>
            <Input id="medicalRegistrationNumber" {...register('medicalRegistrationNumber')} />
          </div>
          <div>
            <Label htmlFor="registrationDate">Registration Date</Label>
            <Input id="registrationDate" type="date" {...register('registrationDate')} />
          </div>
          <div>
            <Label htmlFor="yearsOfExperience">Years of Experience</Label>
            <Input id="yearsOfExperience" type="number" min="0" {...register('yearsOfExperience')} />
          </div>
          <div>
            <Label htmlFor="currentDesignation">Current Designation</Label>
            <Input id="currentDesignation" {...register('currentDesignation')} />
          </div>
        </div>
      </fieldset>

      {/* ── Practice information ───────────────────────────────── */}
      <fieldset className="space-y-5">
        <legend className="font-[var(--font-heading)] text-lg font-semibold text-[var(--color-paper)]">
          Practice Information
        </legend>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <Label htmlFor="practiceInstitution">Hospital / Clinic / Institution</Label>
            <Input id="practiceInstitution" {...register('practiceInstitution')} />
          </div>
          <div>
            <Label htmlFor="practiceType">Practice Type</Label>
            <Select id="practiceType" {...register('practiceType')}>
              <option value="">Select…</option>
              <option value="Government">Government</option>
              <option value="Private">Private</option>
              <option value="Academic">Academic</option>
              <option value="Other">Other</option>
            </Select>
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="workAddress">Work Address</Label>
            <Textarea id="workAddress" rows={2} {...register('workAddress')} />
          </div>
          <div>
            <Label htmlFor="workDistrict">Work District</Label>
            <Input id="workDistrict" {...register('workDistrict')} />
          </div>
          <div>
            <Label htmlFor="workCity">Work City</Label>
            <Input id="workCity" {...register('workCity')} />
          </div>
        </div>
      </fieldset>

      {/* ── Membership information ─────────────────────────────── */}
      <fieldset className="space-y-5">
        <legend className="font-[var(--font-heading)] text-lg font-semibold text-[var(--color-paper)]">
          Membership Information
        </legend>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <Label htmlFor="membershipCategory">Membership Category *</Label>
            <Select
              id="membershipCategory"
              className={inputClass(!!errors.membershipCategory)}
              {...register('membershipCategory', { required: true })}
            >
              <option value="">Select…</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="additionalInformation">Additional Information</Label>
            <Textarea id="additionalInformation" rows={3} {...register('additionalInformation')} />
          </div>
        </div>
      </fieldset>

      {/* ── Document uploads ───────────────────────────────────── */}
      <fieldset className="space-y-5">
        <legend className="font-[var(--font-heading)] text-lg font-semibold text-[var(--color-paper)]">
          Document Uploads
        </legend>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Accepted formats: PDF, JPG, PNG. Maximum size 5MB per file, except the photograph and
          qualification certificate, which must be 1 MB or smaller.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          {DOCUMENT_FIELDS.map(({ key, label, required, maxBytes, sizeMessage, hint }) => (
            <div key={key}>
              <Label htmlFor={key}>
                {label}
                {required ? ' *' : ''}
              </Label>
              <input
                id={key}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                required={required}
                aria-required={required || undefined}
                aria-invalid={fileErrors[key] ? true : undefined}
                aria-describedby={fileErrors[key] ? `${key}-error` : hint ? `${key}-hint` : undefined}
                onChange={(e) => {
                  const input = e.target
                  const selected = input.files?.[0] ?? null
                  const tooLarge = Boolean(selected && maxBytes && selected.size > maxBytes)
                  // An oversized file is never attached, so submit cannot send it.
                  if (tooLarge) input.value = ''
                  setFiles((prev) => ({ ...prev, [key]: tooLarge ? null : selected }))
                  setFileErrors((prev) => {
                    const next = { ...prev }
                    if (tooLarge) {
                      next[key] = sizeMessage ?? 'This file is too large.'
                    } else if (selected) {
                      delete next[key]
                    } else {
                      return prev
                    }
                    return next
                  })
                }}
                className={`mt-1 block w-full text-sm text-[var(--color-text-secondary)]${fileErrors[key] ? ' border-red-500' : ''}`}
              />
              {fileErrors[key] ? (
                <p id={`${key}-error`} className="mt-1 text-sm text-red-600">
                  {fileErrors[key]}
                </p>
              ) : (
                hint && (
                  <p id={`${key}-hint`} className="mt-1 text-xs text-[var(--color-text-secondary)]">
                    {hint}
                  </p>
                )
              )}
            </div>
          ))}
        </div>
      </fieldset>

      {/* ── Declaration and consent ────────────────────────────── */}
      <fieldset className="space-y-3">
        <legend className="font-[var(--font-heading)] text-lg font-semibold text-[var(--color-paper)]">
          Declaration & Consent
        </legend>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" className="mt-1" {...register('accuracyDeclaration', { required: true })} />
          <span>I declare that the information provided in this application is true and accurate to the best of my knowledge. *</span>
        </label>
        {errors.accuracyDeclaration && <p className="text-sm text-red-600">This declaration is required.</p>}

        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" className="mt-1" {...register('privacyAcknowledgement', { required: true })} />
          <span>I acknowledge that I have read and understood the association&apos;s privacy policy. *</span>
        </label>
        {errors.privacyAcknowledgement && <p className="text-sm text-red-600">This acknowledgement is required.</p>}

        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" className="mt-1" {...register('consentToProcessing', { required: true })} />
          <span>I consent to the association processing the details and documents submitted in this application. *</span>
        </label>
        {errors.consentToProcessing && <p className="text-sm text-red-600">This consent is required.</p>}
      </fieldset>

      {serverError && <p className="text-sm text-red-600">{serverError}</p>}

      <Button type="submit" size="lg" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Submitting…' : 'Submit Application'}
      </Button>
    </form>
  )
}
