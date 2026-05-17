import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const SPECIALITIES = [
  'General physician',
  'Gynecologist',
  'Dermatologist',
  'Pediatricians',
  'Neurologist',
  'Gastroenterologist',
]

const Doctors = () => {
  const { speciality } = useParams()
  const navigate = useNavigate()
  const [filterDoc, setFilterDoc] = useState([])
  const { doctors } = useContext(AppContext)

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality === speciality))
    } else {
      setFilterDoc(doctors)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  const selectSpeciality = (label) => {
    if (speciality === label) {
      navigate('/doctors')
    } else {
      navigate(`/doctors/${encodeURIComponent(label)}`)
    }
  }

  return (
    <div className='min-h-[calc(100dvh-8rem)] pb-16'>
      {/* Hero — About-style */}
      <section className='relative w-full overflow-hidden px-4 pt-10 sm:px-6 md:px-8'>
        <div className='pointer-events-none absolute inset-x-0 top-0 h-64 bg-linear-to-b from-primary/25 via-transparent to-transparent blur-3xl' />
        <div className='relative w-full'>
          <p className='text-xs font-semibold uppercase tracking-[0.35em] text-primary/90'>
            Find care
          </p>
          <h1 className='mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl'>
            Our{' '}
            <span className='bg-linear-to-r from-primary via-indigo-400 to-secondary bg-clip-text text-transparent'>
              doctors
            </span>
          </h1>
          <p className='mt-4 max-w-none text-base leading-relaxed text-white/60 sm:text-lg'>
            Browse by speciality and book an appointment with trusted professionals.
          </p>
        </div>
      </section>

      <div className='mt-10 w-full px-4 sm:px-6 md:mt-12 md:px-8'>
        <div className='flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12'>
          {/* Speciality sidebar / chips */}
          <aside className='shrink-0 lg:w-56'>
            <p className='text-sm font-semibold uppercase tracking-wide text-white/45'>
              Speciality
            </p>
            <div className='mt-4 flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap'>
              {SPECIALITIES.map((label) => {
                const active = speciality === label
                return (
                  <button
                    key={label}
                    type='button'
                    onClick={() => selectSpeciality(label)}
                    className={[
                      'rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all lg:w-full',
                      active
                        ? 'border-primary bg-primary text-white shadow-lg shadow-primary/25'
                        : 'border-white/15 bg-white/5 text-white/80 hover:border-primary/40 hover:bg-primary/15 hover:text-white',
                    ].join(' ')}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </aside>

          {/* Doctor grid */}
          <div className='min-w-0 flex-1'>
            <div className='mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between'>
              <div>
                <h2 className='text-xl font-semibold text-white sm:text-2xl'>
                  {speciality ? speciality : 'All doctors'}
                </h2>
                <p className='mt-1 text-sm text-white/55'>
                  {filterDoc.length} doctor{filterDoc.length === 1 ? '' : 's'} available
                </p>
              </div>
            </div>

            {filterDoc.length === 0 ? (
              <div className='rounded-2xl border border-white/10 bg-zinc-950/60 p-10 text-center'>
                <p className='text-lg font-medium text-white'>No doctors found</p>
                <p className='mt-2 text-sm text-white/55'>
                  Try another speciality or view all doctors.
                </p>
                <button
                  type='button'
                  onClick={() => navigate('/doctors')}
                  className='mt-6 inline-flex rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90'
                >
                  Show all doctors
                </button>
              </div>
            ) : (
              <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'>
                {filterDoc.map((item) => (
                  <Link
                    key={item._id}
                    to={`/appointment/${item._id}`}
                    className='group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/60 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-zinc-900/80 hover:shadow-lg hover:shadow-primary/10'
                  >
                    <div className='relative aspect-4/5 overflow-hidden bg-zinc-800'>
                      <img
                        src={item.image}
                        alt={item.name}
                        className='h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]'
                      />
                      <div className={`absolute right-2.5 top-2.5 rounded-full border border-white/10 bg-black/55 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide backdrop-blur-md ${item.available ? 'text-green-400' : 'text-gray-400'}`}>
                        <span className='flex items-center gap-1.5'>
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${item.available ? 'bg-green-400 shadow-[0_0_10px] shadow-green-400/80' : 'bg-gray-400'}`} />
                          {item.available ? 'Available' : 'Not Available'}
                        </span>
                      </div>
                    </div>
                    <div className='flex flex-1 flex-col gap-0.5 p-4'>
                      <p className='line-clamp-1 text-base font-semibold text-white transition group-hover:text-primary'>
                        {item.name}
                      </p>
                      <p className='text-sm text-white/55'>{item.speciality}</p>
                      <p className='mt-2 text-xs text-white/40'>
                        {item.degree}
                        <span className='mx-1.5 text-white/25'>·</span>
                        {item.experience}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Doctors
