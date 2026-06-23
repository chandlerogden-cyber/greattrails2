import { ExternalLink, Phone, Flag, Clock } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import { COURSE, IMAGES, BOOKING } from '../lib/courseConfig'

export default function BookTeeTime() {
  return (
    <>
      <TopBar title="Book Tee Time" showBack />
      <PageWrapper noPadding>
        <div className="space-y-4 pb-6">

          {/* Hero */}
          <div className="relative h-48">
            <img src={IMAGES.course1} alt="Great Trail Golf Course"
              className="w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-turf-900/80 to-turf-900/20" />
            <div className="absolute bottom-0 left-0 p-5">
              <p className="text-gold-300 text-xs font-semibold uppercase tracking-widest">27 Holes</p>
              <h1 className="font-display text-white text-2xl font-bold">Book a Tee Time</h1>
            </div>
          </div>

          {/* Primary book button */}
          <div className="px-4">
            <a href={BOOKING.teeTime} target="_blank" rel="noopener noreferrer"
              className="btn-primary w-full py-4 text-base">
              <Flag size={20} /> Book Tee Time Online
            </a>
          </div>

          {/* Info card */}
          <div className="gt-card mx-4 p-4 space-y-3">
            <p className="font-semibold text-turf-800">Booking Details</p>
            <div className="flex items-start gap-3 text-sm text-turf-600">
              <Clock size={16} className="text-turf-400 flex-shrink-0 mt-0.5" />
              <span>{COURSE.hours}</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-turf-600">
              <Flag size={16} className="text-turf-400 flex-shrink-0 mt-0.5" />
              <span>27 holes — 3 unique 9-hole courses · Bent grass greens</span>
            </div>
            <p className="text-turf-400 text-xs pt-1">
              Booking opens in your browser via Club Caddie, Great Trail's official tee time system.
            </p>
          </div>

          {/* Rates link */}
          <div className="gt-card mx-4 p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-turf-800">Rates &amp; Passes</p>
              <p className="text-turf-500 text-sm">Green fees, season passes, twilight rates</p>
            </div>
            <a href="https://greattrailgc.com/golf/rates-passes/" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1 text-turf-600 text-sm font-semibold flex-shrink-0 ml-3">
              View <ExternalLink size={13} />
            </a>
          </div>

          {/* Call instead */}
          <div className="mx-4 border-t border-cream-200 pt-4">
            <p className="text-center text-turf-500 text-sm mb-3">Prefer to call?</p>
            <a href={`tel:${COURSE.phone}`} className="btn-outline w-full">
              <Phone size={18} /> Call {COURSE.phoneDisplay}
            </a>
          </div>

        </div>
      </PageWrapper>
    </>
  )
}
