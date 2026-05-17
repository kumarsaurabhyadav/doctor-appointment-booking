import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const highlights = [
  {
    title: 'Efficiency',
    desc: 'Streamlined appointment scheduling that fits into your busy lifestyle.',
  },
  {
    title: 'Convenience',
    desc: 'Access to a network of trusted healthcare professionals in your area.',
  },
  {
    title: 'Personalization',
    desc: 'Tailored recommendations and reminders to help you stay on top of your health.',
  },
]

const stats = [
  { value: '15+', label: 'Doctors on platform' },
  { value: '6', label: 'Specialities' },
  { value: '24/7', label: 'Booking access' },
]

/** Full-bleed horizontal padding; inner uses most of the viewport on desktop */
const pageX = 'w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-16 2xl:px-20'
const wide = 'mx-auto w-full max-w-7xl'

const About = () => {
  return (
    <div className='min-h-[calc(100dvh-8rem)] w-full overflow-x-hidden pb-20'>
      {/* About us — center text, wide shell */}
      <section className={`relative border-b border-white/10 ${pageX} pt-10 pb-12 sm:pt-12 sm:pb-14`}>
        <div className='pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(95,111,255,0.2),transparent)]' />

        <div className={`${wide} relative flex flex-col items-center text-center`}>
          <div className='flex items-center justify-center gap-3'>
            <span className='h-px w-10 bg-linear-to-r from-transparent to-primary sm:w-16' />
            <p className='text-xs font-semibold uppercase tracking-[0.4em] text-primary'>Prescripto</p>
            <span className='h-px w-10 bg-linear-to-l from-transparent to-primary sm:w-16' />
          </div>

          <h1 className='mt-6 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl'>
            About{' '}
            <span className='bg-linear-to-r from-primary via-indigo-300 to-secondary bg-clip-text text-transparent'>
              us
            </span>
          </h1>

          <p className='mt-5 max-w-3xl text-pretty text-base leading-relaxed text-white/55 sm:text-lg md:text-xl'>
            We make healthcare access simpler — from booking trusted doctors to staying on top of your care,
            without the usual hassle.
          </p>
        </div>
      </section>

      {/* Image — bada, centered, UI ke liye clear presence */}
      <section className={`${pageX} mt-10 sm:mt-12`}>
        <div className={wide}>
          <div className='flex justify-center'>
            <div className='relative w-full max-w-[min(92vw,440px)] sm:max-w-[min(90vw,520px)] md:max-w-[min(88vw,600px)] lg:max-w-[min(85vw,680px)]'>
              <div className='absolute -inset-1 rounded-3xl bg-linear-to-br from-primary/40 via-indigo-500/25 to-secondary/35 opacity-90 blur-lg' />
              <div className='relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50 sm:rounded-3xl'>
                <img
                  src={assets.about_image}
                  alt='Healthcare team at Prescripto'
                  className='h-full w-full object-cover object-center'
                />
                <div className='pointer-events-none absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-black/15' />
                <p className='absolute bottom-4 left-4 right-4 text-center text-sm font-medium text-white/95 sm:bottom-5 sm:text-base'>
                  Real doctors. Real care. One simple platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story + vision — full width of max-w-7xl */}
      <section className={`${pageX} mt-10 sm:mt-14`}>
        <div className={`${wide} space-y-8`}>
          <div className='mx-auto max-w-4xl text-center text-white/75'>
            <p className='text-pretty text-base leading-[1.75] sm:text-lg lg:text-xl'>
              Welcome to <span className='font-semibold text-white'>Prescripto</span> — your partner for
              scheduling visits and staying organised. We built this for people who want less admin and more
              peace of mind. We keep improving the experience with modern tech so booking stays fast, clear,
              and dependable — whether it is your first appointment or ongoing treatment.
            </p>
          </div>

          <div className='rounded-2xl bg-linear-to-r from-primary/40 via-indigo-500/25 to-secondary/40 p-px shadow-[0_20px_50px_-25px_rgba(95,111,255,0.4)] lg:rounded-3xl'>
            <div className='rounded-[15px] bg-zinc-950/90 px-6 py-6 text-center sm:rounded-2xl sm:px-8 sm:py-8 lg:px-12 lg:py-10'>
              <h2 className='text-sm font-semibold uppercase tracking-widest text-primary'>Our vision</h2>
              <p className='mx-auto mt-4 max-w-4xl text-base leading-relaxed text-white/80 sm:text-lg lg:text-xl'>
                A seamless healthcare experience for everyone — fewer barriers between you and the care you
                deserve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats + CTAs — full width grid */}
      <section className={`${pageX} mt-12 sm:mt-16`}>
        <div className={wide}>
          <div className='grid grid-cols-1 gap-4 border-t border-white/10 pt-10 sm:grid-cols-3 sm:gap-5 lg:gap-6'>
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className='rounded-2xl border border-white/10 bg-zinc-950/60 px-6 py-6 text-center backdrop-blur-md sm:py-8'
              >
                <p className='text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl'>{value}</p>
                <p className='mt-2 text-xs font-medium uppercase tracking-wider text-white/45'>{label}</p>
              </div>
            ))}
          </div>

          <div className='mt-10 flex flex-wrap items-center justify-center gap-4 sm:mt-12'>
            <Link
              to='/doctors'
              className='group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-3.5 text-sm font-bold text-white shadow-[0_0_40px_-10px_rgba(95,111,255,0.75)] transition hover:shadow-[0_0_50px_-8px_rgba(95,111,255,0.9)]'
            >
              <span className='absolute inset-0 bg-linear-to-r from-primary via-indigo-500 to-secondary' />
              <span className='absolute inset-0 bg-linear-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition group-hover:opacity-100' />
              <span className='relative'>Browse doctors</span>
            </Link>
            <Link
              to='/contact'
              className='inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white/90 backdrop-blur-sm transition hover:border-primary/50 hover:bg-primary/10 hover:text-white'
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className={`${pageX} mt-16 sm:mt-20`}>
        <div className={wide}>
          <div className='flex flex-col gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between'>
            <div>
              <p className='text-xs font-semibold uppercase tracking-[0.35em] text-white/40'>Why us</p>
              <h2 className='mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl'>
                Built for <span className='text-primary'>confidence</span>
              </h2>
            </div>
            <p className='max-w-xl text-sm leading-relaxed text-white/50 sm:text-right sm:text-base lg:text-lg'>
              Three pillars that shape how we design every screen you see.
            </p>
          </div>

          <div className='mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6'>
            {highlights.map(({ title, desc }, i) => (
              <div
                key={title}
                className='group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/45 hover:bg-zinc-900/90 hover:shadow-[0_20px_50px_-25px_rgba(95,111,255,0.35)] sm:p-7 lg:p-8'
              >
                <div className='absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/25' />
                <span className='relative text-5xl font-black leading-none text-white/6 transition group-hover:text-primary/25 lg:text-6xl'>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className='relative mt-2 text-xl font-semibold text-white lg:text-2xl'>{title}</h3>
                <p className='relative mt-3 text-sm leading-relaxed text-white/55 lg:text-base'>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
