import { put } from '@vercel/blob'
import { randomUUID } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { music } from '@/lib/db/schema'
import { headers } from 'next/headers'

const AUDIO_TYPES = new Set(['audio/mpeg', 'audio/wav', 'audio/x-wav', 'audio/mp4', 'audio/aac', 'audio/x-m4a'])
const MAX_AUDIO_BYTES = 100 * 1024 * 1024

export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const formData = await request.formData()
  const file = formData.get('audio')
  const title = String(formData.get('title') ?? '').trim()
  const artist = String(formData.get('artist') ?? session.user.name).trim()
  const genre = String(formData.get('genre') ?? '').trim()

  if (!(file instanceof File) || !title || !artist) {
    return NextResponse.json({ error: 'Audio, title, and artist are required.' }, { status: 400 })
  }
  if (!AUDIO_TYPES.has(file.type) || file.size > MAX_AUDIO_BYTES) {
    return NextResponse.json({ error: 'Use MP3, WAV, M4A, or AAC audio up to 100 MB.' }, { status: 400 })
  }

  const id = randomUUID()
  const blob = await put(`music/${session.user.id}/${id}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`, file, {
    access: 'private',
    contentType: file.type,
  })

  await db.insert(music).values({
    id,
    userId: session.user.id,
    title,
    artist,
    genre: genre || null,
    audioPath: blob.pathname,
    artworkPath: null,
    published: false,
    createdAt: new Date(),
  })

  return NextResponse.json({ id, title, artist, status: 'uploaded' }, { status: 201 })
}

export const runtime = 'nodejs'
export const maxDuration = 60
