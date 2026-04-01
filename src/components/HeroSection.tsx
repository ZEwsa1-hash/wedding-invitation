'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

import { WEDDING } from '@/lib/constants'

const STATIC_TEXT = 'приглашение на мероприятие  '

// Oval card dimensions
const OVAL_W = 349
const OVAL_H = 697
const BORDER = 15

// Inner decorative line: tight to the outer border
const INNER_GAP = 6
const INNER_INSET = BORDER + INNER_GAP

// Circular text path — inside both lines
const CX = OVAL_W / 2
const R = CX - INNER_INSET - 5 - 12 // past outer + inner (5px) borders with small gap

export function HeroSection() {
  return (
    <section
      className="relative w-[390px] overflow-hidden"
      style={{ height: 844, background: '#EEEDE8' }}
    >
      {/* Floral background */}
      <Image
        src="/images/floral-bg.jpg"
        alt=""
        fill
        sizes="390px"
        className="pointer-events-none object-cover"
        priority
      />

      {/* Oval card — absolutely positioned per design spec */}
      <div
        className="absolute"
        style={{ top: 63, left: 21, width: OVAL_W, height: OVAL_H }}
      >
        {/* Outer oval border with cream fill */}
        <div
          className="absolute inset-0"
          style={{
            borderRadius: 210,
            border: `${BORDER}px solid #E5B3B6`,
            background: '#EEEDE8',
          }}
        />

        {/* Static text ring — between outer border and inner line */}
        <div className="pointer-events-none absolute inset-0">
          <svg
            width={OVAL_W}
            height={OVAL_H}
            viewBox={`0 0 ${OVAL_W} ${OVAL_H}`}
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <path
                id="textPath"
                d={`M ${CX - R} ${CX + 3} a ${R} ${R} 0 1 1 ${R * 2} 0 a ${R} ${R} 0 1 1 ${-R * 2} 0`}
              />
            </defs>
            <text
              fontSize="15"
              fill="#E5B3B6"
              letterSpacing="1"
              fontFamily="Inter, sans-serif"
              fontWeight="400"
              textAnchor="middle"
            >
              <textPath href="#textPath" startOffset="25%">
                {STATIC_TEXT}
              </textPath>
            </text>
          </svg>
        </div>

        {/* Inner decorative oval line */}
        <div
          className="absolute"
          style={{
            top: INNER_INSET,
            left: INNER_INSET,
            right: INNER_INSET,
            bottom: INNER_INSET,
            borderRadius: 196,
            border: '5px solid #E5B3B6',
          }}
        />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute inset-0 flex flex-col items-center text-center"
          style={{ paddingTop: 60 }}
        >
          {/* Cherub */}
          <Image
            src="/images/cherub.png"
            alt=""
            width={130}
            height={130}
            style={{ marginTop: 60, marginBottom: 60, mixBlendMode: 'multiply' }}
          />

          {/* Main heading */}
          <p
            style={{
              fontFamily: 'var(--font-santa-catarina), serif',
              fontSize: 52,
              letterSpacing: '0.06em',
              color: '#2E1700',
              lineHeight: 1,
              marginBottom: 15,
            }}
          >
            СВАДЬБА
          </p>

          {/* Invitation body text */}
          <p
            style={{
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontWeight: 400,
              fontSize: 11,
              lineHeight: 1,
              letterSpacing: 0,
              textAlign: 'center',
              color: '#2E1700',
              paddingLeft: 44,
              paddingRight: 44,
            }}
          >
            Мы будем счастливы разделить с вами один из самых важных дней в нашей жизни.
            Приглашаем вас на нашу свадьбу, чтобы вместе создать тёплые и незабываемые воспоминания
          </p>

          {/* Date */}
          <p
            style={{
              fontFamily: 'var(--font-santa-catarina), serif',
              fontSize: 22,
              letterSpacing: '0.1em',
              color: '#2E1700',
              marginTop: 85,
            }}
          >
            {WEDDING.date}
          </p>

          {/* Decorative dot */}
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: '#E5B3B6',
              marginTop: 37,
            }}
          />
        </motion.div>
      </div>
    </section>
  )
}
