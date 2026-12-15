'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { contactSchema, type ContactInput } from '@/lib/validation/contactSchema'

export function ContactForm({ turnstileSiteKey }: { turnstileSiteKey?: string }) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) })

  const onSubmit = async (data: ContactInput) => {
    setStatus('submitting')
    setServerError(null)
    try {
      const res = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        setServerError(body.error || 'Something went wrong. Please try again.')
        setStatus('error')
        return
      }
      setStatus('success')
      reset()
    } catch {
      setServerError('Network error. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-md border border-[var(--color-teal)] bg-[var(--color-bg-soft)] p-6 text-[var(--color-text-primary)]">
        Thank you — your message has been received. We will get back to you soon.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div>
        <Label htmlFor="name">Full Name</Label>
        <Input id="name" {...register('name')} aria-invalid={Boolean(errors.name)} aria-describedby="name-error" />
        {errors.name && <p id="name-error" className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" {...register('email')} aria-invalid={Boolean(errors.email)} aria-describedby="email-error" />
        {errors.email && <p id="email-error" className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
      </div>

      <div>
        <Label htmlFor="phone">Phone (optional)</Label>
        <Input id="phone" {...register('phone')} />
      </div>

      <div>
        <Label htmlFor="subject">Subject</Label>
        <Input id="subject" {...register('subject')} aria-invalid={Boolean(errors.subject)} aria-describedby="subject-error" />
        {errors.subject && <p id="subject-error" className="mt-1 text-sm text-red-600">{errors.subject.message}</p>}
      </div>

      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" rows={5} {...register('message')} aria-invalid={Boolean(errors.message)} aria-describedby="message-error" />
        {errors.message && <p id="message-error" className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
      </div>

      {turnstileSiteKey && (
        <p className="text-xs text-[var(--color-text-secondary)]">
          This form is protected against automated spam submissions.
        </p>
      )}

      {serverError && <p className="text-sm text-red-600">{serverError}</p>}

      <Button type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  )
}
