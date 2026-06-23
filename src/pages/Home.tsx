import { Link } from 'react-router-dom'
import { Flag, Bed, UtensilsCrossed, CloudSun, Tag, Phone, MapPin, Heart } from 'lucide-react'
import { PageWrapper } from '../components/layout/PageWrapper'
import { useAuth } from '../context/AuthContext'
import { COURSE, IMAGES } from '../lib/courseConfig'

const quickActions = [
  { label: 'Tee Time',  icon: Flag,            to: '/golf/book',      bg: 'bg-turf-700', text: 'text-white' },
  { label: 'Lodging',   icon: Bed,             to: '/explore/lodge',  bg: 'bg-turf-600', text: 'text-white' },
  { label: 'Dining',    icon: UtensilsCrossed, to: '/explore/dining', bg: 'bg-amber-700',text: 'text-white' },
  { label: 'Weather',   icon: CloudSun,        to: '/explore/weather',bg: 'bg-sky-600',  text: 'text-white' },
  { label: 'Deals',     icon: Tag,             to: '/explore/deals',  bg: 'bg-gold-500', text: 'text-turf-900' },
  { label: 'Events',    icon: Heart,           to: '/explore/events', bg: 'bg-turf-500', text: 'text-white' },
]

const pillars = [
  { emoji: '⛳', title: 'Golf', desc: '27 Holes · Bent Grass Greens', to: '/golf' },
  { emoji: '🍽️', title: 'Dine', desc: 'Tee House Social & Clubhouse Grille', to: '/explore/dining' },
  { emoji: '🛏️', title: 'Stay', desc: 'The Inn at Great Trail', to: '/explore/lodge' },
  { emoji: '💍', title: 'Celebrate', desc: 'Weddings · Events · Corporate', to: '/explore/events' },
]

export default function Home() {
  const { user } = useAuth()
  const firstName = user?.user_metadata?.full_name?.split(' ')[0] ?? null

  return (
    <div className="flex flex-col min-h-full">
      {/* Hero */}
      <div className="relative bg-turf-900 overflow-hidden" style={{ minHeight: 260 }}>
        <img
          src={IMAGES.heroHome}
          alt="Great Trail Golf Course"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-turf-900/40 via-turf-900/50 to-turf-900/80" />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-10">
          <img
            src={IMAGES.logo}
            alt={COURSE.name}
            className="w-48 object-contain mb-3 drop-shadow-lg"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
          />
          <p className="text-gold-300 text-xs font-semibold tracking-[0.2em] uppercase">
            {COURSE.location}
          </p>
          {firstName && (
            <p className="text-cream-200 text-sm mt-1">Welcome back, {firstName}!</p>
          )}
        </div>
      </div>

      <PageWrapper>
        {/* Quick actions */}
        <section>
          <div className="grid grid-cols-3 gap-2.5">
            {quickActions.map(({ label, icon: Icon, to, bg, text }) => (
              <Link key={to} to={to}
                className={`${bg} ${text} rounded-2xl p-3.5 flex flex-col items-center gap-1.5
                            active:scale-95 transition-transform duration-100 shadow-card`}>
                <Icon size={20} strokeWidth={1.75} />
                <span className="text-[11px] font-semibold text-center leading-tight">{label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Golf · Dine · Stay · Celebrate */}
        <section>
          <p className="text-xs font-semibold text-turf-400 uppercase tracking-widest mb-3">
            Everything at Great Trail
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {pillars.map(({ emoji, title, desc, to }) => (
              <Link key={to} to={to}
                className="gt-card p-4 flex flex-col gap-1 active:scale-98 transition-transform">
                <span className="text-2xl">{emoji}</span>
                <p className="font-display font-bold text-turf-800 text-base">{title}</p>
                <p className="text-turf-500 text-xs leading-snug">{desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured image — Lodging */}
        <section className="gt-card overflow-hidden">
          <div className="relative h-36">
            <img src={IMAGES.lodgingHero} alt="The Inn at Great Trail"
              className="w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-turf-900/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-4">
              <p className="text-gold-300 text-xs font-semibold uppercase tracking-widest">Lodging</p>
              <p className="text-white font-display font-bold text-lg">The Inn at Great Trail</p>
            </div>
          </div>
          <div className="p-4 flex items-center justify-between">
            <p className="text-turf-600 text-sm">5 rooms · 2 premier suites</p>
            <Link to="/explore/lodge"
              className="text-turf-700 text-sm font-semibold active:opacity-60">
              Book →
            </Link>
          </div>
        </section>

        {/* Stay & Play promo */}
        <section className="gt-card bg-turf-700 text-white p-4">
          <p className="text-gold-300 text-xs font-semibold tracking-widest uppercase mb-1">Best Value</p>
          <h3 className="font-display font-bold text-xl mb-1">Stay &amp; Play Package</h3>
          <p className="text-cream-200 text-sm leading-relaxed mb-3">
            Combine a round of golf with overnight lodging for the ultimate Northeast Ohio getaway.
          </p>
          <Link to="/explore/lodge"
            className="inline-flex items-center gap-1 bg-gold-500 text-turf-900 font-semibold text-sm px-4 py-2 rounded-xl active:opacity-80">
            Book Stay &amp; Play →
          </Link>
        </section>

        {/* Contact strip */}
        <section className="gt-card divide-y divide-cream-100">
          <a href={`tel:${COURSE.phone}`}
            className="flex items-center gap-3 p-4 active:bg-cream-50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-turf-100 flex items-center justify-center flex-shrink-0">
              <Phone size={18} className="text-turf-700" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-turf-500 font-medium">Pro Shop</p>
              <p className="text-turf-800 font-semibold">{COURSE.phoneDisplay}</p>
            </div>
            <span className="text-turf-300">›</span>
          </a>
          <a href={COURSE.mapsUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 active:bg-cream-50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-turf-100 flex items-center justify-center flex-shrink-0">
              <MapPin size={18} className="text-turf-700" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-turf-500 font-medium">Address</p>
              <p className="text-turf-800 font-semibold text-sm">{COURSE.fullAddress}</p>
            </div>
            <span className="text-turf-300">›</span>
          </a>
        </section>

        <div className="h-2" />
      </PageWrapper>
    </div>
  )
}
