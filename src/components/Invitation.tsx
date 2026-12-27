import React, { CSSProperties } from 'react'
import { El } from '../lib/El'
import type { Ctx } from '../lib/ctx'
import { palette } from '../lib/palette'

const serif = "'Cormorant Garamond',serif"
const sans = "'Jost',sans-serif"
const balance = { textWrap: 'balance' as CSSProperties['textWrap'] }
const pretty = { textWrap: 'pretty' as CSSProperties['textWrap'] }

/**
 * The final founder-to-founder invitation — the single, most prominent call to
 * action on the homepage, placed immediately after Believe in the Yes so that
 * reflective crescendo flows straight into the invitation. Centered editorial
 * type on a warm ivory ground, navy headline with an italic final line.
 *
 * The eyebrow "Founder to founder" sits only above the headline (not repeated
 * beneath the button). Believe in the Yes above carries no CTA, so this is the
 * only call to action in the closing sequence. Opens the existing Founder
 * Conversation note via ctx.openConversation.
 */
export function Invitation({ ctx }: { ctx: Ctx }) {
  const navyCta: CSSProperties = {
    fontFamily: sans, fontWeight: 500, fontSize: 12, letterSpacing: '0.26em', textTransform: 'uppercase',
    color: palette.linen, background: palette.navy, border: `1px solid ${palette.navy}`, borderRadius: 2,
    padding: '16px 42px', cursor: 'pointer',
  }
  return (
    <section aria-label="A founder-to-founder conversation" style={{ position: 'relative', background: 'linear-gradient(176deg,#efe7d6 0%,#e7ddc6 100%)', color: palette.ink }}>
      <div style={{ maxWidth: 1040, margin: '0 auto', padding: 'clamp(76px,13vh,168px) 8vw', textAlign: 'center' }}>
        <div style={{ fontFamily: sans, fontWeight: 400, fontSize: 11, letterSpacing: '0.36em', textTransform: 'uppercase', color: palette.teal }}>Founder to founder</div>
        <p style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(34px,5.6vw,68px)', lineHeight: 1.08, color: palette.navy, margin: 'clamp(18px,2.8vh,34px) auto 0', ...balance }}>
          Thirty minutes.<span style={{ display: 'block' }}>Two founders.</span><span style={{ display: 'block', fontStyle: 'italic', fontWeight: 400 }}>A few extraordinary possibilities.</span>
        </p>
        <p style={{ fontFamily: serif, fontWeight: 400, fontSize: 'clamp(18px,2.1vw,26px)', lineHeight: 1.5, color: 'rgba(43,39,35,0.92)', margin: 'clamp(30px,4.6vh,48px) auto 0', maxWidth: '40ch', ...pretty }}>Let&rsquo;s have a conversation about your brand, where it&rsquo;s going and what might be possible beyond the places you&rsquo;ve already imagined.</p>
        <div style={{ margin: 'clamp(30px,4.8vh,50px) auto 0' }}>
          <El as="button" onClick={ctx.openConversation} style={navyCta} hover={{ background: palette.navyDeep }}>Let&rsquo;s have a conversation</El>
        </div>
      </div>
    </section>
  )
}
