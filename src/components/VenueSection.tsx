'use client'

import { motion } from 'framer-motion'

import { WEDDING } from '@/lib/constants'

export function VenueSection() {
  return (
    <section
      className="relative w-[390px] overflow-hidden"
      style={{ height: '763px', backgroundColor: '#EEEDE8' }}
    >
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        {/* Title: АНДРЕЙ & КАТЯ */}
        <h2
          className="relative flex items-baseline justify-center leading-none"
          style={{ color: '#2E1700', gap: '56px' }}
        >
          {/* & — decorative, behind names */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              transform: 'translate(-50%, -20%)',
              fontFamily: 'var(--font-sammybliss)',
              fontSize: '96px',
              lineHeight: 1,
              opacity: 0.44,
              zIndex: 0,
              whiteSpace: 'nowrap',
            }}
          >
            &amp;
          </span>

          <span
            style={{
              fontFamily: 'var(--font-santa-catarina)',
              fontSize: '64px',
              lineHeight: 1,
              position: 'relative',
              zIndex: 1,
            }}
          >
            {WEDDING.groom}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-santa-catarina)',
              fontSize: '64px',
              lineHeight: 1,
              position: 'relative',
              zIndex: 1,
            }}
          >
            {WEDDING.bride}
          </span>
        </h2>

        {/* Description */}
        <p
          className="text-center"
          style={{
            fontFamily: 'var(--font-montserrat)',
            fontWeight: 400,
            fontSize: '11px',
            lineHeight: '130%',
            color: '#2E1700',
            width: '214px',
            marginTop: '24px',
            marginBottom: '36px',
          }}
        >
          Свадьба состоится {WEDDING.fullDate} в {WEDDING.time}.{' '}
          Будет проходить по адресу: {WEDDING.address}
        </p>

        {/* Map button */}
        <a
          href={WEDDING.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center transition-opacity hover:opacity-80 active:opacity-70"
          style={{
            marginTop: '63px',
            width: '273px',
            height: '54px',
            borderRadius: '53px',
            backgroundColor: '#2E1700',
            fontFamily: 'var(--font-montserrat)',
            fontSize: '14px',
            color: '#EEEDE8',
            letterSpacing: '0.04em',
          }}
        >
          Открыть карту
        </a>
      </motion.div>
    </section>
  )
}
