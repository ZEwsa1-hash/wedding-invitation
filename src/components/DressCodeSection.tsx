'use client'

import { motion } from 'framer-motion'

const fadeSlideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const COLOR_SWATCHES = [
  { label: 'Бордо', bg: '#7B1C1C', border: undefined },
  { label: 'Кремовый', bg: '#F5F0E8', border: '1px solid rgba(255,255,255,0.4)' },
] as const

export function DressCodeSection() {
  return (
    <div className="flex flex-col items-center w-full px-8">
      {/* Heading */}
      <motion.h2
        variants={fadeSlideUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{
          fontFamily: 'var(--font-santa-catarina)',
          fontSize: '64px',
          color: '#2E1700',
          lineHeight: '100%',
          letterSpacing: 0,
          textAlign: 'center',
          marginTop: '15px',
        }}
      >
        ДРЕСС-КОД
      </motion.h2>

      {/* Description */}
      <motion.p
        variants={fadeSlideUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{
          fontFamily: 'var(--font-montserrat)',
          fontWeight: 400,
          fontSize: '11px',
          color: '#2E1700',
          lineHeight: '100%',
          letterSpacing: 0,
          textAlign: 'center',
          marginTop: '10px',
        }}
      >
        Мы будем признательны, если вы поддержите{' '}<br />атмосферу нашего дня, выбрав наряды{' '}<br />в бордовых и молочных оттенках
      </motion.p>

      {/* Color swatches */}
      <motion.div
        variants={fadeSlideUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-row gap-8 justify-center"
        style={{ marginTop: '30px' }}
      >
        {COLOR_SWATCHES.map(({ label, bg, border }) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <div
              style={{
                width: '67px',
                height: '67px',
                borderRadius: '50%',
                backgroundColor: bg,
                border: border,
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-montserrat)',
                fontWeight: 400,
                fontSize: '11px',
                color: '#2E1700',
              }}
              className="text-center"
            >
              {label}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
