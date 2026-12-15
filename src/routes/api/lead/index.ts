import type { RequestHandler } from '@builder.io/qwik-city'

// Sends website form leads to Follow Up Boss (POST /v1/events, FUB's
// supported way to add website leads). Every form on this site posts here.
const FUB_EVENTS_URL = 'https://api.followupboss.com/v1/events'
const SITE = 'openhouseupdate.com'

// Only these tags can be set from the browser.
const ALLOWED_TAGS = new Set([
  'Guide - First-Time Buyer Checklist',
  'Contact Form',
  'Home Value Request',
])
const TYPES = new Set(['General Inquiry', 'Seller Inquiry', 'Property Inquiry', 'Registration'])

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export const onPost: RequestHandler = async ({ request, env, json }) => {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    json(400, { ok: false, error: 'Invalid request' })
    return
  }

  const name = text(body.name, 120)
  const email = text(body.email, 200)
  const phone = text(body.phone, 40).replace(/[^\d+]/g, '')
  const message = text(body.message, 2000)
  const page = text(body.page, 300)
  const type = TYPES.has(text(body.type, 40)) ? text(body.type, 40) : 'General Inquiry'
  const tags = Array.isArray(body.tags)
    ? body.tags.filter((t): t is string => typeof t === 'string' && ALLOWED_TAGS.has(t))
    : []

  if (!name || (!email && !phone)) {
    json(400, { ok: false, error: 'Please add your name and an email or phone number.' })
    return
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    json(400, { ok: false, error: 'Please check your email address.' })
    return
  }

  const apiKey = env.get('FUB_API_KEY') || env.get('FOLLOW_UP_BOSS_API_KEY')
  if (!apiKey) {
    console.error('[lead] FUB_API_KEY is not set; lead not sent')
    json(503, { ok: false, error: 'not_configured' })
    return
  }

  const [firstName, ...rest] = name.split(/\s+/).filter(Boolean)
  const res = await fetch(FUB_EVENTS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${btoa(`${apiKey}:`)}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      source: SITE,
      system: SITE,
      type,
      message: message || 'Website form submission',
      ...(page && { description: `Page: ${page}` }),
      person: {
        firstName,
        ...(rest.length > 0 && { lastName: rest.join(' ') }),
        ...(email && { emails: [{ value: email }] }),
        ...(phone && { phones: [{ value: phone }] }),
        tags: ['Website Lead', SITE, ...tags],
      },
    }),
  })

  if (!res.ok) {
    console.error('[lead] FUB did not accept the lead:', res.status, (await res.text()).slice(0, 300))
    json(502, { ok: false, error: 'not_accepted' })
    return
  }
  json(200, { ok: true })
}
