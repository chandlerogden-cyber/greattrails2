import { ExternalLink, Phone } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import { COURSE, IMAGES, BOOKING } from '../lib/courseConfig'

const eventTypes = [
  { emoji: '💍', title: 'Weddings', desc: 'Elegant ceremonies and receptions at The Grand Venue', url: 'https://greattrailgc.com/weddings-events/weddings/' },
  { emoji: '🏢', title: 'Corporate Events', desc: 'Business retreats, meetings, and team outings', url: 'https://greattrailgc.com/weddings-events/corporate-private-events/' },
  { emoji: '🎉', title: 'Private Parties', desc: 'Birthdays, anniversaries, and celebrations', url: 'https://greattrailgc.com/weddings-events/corporate-private-events/' },
  { emoji: '⛳', title: 'Golf Outings', desc: 'Corporate golf days and group tournaments', url: 'https://greattrailgc.com/golf/outings/' },
]

export default function Events() {
  return (
    <>
      <TopBar title="Events & Weddings" showBack />
      <PageWrapper noPadding>
        <div className="space-y-4 pb-6">

          {/* Hero */}
          <div className="relative h-52">
            <img src={IMAGES.eventsHero} alt="The Grand Venue"
              className="w-full h-full object-cover object-center"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-turf-900/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5">
              <p className="text-gold-300 text-xs font-semibold uppercase tracking-widest">Minerva, Ohio</p>
              <h1 className="font-display text-white text-2xl font-bold">The Grand Venue</h1>
              <p className="text-cream-200 text-sm">Newly renovated · Opened May 2025</p>
            </div>
          </div>

          {/* Inquiry CTA */}
          <div className="px-4 flex gap-2">
            <a href={BOOKING.eventInquiry} target="_blank" rel="noopener noreferrer"
              className="btn-primary flex-1">
              <ExternalLink size={17} /> Submit Inquiry
            </a>
            <a href={`tel:${COURSE.phone}`} className="btn-outline px-4">
              <Phone size={17} />
            </a>
          </div>

          {/* About */}
          <div className="gt-card mx-4 p-4">
            <p className="font-display font-bold text-turf-800 text-lg mb-2">About The Grand Venue</p>
            <p className="text-turf-600 text-sm leading-relaxed">
              Great Trail's newly renovated event space redefines elegance for weddings, celebrations, and special gatherings. Featuring luxurious furnishings, designer lighting, stunning architectural details, and full handicap accessibility.
            </p>
          </div>

          {/* Event types */}
          <div className="px-4">
            <p className="text-xs font-semibold text-turf-400 uppercase tracking-widest mb-3">Event Types</p>
            <div className="space-y-2">
              {eventTypes.map(({ emoji, title, desc, url }) => (
                <a key={title} href={url} target="_blank" rel="noopener noreferrer"
                  className="gt-card flex items-center gap-4 p-4 active:scale-98 transition-transform">
                  <div className="w-12 h-12 bg-cream-200 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl">
                    {emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-turf-800">{title}</p>
                    <p className="text-turf-500 text-sm truncate">{desc}</p>
                  </div>
                  <span className="text-turf-300 flex-shrink-0">›</span>
                </a>
              ))}
            </div>
          </div>

          {/* Gallery link */}
          <div className="mx-4 gt-card p-4 bg-turf-700 text-white">
            <p className="font-display font-bold text-lg mb-1">See Our Gallery</p>
            <p className="text-cream-200 text-sm mb-3">Browse photos of weddings, events, and The Grand Venue.</p>
            <a href="https://greattrailgc.com/weddings-events/event-gallery/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-gold-300 text-sm font-semibold">
              View event gallery →
            </a>
          </div>

        </div>
      </PageWrapper>
    </>
  )
}
