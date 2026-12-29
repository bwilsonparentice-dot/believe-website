import React, { CSSProperties } from 'react'
import { El } from '../lib/El'
import type { Ctx } from '../lib/ctx'
import { ImageSlot } from './ImageSlot'
import { CORE_TEAM, PHOTOS } from '../data'
import { GoodCompany } from './GoodCompany'
import { palette } from '../lib/palette'

const serif = "'Cormorant Garamond',serif"
const sans = "'Jost',sans-serif"
const balance = { textWrap: 'balance' as CSSProperties['textWrap'] }
const pretty = { textWrap: 'pretty' as CSSProperties['textWrap'] }
// Readability + warmth (WCAG AA). A deeper antique gold / warm brown for italic
// statements on ivory (replaces the paler palette.gold in display text; ~5.2:1 on
// cream), a deeper gold for small uppercase labels (~5.7:1), and a warm antique
// gold reserved as a subtle accent on the deep navy collaboration band.
const goldText = '#7a5824'
const goldLabel = '#6f5424'
const antiqueGold = '#c9a24e'

// ── 2027 Strategic Evolution · homepage as brand manifesto ───────────────────
// The homepage is an elegant invitation into a world of unexpected possibilities,
// not an agency brochure. The signature statements carry the page as defining
// visual and emotional moments; supporting copy is minimal, and the detail lives
// in the individual rooms of the House. Less explanation. More meaning. More
// intrigue.
//
// The four potential signature experiences are saved as unpublished working
// concepts (src/components/DraftOfferings.tsx) and are intentionally NOT
// rendered on the public site. A subtle One Leaf at a Time reference stays below.

const eyebrow: CSSProperties = {
  fontFamily: sans, fontWeight: 400, fontSize: 11, letterSpacing: '0.36em',
  textTransform: 'uppercase', color: goldLabel,
}
const body: CSSProperties = {
  fontFamily: serif, fontWeight: 400, fontSize: 'clamp(18px,2.1vw,26px)', lineHeight: 1.5, color: 'rgba(43,39,35,0.92)', ...balance,
}
// a quiet underlined door, reused from the House grammar
const ghost: CSSProperties = {
  fontFamily: sans, fontWeight: 400, fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase',
  color: 'rgba(43,39,35,0.84)', background: 'transparent', border: 'none', borderBottom: '1px solid rgba(122,94,52,0.55)',
  padding: '0 0 7px', cursor: 'pointer',
}
// The one teal wayfinding link treatment: deep muted teal text and underline;
// hover/focus deepen it (hover below, keyboard focus ring in index.css at
// .home-cta-teal:focus-visible). Other ghost links stay as-is.
const ghostTeal: CSSProperties = { ...ghost, color: palette.teal, borderBottom: '1px solid rgba(21,106,102,0.55)' }
const navyCta: CSSProperties = {
  fontFamily: sans, fontWeight: 500, fontSize: 12, letterSpacing: '0.26em', textTransform: 'uppercase',
  color: palette.linen, background: palette.navy, border: `1px solid ${palette.navy}`, borderRadius: 2,
  padding: '15px 34px', cursor: 'pointer',
}

function Section({ children, style, className }: { children: React.ReactNode; style?: CSSProperties; className?: string }) {
  return (
    <section className={className} style={{ position: 'relative', padding: 'clamp(76px,13vh,168px) 8vw', maxWidth: 1040, margin: '0 auto', textAlign: 'center', ...style }}>
      {children}
    </section>
  )
}

// Every face is the same size here (no lead emphasis): an elongated capsule with
// a delicate offset brass outline, matching the People page so the two read as
// one family.
function TeamFace({ m, ctx, variant = 'default' }: { m: typeof CORE_TEAM[number]; ctx: Ctx; variant?: 'default' | 'index' }) {
  const anchor = m.name ? m.name.split(' ')[0].toLowerCase() : ''
  const open = anchor ? ctx.openPeopleAt(anchor) : ctx.openPeople
  const isIndex = variant === 'index'
  const width = isIndex ? 'clamp(92px,9.6vw,114px)' : 'clamp(108px,11.8vw,130px)'
  return (
    <El as="button" className="home-teamface" onClick={open} aria-label={`Meet ${m.name || m.role} on the People page`} style={{ width, display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit', color: 'inherit', textAlign: 'center' }}>
      <div className="home-teamface__frame" style={{ position: 'relative', width: '100%', aspectRatio: '0.685' }}>
        <div className="home-teamface__outline" aria-hidden="true" />
        <div className="home-teamface__img" style={{ position: 'absolute', inset: 0, borderRadius: '999px', overflow: 'hidden', boxShadow: isIndex ? '0 18px 30px -22px rgba(60,44,20,0.5)' : '0 20px 34px -22px rgba(60,44,20,0.5)' }}>
          <ImageSlot src={m.photo} alt={`Portrait of ${m.name || m.role}`} placeholder={`Editorial portrait of ${m.name || m.role}`} fit="cover" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectPosition: m.pos || 'center 28%' }} />
        </div>
      </div>
      <div className="home-teamface__name" style={{ fontFamily: serif, fontWeight: 500, fontSize: isIndex ? 16 : 17, marginTop: isIndex ? 13 : 14, color: palette.ink }}>{m.name ? m.name.split(' ')[0] : m.role}</div>
      <div style={{ fontFamily: sans, fontWeight: 400, fontSize: isIndex ? 9 : 9.5, letterSpacing: '0.2em', textTransform: 'uppercase', color: palette.olive, marginTop: 5, lineHeight: 1.4 }}>{m.roleShort || m.role}</div>
    </El>
  )
}

// The three strategic pillars: each signature statement, each answered in a
// single compelling sentence. No numbers, no category labels.
const PILLARS = [
  { statement: 'Where your brand belongs.', line: 'Discover the places where your brand\u2019s differences will really matter.' },
  { statement: 'Who your brand belongs beside.', line: 'Discover unexpected partners who share your audience, values or imagination.' },
  { statement: 'What\u2019s possible together.', line: 'Imagine new products, experiences and opportunities that bring those connections to life.' },
]

// Illustrative collaboration possibilities — conceptual examples only, never a
// representation of completed or secured partnerships. Framed as such by the
// "Imagined possibilities" label above them. A few evocative lines, not a list.
const POSSIBILITIES = [
  'A fashion collection with its own signature beverage.',
  'A skincare brand and a tea maker creating a beautiful evening ritual.',
  'An artisan chocolatier and a nut butter brand creating a limited-edition indulgence.',
]

/**
 * The Believe Studio homepage — a manifesto experienced inside the House. The
 * welcome, the hero, a point of view, the methodology, collaborations, beyond
 * the shelf, the founder focus, Beth's letter and a quiet One Leaf reference.
 * Believe in the Yes and the final invitation follow at the App level.
 */
export function Home({ ctx }: { ctx: Ctx }) {
  return (
    <div className="home" style={{ position: 'relative', background: 'linear-gradient(176deg,#f1e9d8 0%,#efe6d3 50%,#e9dfc9 100%)', color: palette.ink }}>

      {/* ── The welcome — the first words a visitor meets as the house opens. ── */}
      <div className="home-welcome">
        <p className="home-welcome__hello">Welcome.</p>
        <p className="home-welcome__sub">We&rsquo;ve been waiting for you.</p>
      </div>

      {/* ── Hero · the signature positioning + the women-led mission ── */}
      <Section className="home-hero" style={{ paddingTop: 'clamp(18px,3vh,34px)' }}>
        <div style={eyebrow}>A House for Founders</div>
        <h1 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(36px,6.4vw,78px)', lineHeight: 1.03, color: palette.ink, margin: 'clamp(20px,3vh,34px) auto 0', maxWidth: '16ch', ...balance }}>Your brand doesn&rsquo;t belong everywhere.</h1>
        <p style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(21px,3vw,32px)', color: goldText, margin: '0.45em auto 0', ...balance }}>And that&rsquo;s a beautiful thing.</p>
        <p style={{ fontFamily: serif, fontWeight: 400, fontSize: 'clamp(19px,2.3vw,27px)', lineHeight: 1.5, color: 'rgba(43,39,35,0.92)', margin: 'clamp(30px,4.6vh,52px) auto 0', maxWidth: '34ch', ...balance }}>We help founders grow their brands through creative strategy, unexpected channels and meaningful collaborations.</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '18px 26px', margin: 'clamp(34px,5vh,56px) auto 0' }}>
          <El as="button" onClick={ctx.openConversation} style={navyCta} hover={{ background: palette.navyDeep }}>Let&rsquo;s explore what&rsquo;s possible</El>
          <El as="button" className="home-cta-teal" onClick={ctx.openDirectory} style={ghostTeal} hover={{ color: palette.tealDeep, borderColor: 'rgba(16,79,75,0.95)' }}>Explore the House &rarr;</El>
        </div>
      </Section>

      {/* ── A point of view · demand before distribution ── */}
      <Section className="home-perspective" style={{ paddingTop: 'clamp(40px,7vh,96px)', paddingBottom: 'clamp(44px,8vh,104px)' }}>
        <p style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(40px,6.6vw,78px)', lineHeight: 1.04, letterSpacing: '-0.01em', color: palette.navy, margin: '0 auto', maxWidth: '14ch', ...balance }}>Demand before distribution.</p>
        <p style={{ ...body, maxWidth: '38ch', margin: 'clamp(26px,4vh,44px) auto 0' }}>Find the places where your brand&rsquo;s differences will really matter.</p>
        <El as="button" className="home-cta-teal" onClick={ctx.openStudioPageAt('demand-before-distribution')} style={{ ...ghostTeal, marginTop: 'clamp(30px,5vh,48px)' }} hover={{ color: palette.tealDeep, borderColor: 'rgba(16,79,75,0.95)' }}>Explore our approach &rarr;</El>
      </Section>

      {/* ── The methodology · three pillars, one sentence each ── */}
      <Section style={{ paddingTop: 'clamp(20px,4vh,56px)', paddingBottom: 'clamp(40px,7vh,96px)' }}>
        <div className="home-pillars">
          {PILLARS.map((p) => (
            <div className="home-pillar" key={p.statement}>
              <h3 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(26px,2.9vw,38px)', lineHeight: 1.08, color: palette.navy, margin: 0, maxWidth: '14ch' }}>{p.statement}</h3>
              <p style={{ fontFamily: serif, fontWeight: 400, fontSize: 'clamp(17px,1.8vw,21px)', lineHeight: 1.55, color: 'rgba(43,39,35,0.9)', margin: 'clamp(14px,2vh,20px) 0 0', maxWidth: '26ch', ...pretty }}>{p.line}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* a quiet photographic breath before the collaborations chapter */}
      <div style={{ padding: 'clamp(8px,2vh,28px) 8vw clamp(16px,3.5vh,44px)' }}>
        <figure className="home-pov" style={{ margin: '0 auto', maxWidth: 940 }}>
          <ImageSlot src={PHOTOS.conversation} alt="An intimate interior set for conversation: two chairs drawn close, warm light, the sense of an idea taking shape" placeholder="an intimate interior, two chairs set for conversation" fit="cover" loading="lazy" style={{ width: '100%', height: '100%', objectPosition: 'center 52%' }} />
        </figure>
      </div>

      {/* ── Our signature collaboration philosophy · a striking deep-navy editorial
          pause within the ivory homepage, immediately before Beyond the Shelf. A
          two-part statement (the second given dominant space) with a subtle antique
          gold accent, then three clearly conceptual illustrative possibilities.
          Typography only: no cards, icons, imagery, service lists or CTA. ── */}
      <div style={{ background: palette.navyDeep, color: palette.linen }}>
        <div style={{ maxWidth: 1140, margin: '0 auto', padding: 'clamp(74px,13vh,168px) 8vw', textAlign: 'center' }}>
          <p style={{ fontFamily: serif, fontWeight: 400, fontSize: 'clamp(21px,2.8vw,33px)', lineHeight: 1.34, color: 'rgba(250,244,234,0.9)', margin: '0 auto', maxWidth: '26ch', ...balance }}>The right collaboration doesn&rsquo;t simply introduce your brand to another audience.</p>
          <p style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(34px,5.6vw,72px)', lineHeight: 1.08, color: palette.linen, margin: 'clamp(30px,5vh,54px) auto 0', maxWidth: '22ch', ...balance }}>It creates something <span style={{ fontStyle: 'italic', color: antiqueGold, whiteSpace: 'nowrap' }}>neither brand</span> could have imagined alone.</p>

          <div style={{ marginTop: 'clamp(54px,9vh,112px)' }}>
            <div aria-hidden="true" style={{ width: 54, height: 1, background: antiqueGold, opacity: 0.7, margin: '0 auto clamp(22px,3.6vh,34px)' }} />
            <div style={{ fontFamily: sans, fontWeight: 400, fontSize: 11, letterSpacing: '0.36em', textTransform: 'uppercase', color: antiqueGold }}>Imagined possibilities</div>
            <div style={{ marginTop: 'clamp(26px,4.4vh,40px)' }}>
              {POSSIBILITIES.map((t) => (
                <p key={t} style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(18px,2.1vw,25px)', lineHeight: 1.5, color: 'rgba(250,244,234,0.86)', margin: 'clamp(12px,2vh,18px) auto 0', maxWidth: '40ch', ...balance }}>{t}</p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Beyond the shelf · unconventional channels ── */}
      <Section style={{ paddingTop: 'clamp(40px,7vh,96px)', paddingBottom: 'clamp(40px,7vh,96px)' }}>
        <h2 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(40px,6.6vw,80px)', lineHeight: 1.03, letterSpacing: '-0.01em', color: palette.navy, margin: '0 auto', maxWidth: '12ch', ...balance }}>Beyond the shelf.</h2>
        <p style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(20px,2.4vw,29px)', lineHeight: 1.4, color: goldText, margin: 'clamp(26px,4vh,44px) auto 0', maxWidth: '26ch', ...balance }}>Distribution begins with a place. Demand begins with a person.</p>
        <p style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(22px,3vw,34px)', lineHeight: 1.24, color: palette.navy, margin: 'clamp(40px,6vh,70px) auto 0', maxWidth: '22ch', ...balance }}>We look for the places where a brand belongs, not simply more places to be.</p>
        <p style={{ fontFamily: sans, fontWeight: 400, fontSize: 12, letterSpacing: '0.04em', color: 'rgba(43,39,35,0.74)', margin: 'clamp(22px,3.2vh,32px) auto 0', maxWidth: '38ch', lineHeight: 1.7 }}>Our retail intelligence stays at the heart of this work.</p>
      </Section>

      {/* ── For founders who see things differently ── */}
      <Section style={{ paddingTop: 'clamp(44px,8vh,112px)', paddingBottom: 'clamp(44px,8vh,112px)' }}>
        <h2 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(32px,5.2vw,64px)', lineHeight: 1.05, color: palette.navy, margin: '0 auto', maxWidth: '16ch', ...balance }}>For founders who see things differently.</h2>
        <p style={{ ...body, maxWidth: '40ch', margin: 'clamp(28px,4.4vh,48px) auto 0', ...pretty }}>We are drawn to founders who challenge conventions and imagine what does not yet exist.</p>
        <p style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(19px,2.3vw,27px)', lineHeight: 1.45, color: 'rgba(43,39,35,0.9)', margin: 'clamp(26px,4vh,42px) auto 0', maxWidth: '34ch', ...balance }}>A house for founders who believe there is more to their brand&rsquo;s story.</p>
      </Section>

      {/* ── The founder · Beth's story, the team, the brands in our orbit ── */}
      <Section style={{ paddingBottom: 'clamp(56px,10vh,122px)' }}>
        {/* Two-column editorial composition: Beth's letter on the left, the team
            in the original 3 + 2 centered pyramid on the right. On mobile the grid
            collapses and the letter stacks above the team. The block aligns to the
            page's 1040 column. */}
        <div className="home-founder" style={{ width: 'min(1040px, calc(100vw - clamp(32px,6vw,110px)))', marginLeft: '50%', transform: 'translateX(-50%)' }}>
          <div className="home-founder__letter" style={{ textAlign: 'left' }}>
            <div aria-hidden="true" style={{ width: 56, height: 1, background: 'rgba(122,94,52,0.55)', margin: '0 0 clamp(26px,4.4vh,46px)' }} />
            <div className="home-letter">
              <p style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(30px,5vw,58px)', lineHeight: 1.05, letterSpacing: '-0.01em', color: palette.navy, margin: 0, maxWidth: '16ch', ...balance }}>I&rsquo;ve been in your shoes.</p>
              <div className="home-letter__body" style={{ marginTop: 'clamp(26px,4vh,44px)' }}>
                {[
                  'I started Sipp in my kitchen and grew it into a national beverage brand. I know what it takes to turn an idea into a business.',
                  'The most meaningful opportunities, I have found, appear when we look beyond the obvious. Believe Studio exists to help founders find them.',
                  'Because sometimes, all it takes is someone who sees what could be.',
                ].map((t, i) => (
                  <p key={i} style={{ fontFamily: serif, fontWeight: 400, fontSize: 'clamp(18px,2.05vw,24px)', lineHeight: 1.56, color: 'rgba(43,39,35,0.9)', margin: i === 0 ? 0 : 'clamp(16px,2.4vh,22px) 0 0', maxWidth: '48ch', ...pretty }}>{t}</p>
                ))}
                <p style={{ fontFamily: sans, fontWeight: 400, fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: goldLabel, margin: 'clamp(24px,3.6vh,32px) 0 0' }}>Beth Wilson-Parentice, Founder</p>
              </div>
            </div>

          </div>

          {/* the team in the original 3 + 2 centered pyramid */}
          <div className="home-founder__team">
            <div className="home-team">
              {CORE_TEAM.map((m, i) => (
                <React.Fragment key={i}>
                  {i === 3 && <div className="team-row-break" aria-hidden="true" />}
                  <TeamFace m={m} ctx={ctx} variant="index" />
                </React.Fragment>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 'clamp(30px,5vh,52px)' }}>
              <El as="button" onClick={ctx.openPeople} style={ghost} hover={{ color: palette.ink, borderColor: 'rgba(43,39,35,0.8)' }}>Meet the people of Believe Studio &rarr;</El>
            </div>
          </div>
        </div>

        {/* Good Company — the brands in our orbit. */}
        <GoodCompany />
      </Section>

      {/* ── A subtle One Leaf at a Time reference — the philosophy of possibility
          that inspires how we work with founders. Kept quiet and natural, with no
          suggestion of an available program; B. WONDER and One Leaf at a Time
          keep their independent identity. The emotional crescendo (Believe in the
          Yes) and the final invitation follow at the App level. ── */}
      <Section style={{ paddingTop: 'clamp(44px,8vh,110px)', paddingBottom: 'clamp(30px,5.5vh,72px)' }}>
        <div aria-hidden="true" style={{ width: 54, height: 1, background: 'rgba(122,94,52,0.5)', margin: '0 auto clamp(24px,4vh,40px)' }} />
        <p style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(24px,3.4vw,42px)', lineHeight: 1.12, color: palette.navy, margin: '0 auto', maxWidth: '20ch', ...balance }}>Every brand begins with someone&rsquo;s dream.</p>
        <p style={{ fontFamily: serif, fontWeight: 400, fontSize: 'clamp(17px,1.9vw,22px)', lineHeight: 1.55, color: 'rgba(43,39,35,0.9)', margin: 'clamp(22px,3.4vh,36px) auto 0', maxWidth: '40ch', ...pretty }}>We help founders look past the next sale to the bigger vision behind it. A belief in possibility inspired by Beth&rsquo;s One Leaf at a Time practice.</p>
      </Section>
    </div>
  )
}
