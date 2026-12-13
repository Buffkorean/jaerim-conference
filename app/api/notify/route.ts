import { NextResponse } from 'next/server'

/**
 * The registration notification list.
 *
 * Deliberately small: validate, record, answer with a receipt. It runs on the
 * Node runtime so the address reaches the deployment log where the office can
 * find it (`[jaerim-notify]`), and it keeps a per-instance map so a double
 * submit in one session answers with the same receipt instead of duplicating
 * the entry. There is no database behind it yet — when the office picks a mail
 * provider, this handler is the one place that changes.
 */

type Entry = { email: string; at: string; receipt: string }

const submissions = new Map<string, Entry>()

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function receiptFor(email: string, at: string): string {
  let hash = 0x811c9dc5
  const seed = `${email}|${at}`
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return `JRM-${(hash >>> 0).toString(36).toUpperCase().padStart(6, '0').slice(-6)}`
}

export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 })
  }

  const body = (payload ?? {}) as { email?: unknown; consent?: unknown; company?: unknown }

  // A filled honeypot is answered like a success and thrown away.
  if (typeof body.company === 'string' && body.company.trim()) {
    return NextResponse.json({ ok: true, receipt: 'JRM-000000' })
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const consent = body.consent === true

  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, error: 'invalid_email' }, { status: 400 })
  }
  if (!consent) {
    return NextResponse.json({ ok: false, error: 'consent_required' }, { status: 400 })
  }

  const known = submissions.get(email)
  if (known) return NextResponse.json({ ok: true, receipt: known.receipt, at: known.at, repeat: true })

  const at = new Date().toISOString()
  const entry: Entry = { email, at, receipt: receiptFor(email, at) }
  submissions.set(email, entry)

  console.log('[jaerim-notify]', JSON.stringify({ email, at, receipt: entry.receipt }))

  return NextResponse.json({ ok: true, receipt: entry.receipt, at })
}
