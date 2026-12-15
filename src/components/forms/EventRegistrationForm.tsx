'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type FormValues = {
  fullName: string
  mobile: string
  email: string
  qualification: string
  medicalRegistrationNumber: string
  institution: string
  city: string
  district: string
  additionalInformation: string
}

export function EventRegistrationForm({ eventId }: { eventId: string }) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState<string | null>(null)
  const [result, setResult] = useState<{ referenceNumber: string; status: string } | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>()

  const onSubmit = async (data: FormValues) => {
    setStatus('submitting')
    setServerError(null)
    try {
      const res = await fetch(`/api/public/events/${eventId}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) {
        setServerError(body.error || 'Registration failed. Please try again.')
        setStatus('error')
        return
      }
      setResult({ referenceNumber: body.referenceNumber, status: body.status })
      setStatus('success')
    } catch {
      setServerError('Network error. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'success' && result) {
    return (
      <div className="rounded-lg border border-[var(--color-teal)] bg-[var(--color-bg-soft)] p-6">
        <h3 className="font-[var(--font-heading)] text-lg font-bold text-[var(--color-paper)]">
          {result.status === 'waitlisted' ? "You're on the Waitlist" : 'Registration Confirmed'}
        </h3>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          {result.status === 'waitlisted'
            ? 'This event is currently at capacity. You will be notified if a spot becomes available.'
            : 'Your registration has been confirmed.'}
        </p>
        <p className="mt-3 font-mono text-lg font-bold text-[var(--color-teal)]">{result.referenceNumber}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <Label htmlFor="fullName">Full Name *</Label>
        <Input id="fullName" {...register('fullName', { required: true })} />
        {errors.fullName && <p className="mt-1 text-sm text-red-600">Full name is required.</p>}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label htmlFor="mobile">Mobile *</Label>
          <Input id="mobile" {...register('mobile', { required: true })} />
          {errors.mobile && <p className="mt-1 text-sm text-red-600">Mobile number is required.</p>}
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" {...register('email', { required: true })} />
          {errors.email && <p className="mt-1 text-sm text-red-600">Email is required.</p>}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label htmlFor="qualification">Qualification</Label>
          <Input id="qualification" {...register('qualification')} />
        </div>
        <div>
          <Label htmlFor="medicalRegistrationNumber">Medical Registration Number</Label>
          <Input id="medicalRegistrationNumber" {...register('medicalRegistrationNumber')} />
        </div>
      </div>
      <div>
        <Label htmlFor="institution">Hospital / Institution</Label>
        <Input id="institution" {...register('institution')} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label htmlFor="city">City</Label>
          <Input id="city" {...register('city')} />
        </div>
        <div>
          <Label htmlFor="district">District</Label>
          <Input id="district" {...register('district')} />
        </div>
      </div>
      <div>
        <Label htmlFor="additionalInformation">Additional Information</Label>
        <Textarea id="additionalInformation" rows={3} {...register('additionalInformation')} />
      </div>

      {serverError && <p className="text-sm text-red-600">{serverError}</p>}

      <Button type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Registering…' : 'Register for This Event'}
      </Button>
    </form>
  )
}
