import { get } from '@vercel/blob'
import { NextResponse, type NextRequest } from 'next/server'
import { and, eq, or } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { music } from '@/lib/db/schema'
import { headers } from 'next/headers'

export const runtime = 'nodejs'

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const [track] = await db.select().from(music).where(and(eq(music.id, id), or(eq(music.published, true), eq(music.userId, session.user.id))))
  if (!track) return NextResponse.json({ error: 'Music not found.' }, { status: 404 })

  const result = await get(track.audioPath, {
    access: 'private',
    ifNoneMatch: request.headers.get('if-none-match') ?? undefined,
  })
  if (!result) return NextResponse.json({ error: 'Audio not found.' }, { status: 404 })
  if (result.statusCode === 304) return new NextResponse(null, { status: 304, headers: { ETag: result.blob.etag, 'Cache-Control': 'private, no-cache' } })

  return new NextResponse(result.stream, {
    headers: {
      'Content-Type': result.blob.contentType || 'audio/mpeg',
      ETag: result.blob.etag,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'private, no-cache',
    },
  })
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const deleted = await db.delete(music).where(and(eq(music.id, id), eq(music.userId, session.user.id))).returning({ id: music.id })
  if (!deleted.length) return NextResponse.json({ error: 'Music not found.' }, { status: 404 })
  return NextResponse.json({ id, status: 'deleted' })
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await request.json()
  const title = typeof body.title === 'string' ? body.title.trim() : undefined
  const artist = typeof body.artist === 'string' ? body.artist.trim() : undefined
  const genre = typeof body.genre === 'string' ? body.genre.trim() : undefined
  if (title !== undefined && !title || artist !== undefined && !artist) return NextResponse.json({ error: 'Title and artist cannot be empty.' }, { status: 400 })
  const updated = await db.update(music).set({ ...(title !== undefined ? { title } : {}), ...(artist !== undefined ? { artist } : {}), ...(genre !== undefined ? { genre: genre || null } : {}) }).where(and(eq(music.id, id), eq(music.userId, session.user.id))).returning()
  if (!updated.length) return NextResponse.json({ error: 'Music not found.' }, { status: 404 })
  return NextResponse.json(updated[0])
}

export async function OPTIONS() { return new NextResponse(null, { status: 204 }) }
