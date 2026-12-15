/**
 * Server-side verification for Cloudflare Turnstile.
 *
 * CAPTCHA enforcement is skipped entirely when TURNSTILE_SECRET_KEY is
 * unset — this keeps local development frictionless. Production
 * deployments must set both TURNSTILE_SITE_KEY (public, used by the
 * client widget) and TURNSTILE_SECRET_KEY (server-only verification).
 */
const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

export const isCaptchaConfigured = (): boolean => Boolean(process.env.TURNSTILE_SECRET_KEY)

export const verifyCaptchaToken = async (token: string | undefined, remoteIp?: string): Promise<boolean> => {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true // not configured — treat as disabled, not failed
  if (!token) return false

  const body = new URLSearchParams({ secret, response: token })
  if (remoteIp && remoteIp !== 'unknown') body.set('remoteip', remoteIp)

  try {
    const res = await fetch(VERIFY_URL, { method: 'POST', body })
    const data = (await res.json()) as { success: boolean }
    return data.success === true
  } catch (err) {
    console.error('[captcha] verification request failed:', err)
    return false
  }
}
