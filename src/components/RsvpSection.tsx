'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

import { WEDDING } from '@/lib/constants'

type Attendance = 'coming' | 'not-coming'

const OVAL_W = 349
const OVAL_H = 697
const BORDER = 15
const INNER_INSET = BORDER + 6 // same gap as HeroSection

export function RsvpSection() {
  const [name, setName] = useState('')
  const [attendance, setAttendance] = useState<Attendance>('coming')
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <section
      className="relative w-[390px] overflow-hidden"
      style={{ height: 844, background: '#EEEDE8' }}
    >
      {/* Same floral background as Hero */}
      <Image
        src="/images/floral-bg.jpg"
        alt=""
        fill
        sizes="390px"
        className="pointer-events-none object-cover"
      />

      {/* Oval card — same structure and position as HeroSection */}
      <div
        className="absolute"
        style={{ top: 63, left: 21, width: OVAL_W, height: OVAL_H }}
      >
        {/* Outer oval border with bg fill */}
        <div
          className="absolute inset-0"
          style={{
            borderRadius: 210,
            border: `${BORDER}px solid #E5B3B6`,
            background: '#EEEDE8',
          }}
        />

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

        {/* Form content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute flex flex-col items-center"
          style={{ top: -8, left: 0, right: 0, bottom: 0, paddingTop: 0, paddingBottom: 100, paddingLeft: 50, paddingRight: 50 }}
        >
          {isSubmitted ? (
            <div className="flex flex-col items-center gap-5 text-center" style={{ flex: 1, justifyContent: 'center', display: 'flex' }}>
              <p
                style={{
                  fontFamily: 'var(--font-santa-catarina)',
                  fontSize: 64,
                  lineHeight: '88%',
                  color: '#2E1700',
                  textAlign: 'center',
                }}
              >
                Спасибо!
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-montserrat)',
                  fontWeight: 400,
                  fontSize: 11,
                  lineHeight: '100%',
                  color: '#2E1700',
                }}
              >
                Ждём вас {WEDDING.fullDate}
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-center w-full"
              style={{ gap: 0 }}
            >
              {/* Title */}
              <h2
                style={{
                  fontFamily: 'var(--font-santa-catarina)',
                  fontWeight: 400,
                  fontSize: 64,
                  lineHeight: '88%',
                  letterSpacing: '0%',
                  color: '#2E1700',
                  textAlign: 'center',
                  marginTop: 100,
                  marginBottom: 10,
                }}
              >
                АНКЕТА
                <br />
                ГОСТЯ
              </h2>

              {/* Subtitle */}
              <p
                style={{
                  fontFamily: 'var(--font-montserrat)',
                  fontWeight: 400,
                  fontSize: 11,
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  color: '#2E1700',
                  textAlign: 'center',
                  marginBottom: 55,
                }}
              >
                Просим подтвердить ваше присутствие на нашем&nbsp;празднике
              </p>

              {/* Name field with label above */}
              <div className="flex flex-col items-start" style={{ width: 250, gap: 6 }}>
                <label
                  htmlFor="rsvp-name"
                  style={{
                    fontFamily: 'var(--font-montserrat)',
                    fontWeight: 400,
                    fontSize: 11,
                    lineHeight: '100%',
                    color: '#2E1700',
                    opacity: 0.65,
                  }}
                >
                  Имя и фамилия
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  style={{
                    background: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid rgba(46,23,0,0.4)',
                    outline: 'none',
                    fontSize: 13,
                    color: '#2E1700',
                    width: '100%',
                    fontFamily: 'var(--font-montserrat)',
                    fontWeight: 400,
                    paddingBottom: 4,
                  }}
                />
              </div>

              {/* Radio group */}
              <div className="flex flex-col" style={{ gap: 10, width: 250, marginTop: 35 }}>
                <p
                  style={{
                    fontFamily: 'var(--font-montserrat)',
                    fontWeight: 400,
                    fontSize: 11,
                    lineHeight: '100%',
                    color: '#2E1700',
                    opacity: 0.8,
                  }}
                >
                  Присутствие на торжестве:
                </p>
                {(
                  [
                    { value: 'coming', label: 'Я приду / Мы придём' },
                    { value: 'not-coming', label: 'Прийти не получится' },
                  ] as const
                ).map(({ value, label }) => (
                  <label
                    key={value}
                    className="flex items-center gap-3 cursor-pointer"
                    style={{
                      fontFamily: 'var(--font-montserrat)',
                      fontWeight: 400,
                      fontSize: 13,
                      color: '#2E1700',
                    }}
                  >
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: '50%',
                        border: '1.5px solid #E5B3B6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        backgroundColor: attendance === value ? '#E5B3B6' : 'transparent',
                      }}
                    >
                      {attendance === value && (
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            background: '#fff',
                          }}
                        />
                      )}
                    </span>
                    <input
                      type="radio"
                      name="attendance"
                      value={value}
                      checked={attendance === value}
                      onChange={() => setAttendance(value)}
                      className="sr-only"
                    />
                    {label}
                  </label>
                ))}
              </div>

              {/* Submit button: 179×55, border 3px solid #E5B3B6 */}
              <button
                type="submit"
                className="group"
                style={{
                  background: 'transparent',
                  color: '#2E1700',
                  borderRadius: 9999,
                  width: 179,
                  height: 55,
                  fontSize: 14,
                  fontFamily: 'var(--font-montserrat)',
                  fontWeight: 400,
                  border: '3px solid #E5B3B6',
                  cursor: 'pointer',
                  marginTop: 40,
                  flexShrink: 0,
                  transition: 'background 0.2s, color 0.2s',
                }}
                onMouseEnter={e => {
                  const btn = e.currentTarget
                  btn.style.background = '#E5B3B6'
                  btn.style.color = '#fff'
                }}
                onMouseLeave={e => {
                  const btn = e.currentTarget
                  btn.style.background = 'transparent'
                  btn.style.color = '#2E1700'
                }}
              >
                Отправить
              </button>
            </form>
          )}
        </motion.div>

        {/* Date inside the oval, 50px from the bottom */}
        <p
          style={{
            position: 'absolute',
            bottom: 80,
            left: 0,
            right: 0,
            fontFamily: 'var(--font-santa-catarina)',
            fontWeight: 400,
            fontSize: 24,
            lineHeight: '100%',
            letterSpacing: '0%',
            color: '#2E1700',
            textAlign: 'center',
          }}
        >
          {WEDDING.date}
        </p>
      </div>
    </section>
  )
}
