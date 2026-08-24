'use client'

import { useState } from 'react'
import {
  Bell,
  ChevronRight,
  Home,
  Library,
  ListMusic,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  Search,
  Sparkles,
  Upload,
  UserRound,
  Heart,
} from 'lucide-react'

const tracks = [
  { title: 'Midnight Drive', artist: 'Luna Gray', meta: '2.4M plays', image: '/beatbox-cover.png' },
  { title: 'Velvet Skies', artist: 'The Bloom', meta: '1.8M plays', image: '/beatbox-cover.png' },
  { title: 'Afterglow', artist: 'Nia Wells', meta: '980K plays', image: '/beatbox-cover.png' },
]

export function BeatBoxApp() {
  const [active, setActive] = useState('Home')
  const [playing, setPlaying] = useState(false)
  const [liked, setLiked] = useState(false)

  return (
    <main className="min-h-screen bg-background text-foreground pb-24">
      <div className="mx-auto w-full max-w-md px-5 pt-6">
        <header className="flex items-center justify-between">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Good evening</p>
            <h1 className="font-serif text-3xl font-bold tracking-tight">Find your sound.</h1>
          </div>
          <button className="relative rounded-full border border-border p-3" aria-label="Notifications">
            <Bell className="size-5" />
            <span className="absolute right-2 top-2 size-1.5 rounded-full bg-primary" />
          </button>
        </header>

        <button className="mt-7 flex w-full items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-left" aria-label="Search music">
          <Search className="size-5 text-muted-foreground" />
          <span className="font-sans text-sm text-muted-foreground">Search songs, artists, albums...</span>
        </button>

        <section className="mt-8 rounded-[1.75rem] bg-primary p-6 text-primary-foreground shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider opacity-75"><Sparkles className="size-4" /> BeatBox Premium</div>
              <h2 className="max-w-[210px] font-serif text-3xl font-bold leading-[1.05]">More room for your rhythm.</h2>
            </div>
            <div className="rounded-full border border-primary-foreground/20 px-3 py-1 font-sans text-xs">5 free uses</div>
          </div>
          <button className="mt-6 flex items-center gap-2 rounded-full bg-primary-foreground px-4 py-2.5 font-sans text-sm font-semibold text-primary">Explore Premium <ChevronRight className="size-4" /></button>
        </section>

        <section className="mt-9">
          <div className="flex items-center justify-between"><h2 className="font-serif text-2xl font-bold">Trending now</h2><button className="font-sans text-sm font-semibold text-muted-foreground">See all</button></div>
          <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
            {tracks.map((track, index) => <article key={track.title} className="min-w-[152px]">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted"><img src={track.image} alt={`${track.title} cover`} className="size-full object-cover" /><button onClick={() => setPlaying(!playing)} className="absolute bottom-3 right-3 rounded-full bg-background p-2.5 shadow-lg" aria-label={`Play ${track.title}`}><Play className="size-4 fill-current" /></button></div>
              <h3 className="mt-3 truncate font-serif text-lg font-bold">{track.title}</h3><p className="font-sans text-sm text-muted-foreground">{track.artist}</p><p className="mt-1 font-sans text-xs text-muted-foreground">{track.meta}</p>
            </article>)}
          </div>
        </section>

        <section className="mt-8">
          <div className="flex items-center justify-between"><h2 className="font-serif text-2xl font-bold">Your space</h2><button className="rounded-full border border-border p-2" aria-label="Add playlist"><Plus className="size-4" /></button></div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left"><div className="rounded-xl bg-muted p-3"><Heart className="size-5" /></div><span className="font-serif text-lg font-bold">Favorites</span></button>
            <button className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left"><div className="rounded-xl bg-muted p-3"><ListMusic className="size-5" /></div><span className="font-serif text-lg font-bold">Playlists</span></button>
          </div>
        </section>
      </div>

      {playing && <div className="fixed inset-x-3 bottom-[76px] z-10 mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-xl"><img src="/beatbox-cover.png" alt="Now playing artwork" className="size-12 rounded-xl object-cover" /><div className="min-w-0 flex-1"><p className="truncate font-serif font-bold">Midnight Drive</p><p className="font-sans text-xs text-muted-foreground">Luna Gray</p></div><button onClick={() => setLiked(!liked)} aria-label="Favorite song" className={liked ? 'text-primary' : 'text-muted-foreground'}><Heart className="size-5" fill={liked ? 'currentColor' : 'none'} /></button><button onClick={() => setPlaying(false)} className="rounded-full bg-primary p-3 text-primary-foreground" aria-label="Pause"><Pause className="size-4 fill-current" /></button></div>}

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/95 backdrop-blur"><div className="mx-auto flex max-w-md items-center justify-around px-4 py-3">{[{label:'Home', icon:Home},{label:'Discover', icon:Search},{label:'Upload', icon:Upload},{label:'Library', icon:Library},{label:'Profile', icon:UserRound}].map(({label, icon: Icon}) => <button key={label} onClick={() => setActive(label)} className={`flex flex-col items-center gap-1 px-3 py-1 ${active === label ? 'text-foreground' : 'text-muted-foreground'}`}><Icon className="size-5" /><span className="font-sans text-[10px] font-semibold">{label}</span></button>)}</div></nav>
    </main>
  )
}

export function BeatBoxUploadHint() { return <div className="sr-only">Music upload is free and does not consume premium uses.</div> }
export function BeatBoxMenu() { return <MoreHorizontal className="size-5" aria-hidden="true" /> }

