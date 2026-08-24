import { NextResponse, type NextRequest } from 'next/server'
import { and, eq, gt } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { profiles } from '@/lib/db/schema'
import { headers } from 'next/headers'

const ACTIVE_STATUSES = new Set(['ACTIVE'])

export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json().catch(() => ({}))
  const feature = typeof body.feature === 'string' ? body.feature.trim().slice(0, 80) : ''
  if (!feature) return NextResponse.json({ error: 'Premium feature is required.' }, { status: 400 })

  const [profile] = await db.select({ status: profiles.subscriptionStatus, uses: profiles.premiumFreeUses }).from(profiles).where(eq(profiles.userId, session.user.id))
  if (!profile) return NextResponse.json({ error: 'Profile not found.' }, { status: 404 })
  if (ACTIVE_STATUSES.has(profile.status)) return NextResponse.json({ allowed: true, unlimited: true, feature })

  const consumed = await db.update(profiles)
    .set({ premiumFreeUses: profile.uses - 1 })
    .where(and(eq(profiles.userId, session.user.id), gt(profiles.premiumFreeUses, 0), eq(profiles.subscriptionStatus, 'FREE')))
    .returning({ premiumFreeUses: profiles.premiumFreeUses })

  if (!consumed.length) return NextResponse.json({ allowed: false, code: 'PREMIUM_REQUIRED', remaining: 0, message: "You've used your 5 free premium uses. Subscribe to BeatBox Premium to continue." }, { status: 402 })
  return NextResponse.json({ allowed: true, unlimited: false, remaining: consumed[0].premiumFreeUses, feature })
}

export const runtime = 'nodejs'
