import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import { COURSE } from '../lib/courseConfig'

const EMBED_KEY = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY

export default function Contact() {
  const mapSrc = EMBED_KEY
    ? `https://www.google.com/maps/embed/v1/place?key=${EMBED_KEY}&q=10154+Great+Trail+Dr,+Minerva,+OH+44657`
    : null

  return (
    <>
      <TopBar title="Contact & Directions" showBack />
      <PageWrapper noPadding>
        <div className="space-y-4 pb-6 pt-4">

          {/* Map */}
          <div className="gt-card overflow-hidden mx-4">
            {mapSrc ? (
              <iframe src={mapSrc} title="Great Trail location"
                className="w-full h-48 border-0" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <a href={COURSE.mapsUrl} target="_blank" rel="noopener noreferrer"
                className="flex flex-col items-center justify-center h-48 bg-turf-100 gap-2">
                <MapPin size={32} className="text-turf-400" />
                <p className="text-turf-600 text-sm font-medium">Tap to open in Maps</p>
              </a>
            )}
            <div className="p-4">
              <p className="font-semibold text-turf-800">{COURSE.address}</p>
              <p className="text-turf-500 text-sm">{COURSE.cityStateZip}</p>
              <a href={COURSE.mapsUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-2 text-turf-600 text-sm font-semibold active:opacity-60">
                Get Directions →
              </a>
            </div>
          </div>

          {/* Big action buttons */}
          <div className="px-4 grid grid-cols-3 gap-2">
            <a href={`tel:${COURSE.phone}`}
              className="btn-primary flex-col gap-1 py-4 text-xs font-semibold">
              <Phone size={20} />
              Call
            </a>
            <a href={`mailto:${COURSE.email}`}
              className="btn-outline flex-col gap-1 py-4 text-xs font-semibold">
              <Mail size={20} />
              Email
            </a>
            <a href={COURSE.mapsUrl} target="_blank" rel="noopener noreferrer"
              className="btn-outline flex-col gap-1 py-4 text-xs font-semibold">
              <MapPin size={20} />
              Map
            </a>
          </div>

          {/* Contact details */}
          <div className="gt-card mx-4 divide-y divide-cream-100">
            <a href={`tel:${COURSE.phone}`}
              className="flex items-center gap-3 p-4 active:bg-cream-50 transition-colors">
              <div className="w-10 h-10 bg-turf-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone size={17} className="text-turf-700" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-turf-500 font-medium">Phone</p>
                <p className="text-turf-800 font-semibold">{COURSE.phoneDisplay}</p>
              </div>
              <span className="text-turf-300">›</span>
            </a>
            <a href={`mailto:${COURSE.email}`}
              className="flex items-center gap-3 p-4 active:bg-cream-50 transition-colors">
              <div className="w-10 h-10 bg-turf-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail size={17} className="text-turf-700" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-turf-500 font-medium">Email</p>
                <p className="text-turf-800 font-semibold text-sm">{COURSE.email}</p>
              </div>
              <span className="text-turf-300">›</span>
            </a>
            <div className="flex items-center gap-3 p-4">
              <div className="w-10 h-10 bg-turf-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock size={17} className="text-turf-700" />
              </div>
              <div>
                <p className="text-xs text-turf-500 font-medium">Hours</p>
                <p className="text-turf-800 font-semibold text-sm">{COURSE.hours}</p>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="gt-card mx-4 p-4">
            <p className="font-semibold text-turf-800 mb-3">Follow Us</p>
            <div className="flex gap-2">
              <a href={COURSE.facebook} target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white rounded-xl py-3 text-sm font-semibold active:opacity-80">
                <Facebook size={17} /> Facebook
              </a>
              <a href={COURSE.instagram} target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-br from-purple-500 via-pink-500 to-amber-400 text-white rounded-xl py-3 text-sm font-semibold active:opacity-80">
                <Instagram size={17} /> Instagram
              </a>
            </div>
          </div>

        </div>
      </PageWrapper>
    </>
  )
}
