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

// ── 2027 Strategic Evolution ────────────────────────────────────────────────
// This homepage evolves Believe Studio from creative-strategy consulting toward
// a creative growth and collaboration studio: the signature positioning (Where
// your brand belongs · Who your brand belongs beside · What's possible together)
// now shapes the journey, built entirely in the established House grammar.
//
// The four potential signature experiences are saved as unpublished working
// concepts (src/components/DraftOfferings.tsx) and are intentionally NOT
// rendered on the public site until their structure and demand are validated.
// A subtle One Leaf at a Time reference stays on the homepage below.

const eyebrow: CSSProperties = {
  fontFamily: sans, fontWeight: 400, fontSize: 11, letterSpacing: '0.36em',
  textTransform: 'uppercase', color: 'rgba(122,94,52,0.74)',
}
const body: CSSProperties = {
  fontFamily: serif, fontWeight: 300, fontSize: 'clamp(18px,2.1vw,26px)', lineHeight: 1.5, color: 'rgba(43,39,35,0.78)', ...balance,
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
    <section className={className} style={{ position: 'relative', padding: 'clamp(70px,12vh,150px) 8vw', maxWidth: 1040, margin: '0 auto', textAlign: 'center', ...style }}>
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

// The three strategic pillars, each headed by one of the signature statements.
const PILLARS = [
  {
    statement: 'Where your brand belongs.',
    label: 'Unexpected Channels & Brand Discovery',
    body: 'The most interesting opportunities for your brand may exist outside the places you\u2019re already looking. We explore where your products, stories and differences can create the greatest impact \u2014 from specialty retail and hospitality to cultural experiences, workplace environments, travel and unexpected moments of discovery.',
  },
  {
    statement: 'Who your brand belongs beside.',
    label: 'Brand Collaborations & Strategic Partnerships',
    body: 'Extraordinary opportunities can emerge when complementary brands come together. We identify possibilities between founders, brands, communities and experiences that share an audience, a philosophy or a sense of purpose. Together, we explore what could be created that neither brand could achieve alone.',
  },
  {
    statement: 'What\u2019s possible together.',
    label: 'Creative Growth & Innovation',
    body: 'Sometimes what a founder needs most is a fresh perspective. We help founders explore unconventional ideas, develop meaningful experiences, imagine new products and uncover growth opportunities that traditional approaches might overlook. Our work begins with curiosity and moves forward with strategy, creativity and commercial intelligence.',
  },
]

const COLLAB_AREAS = [
  'Co-created products', 'Limited-edition collections', 'Curated gifting experiences',
  'Hospitality partnerships', 'Travel experiences', 'Beauty and wellness collaborations',
  'Food, beverage and lifestyle partnerships', 'Creative and cultural events',
  'Founder-led experiences', 'Cross-category marketing campaigns',
]

const CHANNELS = [
  'Boutique hotels', 'Restaurants and caf\u00e9s', 'Corporate environments', 'Wellness studios',
  'Private members\u2019 clubs', 'Fashion and lifestyle boutiques', 'Curated events',
  'Travel and hospitality', 'Cultural institutions', 'Premium gifting', 'Founder communities',
  'Unexpected retail environments',
]

/**
 * The Believe Studio homepage — a clear, scrollable introduction experienced
 * inside the house. After the welcome, the visitor meets the evolving
 * positioning, the methodology, our approach to collaborations and
 * unconventional growth, Beth's founder story, and an invitation to a
 * founder-to-founder conversation.
 */
export function Home({ ctx }: { ctx: Ctx }) {
  return (
    <div className="home" style={{ position: 'relative', background: 'linear-gradient(176deg,#f1e9d8 0%,#efe6d3 50%,#e9dfc9 100%)', color: palette.ink }}>

      {/* ── The welcome — the first words a visitor meets as the house opens. ── */}
      <div className="home-welcome">
        <p className="home-welcome__hello">Welcome.</p>
        <p className="home-welcome__sub">We&rsquo;ve been waiting for you.</p>
      </div>

      {/* ── Hero · the signature positioning ── */}
      <Section className="home-hero" style={{ paddingTop: 'clamp(18px,3vh,34px)' }}>
        <div style={eyebrow}>Believe Studio &middot; A House for Founders</div>
        <p style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(16px,2.1vw,22px)', color: palette.gold, margin: 'clamp(14px,2.2vh,22px) 0 0' }}>For those who see what could be.</p>
        <h1 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(34px,6vw,72px)', lineHeight: 1.04, color: palette.ink, margin: '0.3em auto 0', maxWidth: '16ch', ...balance }}>Your brand doesn&rsquo;t belong everywhere.</h1>
        <p style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(20px,2.8vw,30px)', color: palette.gold, margin: '0.5em auto 0', ...balance }}>And that&rsquo;s a beautiful thing.</p>
        <p style={{ fontFamily: serif, fontWeight: 400, fontSize: 'clamp(18px,2.3vw,26px)', lineHeight: 1.45, color: 'rgba(43,39,35,0.76)', margin: '1em auto 0', maxWidth: '36ch', ...balance }}>It belongs in the places &mdash; and alongside the brands &mdash; where its differences will really matter.</p>
        <p style={{ ...body, fontWeight: 300, fontSize: 'clamp(17px,1.9vw,22px)', maxWidth: '44ch', margin: 'clamp(18px,2.6vh,28px) auto 0', ...pretty }}>At Believe Studio, we help founders discover unexpected opportunities for growth through creative strategy, meaningful collaborations and unconventional channels.</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '18px 26px', margin: 'clamp(28px,4.2vh,46px) auto 0' }}>
          <El as="button" onClick={ctx.openConversation} style={navyCta} hover={{ background: palette.navyDeep }}>Let&rsquo;s explore what&rsquo;s possible</El>
          <El as="button" className="home-cta-teal" onClick={ctx.openDirectory} style={ghostTeal} hover={{ color: palette.tealDeep, borderColor: 'rgba(16,79,75,0.95)' }}>Explore the House &rarr;</El>
        </div>
      </Section>

      {/* ── The philosophy · demand before distribution (foundational) ── */}
      <Section className="home-perspective" style={{ paddingTop: 'clamp(40px,7vh,96px)', paddingBottom: 'clamp(44px,8vh,104px)' }}>
        <div style={{ ...eyebrow, color: palette.teal }}>Our point of view</div>
        <p style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(17px,1.9vw,22px)', lineHeight: 1.5, color: 'rgba(43,39,35,0.74)', margin: 'clamp(22px,3.2vh,34px) auto 0', maxWidth: '34ch', ...balance }}>Every remarkable brand begins as something only its founder can imagine.</p>
        <p style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(40px,6.6vw,78px)', lineHeight: 1.04, letterSpacing: '-0.01em', color: palette.navy, margin: 'clamp(28px,4.4vh,50px) auto 0', maxWidth: '14ch', ...balance }}>Demand before distribution.</p>
        <p style={{ ...body, maxWidth: '40ch', margin: 'clamp(26px,4vh,44px) auto 0' }}>Find the places where your brand&rsquo;s differences will really matter.</p>
        <El as="button" className="home-cta-teal" onClick={ctx.openStudioPageAt('demand-before-distribution')} style={{ ...ghostTeal, marginTop: 'clamp(30px,5vh,48px)' }} hover={{ color: palette.tealDeep, borderColor: 'rgba(16,79,75,0.95)' }}>Explore our approach &rarr;</El>
      </Section>

      {/* ── The methodology · three pillars, each headed by a signature statement ── */}
      <Section style={{ paddingTop: 'clamp(20px,4vh,56px)', paddingBottom: 'clamp(40px,7vh,96px)' }}>
        <div style={eyebrow}>How we think</div>
        <div className="home-pillars">
          {PILLARS.map((p, i) => (
            <div className="home-pillar" key={p.statement}>
              <div aria-hidden="true" className="home-pillar__no" style={{ fontFamily: sans, fontSize: 11, letterSpacing: '0.3em', color: 'rgba(122,94,52,0.6)' }}>{String(i + 1).padStart(2, '0')}</div>
              <h3 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(26px,2.9vw,38px)', lineHeight: 1.08, color: palette.navy, margin: 'clamp(12px,1.8vh,18px) 0 0', maxWidth: '14ch' }}>{p.statement}</h3>
              <div style={{ ...eyebrow, fontSize: 10, letterSpacing: '0.24em', color: 'rgba(122,94,52,0.82)', margin: 'clamp(14px,2vh,18px) 0 0' }}>{p.label}</div>
              <p style={{ fontFamily: serif, fontWeight: 400, fontSize: 'clamp(16px,1.65vw,19px)', lineHeight: 1.6, color: 'rgba(43,39,35,0.8)', margin: 'clamp(12px,1.6vh,16px) 0 0', ...pretty }}>{p.body}</p>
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

      {/* ── Brand collaborations ── */}
      <Section style={{ paddingTop: 'clamp(40px,7vh,96px)', paddingBottom: 'clamp(40px,7vh,96px)' }}>
        <div style={eyebrow}>Who your brand belongs beside</div>
        <h2 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(30px,4.8vw,60px)', lineHeight: 1.06, color: palette.navy, margin: 'clamp(18px,2.6vh,30px) auto 0', maxWidth: '18ch', ...balance }}>Beautiful things happen when the right brands come together.</h2>
        <p style={{ ...body, maxWidth: '44ch', margin: 'clamp(26px,4vh,42px) auto 0', ...pretty }}>The next chapter of your brand may begin with an unexpected introduction. We explore creative collaborations between complementary brands, founders, industries and experiences &mdash; bringing together shared audiences, different perspectives and new possibilities.</p>

        <div style={{ ...eyebrow, margin: 'clamp(40px,6vh,68px) auto clamp(4px,1vh,10px)' }}>Possible areas of collaboration</div>
        <ul className="home-list">
          {COLLAB_AREAS.map((t) => <li key={t}>{t}</li>)}
        </ul>

        {/* Illustrative possibilities — evocative, clearly hypothetical, never
            presented as existing Believe Studio partnerships. */}
        <div style={{ maxWidth: 760, margin: 'clamp(40px,6vh,68px) auto 0' }}>
          <div style={{ ...eyebrow, color: 'rgba(122,94,52,0.7)' }}>Illustrative possibilities</div>
          <div className="home-imagine">
            {[
              'A craft beverage served as the signature welcome drink at a boutique hotel.',
              'A skincare-inspired drink discovered through a beauty experience.',
              'An artisan food brand introduced at an intimate fashion evening.',
              'A meaningful product woven into a premium travel journey.',
            ].map((t) => (
              <p key={t} style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(17px,1.9vw,22px)', lineHeight: 1.5, color: 'rgba(43,39,35,0.72)', margin: 'clamp(10px,1.6vh,14px) auto 0', maxWidth: '40ch', ...balance }}>{t}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Beyond the shelf · unconventional channels ── */}
      <Section style={{ paddingTop: 'clamp(40px,7vh,96px)', paddingBottom: 'clamp(40px,7vh,96px)' }}>
        <div style={{ ...eyebrow, color: palette.teal }}>Where your brand belongs</div>
        <h2 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(40px,6.6vw,80px)', lineHeight: 1.03, letterSpacing: '-0.01em', color: palette.navy, margin: 'clamp(16px,2.4vh,28px) auto 0', maxWidth: '12ch', ...balance }}>Beyond the shelf.</h2>
        <p style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(19px,2.3vw,28px)', lineHeight: 1.4, color: palette.gold, margin: 'clamp(22px,3.4vh,36px) auto 0', maxWidth: '26ch', ...balance }}>Distribution begins with a place. Demand begins with a person.</p>
        <p style={{ ...body, maxWidth: '44ch', margin: 'clamp(24px,3.6vh,40px) auto 0', ...pretty }}>We look beyond conventional retail to discover the environments, experiences and moments where your brand can become genuinely relevant to the right people.</p>

        <ul className="home-list">
          {CHANNELS.map((t) => <li key={t}>{t}</li>)}
        </ul>

        <p style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(22px,3vw,34px)', lineHeight: 1.22, color: palette.navy, margin: 'clamp(40px,6vh,64px) auto 0', maxWidth: '22ch', ...balance }}>Our objective is not simply to put products in more places. It is to find the places where they belong.</p>
        <p style={{ fontFamily: sans, fontWeight: 400, fontSize: 12, letterSpacing: '0.04em', color: 'rgba(43,39,35,0.6)', margin: 'clamp(20px,3vh,30px) auto 0', maxWidth: '40ch', lineHeight: 1.7 }}>Our retail intelligence remains at the heart of this work &mdash; a valuable part of a broader methodology, not the whole of it.</p>
      </Section>

      {/* ── For women who see things differently ── */}
      <Section style={{ paddingTop: 'clamp(44px,8vh,112px)', paddingBottom: 'clamp(44px,8vh,112px)' }}>
        <div style={eyebrow}>Our evolving focus</div>
        <h2 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(32px,5.2vw,64px)', lineHeight: 1.05, color: palette.navy, margin: 'clamp(18px,2.6vh,30px) auto 0', maxWidth: '16ch', ...balance }}>For women who see things differently.</h2>
        <p style={{ ...body, maxWidth: '46ch', margin: 'clamp(28px,4.2vh,46px) auto 0', ...pretty }}>We have a particular passion for working with women who are creating brands, challenging conventions and imagining something that doesn&rsquo;t yet exist. We understand that building a business requires more than a great idea. It requires courage, clarity, meaningful relationships and the ability to see possibilities beyond the obvious.</p>
        <p style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(19px,2.3vw,27px)', lineHeight: 1.45, color: 'rgba(43,39,35,0.76)', margin: 'clamp(28px,4vh,44px) auto 0', maxWidth: '34ch', ...balance }}>Believe Studio is a house for founders who believe there is more to their brand&rsquo;s story.</p>
      </Section>

      {/* ── The founder · Beth's story, the team, the brands in our orbit ── */}
      <Section style={{ paddingBottom: 'clamp(56px,10vh,122px)' }}>
        <div style={{ textAlign: 'left', width: 'min(1120px, calc(100vw - clamp(32px,6vw,110px)))', marginLeft: '50%', transform: 'translateX(-50%)' }}>
          <div aria-hidden="true" style={{ width: 56, height: 1, background: 'rgba(122,94,52,0.55)', margin: '0 0 clamp(26px,4.4vh,46px)' }} />
          <div style={eyebrow}>A letter from our founder</div>
          <div className="home-letter" style={{ marginTop: 'clamp(22px,3.4vh,34px)' }}>
            <p style={{ fontFamily: serif, fontWeight: 500, fontSize: 'clamp(30px,5vw,58px)', lineHeight: 1.05, letterSpacing: '-0.01em', color: palette.navy, margin: 0, maxWidth: '16ch', ...balance }}>I&rsquo;ve been in your shoes.</p>
            <div className="home-letter__body" style={{ marginTop: 'clamp(26px,4vh,44px)' }}>
              {[
                'As the founder of Sipp, I understand what it means to create something from an idea, bring it into the world and navigate the extraordinary adventure of building a brand.',
                'Over the years, I\u2019ve discovered that some of the most meaningful opportunities emerge when we look beyond the obvious.',
                'Believe Studio was created to help founders discover those opportunities \u2014 the unexpected places, relationships and possibilities that can shape an entirely different chapter of their story.',
                'Because sometimes, all it takes is someone who sees what could be.',
              ].map((t, i) => (
                <p key={i} style={{ fontFamily: serif, fontWeight: 300, fontSize: 'clamp(18px,2.05vw,24px)', lineHeight: 1.56, color: 'rgba(43,39,35,0.8)', margin: i === 0 ? 0 : 'clamp(16px,2.4vh,22px) 0 0', maxWidth: '48ch', ...pretty }}>{t}</p>
              ))}
              <p style={{ fontFamily: sans, fontWeight: 400, fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(122,94,52,0.78)', margin: 'clamp(22px,3.4vh,30px) 0 0' }}>&mdash; Beth Wilson-Parentice, Founder</p>
            </div>
          </div>

          {/* the team as a restrained index of equally sized portraits */}
          <div aria-hidden="true" className="home-people__rule" />
          <div className="home-people__contrib">
            {CORE_TEAM.map((m, i) => (
              <TeamFace key={i} m={m} ctx={ctx} variant="index" />
            ))}
          </div>
          <El as="button" onClick={ctx.openPeople} style={{ ...ghost, marginTop: 'clamp(40px,6vh,64px)' }} hover={{ color: palette.ink, borderColor: 'rgba(43,39,35,0.8)' }}>Meet the people of Believe Studio &rarr;</El>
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
        <p style={{ fontFamily: serif, fontWeight: 300, fontSize: 'clamp(17px,1.9vw,22px)', lineHeight: 1.55, color: 'rgba(43,39,35,0.78)', margin: 'clamp(22px,3.4vh,36px) auto 0', maxWidth: '42ch', ...pretty }}>We help founders look past the next sale and the next shelf to the bigger vision behind it &mdash; a belief in possibility inspired by Beth&rsquo;s One Leaf at a Time practice.</p>
      </Section>
    </div>
  )
}
