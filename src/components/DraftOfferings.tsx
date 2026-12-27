import React, { CSSProperties } from 'react'
import { palette } from '../lib/palette'

/**
 * UNPUBLISHED — saved working concepts, NOT rendered on the public site.
 *
 * The four potential signature experiences. They are intentionally not imported
 * or displayed anywhere public: per Beth, they stay as working concepts until
 * their structure is finalized and demand is validated. Kept here, typeset in
 * the House grammar, so they are ready to introduce when approved. No pricing,
 * dates, testimonials, availability or booking commitments.
 */
const serif = "'Cormorant Garamond',serif"
const sans = "'Jost',sans-serif"
const balance = { textWrap: 'balance' as CSSProperties['textWrap'] }
const pretty = { textWrap: 'pretty' as CSSProperties['textWrap'] }

const eyebrow: CSSProperties = {
  fontFamily: sans, fontWeight: 400, fontSize: 11, letterSpacing: '0.36em',
  textTransform: 'uppercase', color: 'rgba(122,94,52,0.74)',
}

const EXPERIENCES = [
  { name: 'The Possibility Session', body: 'A dedicated founder experience designed to reveal overlooked opportunities, fresh perspectives and unexpected directions for growth.' },
  { name: 'Where Your Brand Belongs', body: 'A focused strategic engagement exploring the environments, experiences, audiences and channels where a brand\u2019s differences will matter most.' },
  { name: 'The Collaboration Atelier', body: 'A creative development experience focused on identifying and shaping meaningful collaborations between complementary brands, founders and industries.' },
  { name: 'The Founders\u2019 Table', body: 'An intimate gathering of inspiring founders, exchanging ideas, sharing experiences and exploring new possibilities together. This may eventually include curated gatherings in cities such as London.' },
]

/** Not used on the public homepage. Retained for internal review only. */
export function DraftOfferings() {
  return (
    <section style={{ position: 'relative', padding: 'clamp(40px,7vh,96px) 8vw', maxWidth: 1040, margin: '0 auto', textAlign: 'center' }}>
      <div style={eyebrow}>Ways to begin</div>
      <h2 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(30px,4.8vw,58px)', lineHeight: 1.06, color: palette.navy, margin: 'clamp(16px,2.4vh,28px) auto 0', maxWidth: '18ch', ...balance }}>A few ways we might explore what&rsquo;s possible together.</h2>
      <div className="home-pillars" style={{ marginTop: 'clamp(40px,6vh,72px)' }}>
        {EXPERIENCES.map((e) => (
          <div className="home-pillar" key={e.name}>
            <h3 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(22px,2.4vw,30px)', lineHeight: 1.12, color: palette.navy, margin: 0, maxWidth: '16ch' }}>{e.name}</h3>
            <p style={{ fontFamily: serif, fontWeight: 400, fontSize: 'clamp(16px,1.65vw,19px)', lineHeight: 1.6, color: 'rgba(43,39,35,0.8)', margin: 'clamp(12px,1.8vh,16px) 0 0', ...pretty }}>{e.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
