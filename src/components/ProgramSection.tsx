'use client'

import { motion } from 'framer-motion'

import { PROGRAM_ITEMS } from '@/lib/constants'

const CONTAINER_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const ITEM_VARIANTS = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
}

export function ProgramSection() {
  return (
    <div className="flex flex-col w-full" style={{ paddingTop: '40px' }}>
      {/* Heading */}
      <h2
        style={{
          fontFamily: 'var(--font-santa-catarina)',
          fontSize: '64px',
          color: '#2E1700',
          lineHeight: '100%',
          letterSpacing: 0,
          textAlign: 'center',
        }}
      >
        ПРОГРАММА
      </h2>

      {/* Timeline */}
      <motion.ol
        variants={CONTAINER_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="relative w-full list-none"
        style={{ paddingLeft: '48px', paddingRight: '32px', marginTop: '25px' }}
      >
        {/* Vertical line — thicker */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '32px',
            top: '8px',
            bottom: '8px',
            width: '2px',
            backgroundColor: '#2E1700',
            opacity: 0.4,
          }}
        />

        {PROGRAM_ITEMS.map((item, index) => (
          <motion.li
            key={item.time}
            variants={ITEM_VARIANTS}
            className="relative flex flex-col mb-6 last:mb-0"
            style={index > 0 ? { marginTop: '13px' } : undefined}
          >
            {/* Dot on the line */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-20px',
                top: '6px',
                width: '9px',
                height: '9px',
                borderRadius: '50%',
                backgroundColor: '#2E1700',
              }}
            />

            {/* Time */}
            <span
              style={{
                fontFamily: 'var(--font-montserrat)',
                fontWeight: 500,
                fontSize: '20px',
                color: '#2E1700',
                lineHeight: '100%',
                letterSpacing: 0,
              }}
            >
              {item.time}
            </span>

            {/* Description */}
            <span
              style={{
                fontFamily: 'var(--font-montserrat)',
                fontWeight: 400,
                fontSize: '11px',
                color: '#2E1700',
                lineHeight: '100%',
                letterSpacing: 0,
                marginTop: '4px',
              }}
            >
              {item.label}
            </span>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  )
}
