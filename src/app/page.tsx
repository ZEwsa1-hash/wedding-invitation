import Image from 'next/image'

import { HeroSection } from '@/components/HeroSection'
import { VenueSection } from '@/components/VenueSection'
import { ProgramSection } from '@/components/ProgramSection'
import { DressCodeSection } from '@/components/DressCodeSection'
import { RsvpSection } from '@/components/RsvpSection'

export default function Home() {
  return (
    <main>
      {/* Block 1: Hero — 390×844 */}
      <HeroSection />

      {/* Block 2: Venue — 390×763 */}
      <VenueSection />

      {/* Block 3: Program + DressCode — 390×1187 */}
      <div
        style={{ width: '390px', height: '1187px', position: 'relative', overflow: 'hidden' }}
        className="mx-auto flex flex-col"
      >
        {/* Floral background — full block */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image
            src="/images/floral-program.jpg"
            alt=""
            fill
            sizes="390px"
            style={{ objectFit: 'cover', objectPosition: 'center center' }}
            priority
          />
        </div>

        {/* Top floral spacer */}
        <div style={{ height: '55px', flexShrink: 0 }} />

        {/* Cream card — Program + Cherub + DressCode */}
        <div
          style={{
            backgroundColor: '#EEEDE8',
            borderRadius: '36px',
            flexShrink: 0,
            paddingBottom: '48px',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <ProgramSection />

          {/* Cherub — 75px margin top */}
          <div style={{ marginTop: '75px', display: 'flex', justifyContent: 'center' }}>
            <Image
              src="/images/cherub.png"
              alt=""
              width={120}
              height={140}
              style={{ mixBlendMode: 'multiply' }}
            />
          </div>

          <DressCodeSection />
        </div>

        {/* Bottom floral spacer */}
        <div style={{ flexShrink: 0, height: '100px', position: 'relative', zIndex: 1 }} />
      </div>

      {/* Block 4: RSVP — 390×844 */}
      <RsvpSection />
    </main>
  )
}
