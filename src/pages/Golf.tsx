import { Routes, Route, Link } from 'react-router-dom'
import { Flag, Calendar, PlusCircle, BookOpen, Users, Trophy } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import { IMAGES } from '../lib/courseConfig'
import BookTeeTime from './BookTeeTime'
import MyTeeTimes from './MyTeeTimes'
import { useAuth } from '../context/AuthContext'

function GolfHome() {
  const { user } = useAuth()
  return (
    <>
      <TopBar title="Golf" />
      <PageWrapper noPadding>
        <div className="space-y-4 pb-6">

          {/* Hero */}
          <div className="relative h-44">
            <img src={IMAGES.course1} alt="Great Trail Golf"
              className="w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-turf-900/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5">
              <p className="text-gold-300 text-xs font-semibold uppercase tracking-widest">Minerva, Ohio</p>
              <p className="font-display text-white text-2xl font-bold">27-Hole Championship</p>
            </div>
          </div>

          {/* Actions */}
          <div className="px-4 space-y-2">
            <Link to="/golf/book"
              className="gt-card bg-turf-700 text-white flex items-center gap-4 p-4 active:scale-98 transition-transform">
              <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center flex-shrink-0">
                <Calendar size={22} className="text-gold-300" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">Book a Tee Time</p>
                <p className="text-turf-200 text-sm">Reserve online · Club Caddie</p>
              </div>
              <span className="opacity-50 text-xl">›</span>
            </Link>

            {user && (
              <Link to="/golf/my-tee-times"
                className="gt-card flex items-center gap-4 p-4 active:scale-98 transition-transform">
                <div className="w-12 h-12 bg-turf-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <PlusCircle size={22} className="text-turf-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-turf-800">My Tee Times</p>
                  <p className="text-turf-500 text-sm">View and log your bookings</p>
                </div>
                <span className="text-turf-300 text-xl">›</span>
              </Link>
            )}

            <a href="https://greattrailgc.com/golf/rates-passes/" target="_blank" rel="noopener noreferrer"
              className="gt-card flex items-center gap-4 p-4">
              <div className="w-12 h-12 bg-cream-200 rounded-xl flex items-center justify-center flex-shrink-0">
                <BookOpen size={22} className="text-turf-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-turf-800">Rates &amp; Passes</p>
                <p className="text-turf-500 text-sm">Green fees, twilight, season passes</p>
              </div>
              <span className="text-turf-300 text-xl">›</span>
            </a>

            <a href="https://greattrailgc.com/golf/leagues/" target="_blank" rel="noopener noreferrer"
              className="gt-card flex items-center gap-4 p-4">
              <div className="w-12 h-12 bg-cream-200 rounded-xl flex items-center justify-center flex-shrink-0">
                <Users size={22} className="text-turf-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-turf-800">Leagues</p>
                <p className="text-turf-500 text-sm">Join a golf league</p>
              </div>
              <span className="text-turf-300 text-xl">›</span>
            </a>

            <a href="https://greattrailgc.com/golf/outings/" target="_blank" rel="noopener noreferrer"
              className="gt-card flex items-center gap-4 p-4">
              <div className="w-12 h-12 bg-cream-200 rounded-xl flex items-center justify-center flex-shrink-0">
                <Trophy size={22} className="text-turf-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-turf-800">Golf Outings</p>
                <p className="text-turf-500 text-sm">Corporate &amp; group events</p>
              </div>
              <span className="text-turf-300 text-xl">›</span>
            </a>
          </div>

          {/* Course stats */}
          <div className="gt-card mx-4 p-4">
            <p className="font-semibold text-turf-800 mb-3">Course Details</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Total Holes', value: '27' },
                { label: 'Courses', value: '3 × 9' },
                { label: 'Greens', value: 'Bent Grass' },
                { label: 'Location', value: 'Minerva, OH' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-cream-100 rounded-xl p-3 text-center">
                  <p className="text-turf-400 text-xs font-medium uppercase tracking-wide">{label}</p>
                  <p className="font-display text-turf-800 font-bold text-lg mt-0.5">{value}</p>
                </div>
              ))}
            </div>
            <a href="https://greattrailgc.com/golf/course-details/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center mt-3 text-turf-600 text-sm font-semibold gap-1">
              Full course details →
            </a>
          </div>

        </div>
      </PageWrapper>
    </>
  )
}

export default function Golf() {
  return (
    <Routes>
      <Route index element={<GolfHome />} />
      <Route path="book" element={<BookTeeTime />} />
      <Route path="my-tee-times" element={<MyTeeTimes />} />
    </Routes>
  )
}
