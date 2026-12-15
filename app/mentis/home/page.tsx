import Link from "next/link";
import { Nav, StickyCta } from "@/components/mentis-home/Nav";
import Image from "next/image";
import { RoverSketch, JourneyPath, StepGlyph, PetFlipbook } from "@/components/mentis-home/art";
import { Situations } from "@/components/mentis-home/Situations";
import { Adventures, ModularKit, Services, TimePicker, WordCycle } from "@/components/mentis-home/Interactive";
import { EnquireLink } from "@/components/mentis-home/EnquireLink";
import { getWhatsappNumber } from "@/lib/mentis-home/config";
import {
  ANNOTATIONS,
  CAREER_NOTE,
  CAREER_PATH,
  FAQS,
  FUTURE_CATEGORIES,
  HOW_STEPS,
  KIT_STATES,
  SITE,
  SKILLS_LINE,
  TRUST_MEASURES,
  WHY_THEMES,
} from "@/lib/mentis-home/content";

// FAQPage markup mirrors the visible FAQ exactly (same strings), including
// the "still being confirmed" answers. No Offer, price, rating, review,
// LocalBusiness or service-area markup: none of that is real yet.
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: SITE.title,
    description: SITE.description,
    inLanguage: "en-IN",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

function Swap({ q, a }: { q: string; a: string }) {
  return (
    <p className="mh-swap" data-reveal>
      <span className="mh-swap-q">{q}</span>
      <span className="mh-swap-a">{a}</span>
    </p>
  );
}

export default function MentisHomePage() {
  const hasWhatsapp = getWhatsappNumber() !== null;
  return (
    <>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <a href="#main" className="mh-skip">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        {/* 1 ─ HERO */}
        <section id="top" className="mh-hero" aria-labelledby="h1">
          <div className="mh-wrap mh-hero-grid">
            <div className="mh-hero-copy">
              <p className="mh-status" role="note">
                <span className="mh-dot" aria-hidden="true" /> Early access. Sessions aren&apos;t open for booking yet.
              </p>
              <h1 id="h1" className="mh-h1">
                <span>Your time back.</span>
                <span className="mh-h1-b">Their time well spent.</span>
              </h1>
              <p className="mh-lede">
                From unexpected meetings to everyday commitments, Mentis is planning to bring meaningful, hands-on
                experiences to your child, right at home. Choose an activity, book a guide and let your child explore,
                build and discover while you attend to what matters.
              </p>
              <p className="mh-avail">
                On-demand and scheduled experiences. Target arrival in 10–30 minutes in supported locations, subject to
                availability. <span className="mh-tag mh-tag-planned">Planned</span>
              </p>
              <div className="mh-ctas">
                <a href="#experiences" className="mh-btn">
                  Explore Experiences
                </a>
                <a href="#how" className="mh-btn mh-btn-ghost">
                  See How It Works
                </a>
              </div>
              <p className="mh-wc-line">
                Time to <WordCycle words={["focus", "work", "breathe", "recharge"]} />.
              </p>
            </div>
            <div className="mh-hero-visual">
              <div className="mh-photo">
                <Image
                  src="/mentis/home/A-01-hero-v2.webp"
                  alt="A child in a mustard T-shirt builds a small purple robot rover with a Mentis guide in a peach polo, while a parent works on a laptop in the background."
                  width={1586}
                  height={992}
                  priority
                  sizes="(max-width: 860px) 100vw, 640px"
                />
              </div>
              <div className="mh-sticker" aria-hidden="false">
                <RoverSketch />
                <p className="mh-hand">first, the sketch</p>
              </div>
              <p className="mh-caption">Illustrative image, not a real family or guide.</p>
            </div>
          </div>
        </section>

        {/* quick recognition swaps */}
        <section className="mh-swaps" aria-label="Three quick swaps">
          <div className="mh-wrap">
            <Swap q="Need to focus?" a="Get a guide at home." />
            <Swap q="Another afternoon of scrolling?" a="Give them something to build." />
            <Swap q="An expensive kit?" a="Try it before you buy it." />
          </div>
        </section>

        {/* 2 ─ EVERYDAY SITUATIONS */}
        <Situations />

        {/* 3/5 ─ SOLUTION + HOW IT WORKS */}
        <section id="solution" className="mh-sec">
          <div className="mh-wrap mh-sol">
            <div className="mh-sol-text">
              <p className="mh-eyebrow">What if help came to you, instead?</p>
              <h2 className="mh-h2">A guide. An adventure. A little time back.</h2>
            </div>
            <figure className="mh-sol-photo" data-reveal>
              <Image
                src="/mentis/home/A-05-arrival-v3.webp"
                alt="A Mentis guide in a peach polo arrives at a family's front door carrying a purple activity kit, greeted by a parent while their child looks on."
                width={1500}
                height={1000}
                sizes="(max-width: 900px) 92vw, 560px"
              />
            </figure>
            <div className="mh-sol-body">
              <p className="mh-body-l">
                Mentis is being built to bring hands-on activities and suitable guides to your doorstep. You choose what
                your child explores and pick the time. We bring the materials, guide the activity and take the reusable
                equipment back. No organising, no travelling, no expensive equipment to buy.
              </p>
              <p className="mh-sol-note">no travelling · no screen sessions · no kit to buy</p>
            </div>
          </div>
        </section>

        <section id="how" className="mh-sec mh-how" aria-labelledby="how-h">
          <div className="mh-wrap">
            <h2 id="how-h" className="mh-h2">
              A little planning. A lot of possibility.
            </h2>
            <div className="mh-journey" data-loop>
              <JourneyPath />
              <ol className="mh-steps">
                {HOW_STEPS.map((s, i) => (
                  <li key={s.id} data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
                    <StepGlyph id={s.id} />
                    <h3 className="mh-h3">
                      <span className="mh-step-no">{i + 1}</span> {s.title}
                    </h3>
                    <p className="mh-step-line">{s.line}</p>
                    <ul className="mh-step-d">
                      {s.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 4 ─ CHOOSE WHAT YOU NEED */}
        <section id="services" className="mh-sec" aria-labelledby="svc-h">
          <div className="mh-wrap">
            <h2 id="svc-h" className="mh-h2">
              Not every day needs the same kind of help.
            </h2>
            <Services />
          </div>
        </section>

        {/* 6 ─ WHAT CAN THEY CREATE */}
        <section id="experiences" className="mh-sec mh-sec-warm" aria-labelledby="exp-h">
          <div className="mh-wrap">
            <p className="mh-eyebrow">
              Example adventures <span className="mh-tag mh-tag-prov">Illustrative</span>
            </p>
            <h2 id="exp-h" className="mh-h2">
              Today, a robot. Tomorrow, who knows?
            </h2>
            <p className="mh-body-l">
              These five are the first ideas we&apos;re shaping. There&apos;s no live catalogue yet, and nothing here is
              bookable today. Tap any card to see how the finished build behaves.
            </p>
            <Adventures />
            <p className="mh-future">
              Room to grow: {FUTURE_CATEGORIES.join(" · ")}.
            </p>
            <EnquireLink topic="guided" className="mh-btn">
              Find Their Next Adventure
            </EnquireLink>
          </div>
        </section>

        {/* 7 ─ MATCH TO YOUR TIME */}
        <section id="time" className="mh-sec" aria-labelledby="time-h">
          <div className="mh-wrap">
            <h2 id="time-h" className="mh-h2">
              How much time do you need?
            </h2>
            <TimePicker />
          </div>
        </section>

        {/* 8/9 ─ REUSABLE KIT + TRY BEFORE YOU BUY */}
        <section id="kit" className="mh-sec mh-sec-warm" aria-labelledby="kit-h">
          <div className="mh-wrap">
            <p className="mh-eyebrow">Why buy everything just to try something?</p>
            <h2 id="kit-h" className="mh-h2">
              One kit. Endless <WordCycle words={["ideas", "adventures", "discoveries", "possibilities"]} />
            </h2>
            <p className="mh-body-l">
              Curiosity shouldn&apos;t depend on the equipment you own. Mentis brings the tools, components and
              materials. Your child uses them, they go back, and next time they can choose something completely
              different.
            </p>
            <p className="mh-statement" data-reveal>
              Pay for the experience. Not the entire equipment collection.
            </p>
            <p className="mh-note">
              Pricing isn&apos;t set. When it is, it&apos;s expected to cover things like the guide&apos;s time,
              access to equipment, logistics and consumables. We won&apos;t claim it is always cheaper than buying.
            </p>
            <ol className="mh-kitstates">
              {KIT_STATES.map((k, i) => (
                <li key={k.id} data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
                  <Image src={k.file} alt={k.alt} width={640} height={640} sizes="(max-width: 860px) 46vw, 260px" />
                  <p className="mh-kitstate-cap">
                    <span className="mh-step-no">{i + 1}</span> {k.caption}
                  </p>
                </li>
              ))}
            </ol>
            <ModularKit />
            <div className="mh-buy" data-reveal>
              <div className="mh-buy-open">
                <p className="mh-eyebrow">Try before you buy</p>
                <h3 className="mh-h3">Loved making it? Make it yours.</h3>
                <p>
                  After an experience your child loves, a fresh take-home kit could be ordered separately. The
                  equipment from the session goes back, unless a specific purchase arrangement applies.
                </p>
              </div>
              <div className="mh-buy-new">
                <Image
                  src="/mentis/home/A-16-takehome-box.webp"
                  alt="Illustration of a possible take-home kit box: a cream box with a violet band, a Mentis seal and a star tag, its lid lifted a little to show a wheel, a sensor and an LED peeking out."
                  width={640}
                  height={640}
                  sizes="(max-width: 900px) 60vw, 240px"
                />
              </div>
              <div className="mh-buy-cta">
                <EnquireLink topic="kit" className="mh-btn mh-btn-ghost">
                  Ask about Take-Home Kits
                </EnquireLink>
                <p className="mh-note">
                  <span className="mh-tag mh-tag-planned">Planned</span> There is no kit shop yet, so this is an
                  enquiry, not a purchase.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 10 ─ LEARNING WITHOUT SCHOOL FEEL */}
        <section id="learning" className="mh-sec" aria-labelledby="learn-h">
          <div className="mh-wrap">
            <h2 id="learn-h" className="mh-h2">
              They think they&apos;re playing. Look what they&apos;re discovering.
            </h2>
            <div className="mh-learn">
              <figure className="mh-learn-fig">
                <Image
                  src="/mentis/home/A-17-desk.webp"
                  alt="A child's hands plug a wire into a small circuit board beside a finished pencil sketch of a rover, with the built purple rover lit up nearby, while a guide listens, hands resting on the table."
                  width={1500}
                  height={1000}
                  sizes="(max-width: 860px) 92vw, 560px"
                />
                <figcaption className="mh-caption">Illustrative image, not a real family or guide.</figcaption>
              </figure>
              <ul className="mh-notes">
                {ANNOTATIONS.map((a, i) => (
                  <li key={a.from} data-reveal style={{ ["--d" as string]: `${i * 140}ms` }}>
                    <span className="mh-note-from">{a.from}</span>
                    <svg viewBox="0 0 60 20" aria-hidden="true" className="mh-arrow">
                      <path d="M2 12 C 18 2, 34 18, 54 8 M46 3 L55 8 L47 15" fill="none" stroke="var(--violet)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="mh-note-to">{a.to}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mh-skills">
              Over time, children may also build {SKILLS_LINE.slice(0, 9).join(", ").toLowerCase()} and{" "}
              {SKILLS_LINE[9].toLowerCase()}. Mentis does not promise measurable outcomes or grades.
            </p>
            <p className="mh-statement mh-statement-sm" data-reveal>
              Play first. Curiosity next. Creation follows. Learning happens throughout.
            </p>
          </div>
        </section>

        {/* 11 ─ AI */}
        <section id="ai" className="mh-sec mh-sec-dark" aria-labelledby="ai-h">
          <div className="mh-wrap">
            <p className="mh-eyebrow mh-on-dark">AI that helps children create</p>
            <h2 id="ai-h" className="mh-h2 mh-on-dark">
              What if their imagination could tell a machine what to do?
            </h2>
            <div className="mh-ai" data-loop>
              <div className="mh-ai-col">
                <p className="mh-ai-label">1 · The idea</p>
                <p className="mh-bubble">&ldquo;When someone comes near my robot, I want it to blink twice and wave.&rdquo;</p>
                <p className="mh-bubble mh-bubble-2">&ldquo;Can it wave faster?&rdquo;</p>
              </div>
              <div className="mh-ai-col">
                <p className="mh-ai-label">2 · Simple instructions, with a guide</p>
                <pre className="mh-code" aria-label="Simplified illustrative instructions">{`when something comes near:
  blink 2 times
  wave arm
    speed: normal  →  faster`}</pre>
                <p className="mh-note mh-on-dark">Simplified and illustrative.</p>
                <figure className="mh-ai-photo">
                  <Image
                    src="/mentis/home/A-19-child-points.webp"
                    alt="A child's hand points at a small cardboard robot with big round eyes and a distance sensor on its belly, while an adult's hand rests beside a laptop in the background."
                    width={480}
                    height={600}
                    sizes="240px"
                  />
                  <figcaption className="mh-note mh-on-dark">Illustrative image, not a real family or guide.</figcaption>
                </figure>
              </div>
              <div className="mh-ai-col mh-ai-bots">
                <p className="mh-ai-label">3 · The real robot moves</p>
                <div className="mh-ai-bot"><PetFlipbook /></div>
              </div>
            </div>
            <p className="mh-ai-flow">Imagine it. Make it. Teach it. Improve it.</p>
            <p className="mh-body-l mh-on-dark">
              AI here is a creative tool, not entertainment. Use is age-appropriate, supervised by the guide, and
              limited to approved tools and hardware. The physical build is always the point.
            </p>
          </div>
        </section>

        {/* 12 ─ WHY PARENTS CHOOSE */}
        <section id="why" className="mh-sec" aria-labelledby="why-h">
          <div className="mh-wrap">
            <div className="mh-why-head">
              <h2 id="why-h" className="mh-h2">
                Good for their curiosity. Good for your everyday life.
              </h2>
              <figure className="mh-why-photo" data-reveal>
                <Image
                  src="/mentis/home/A-04-moment.webp"
                  alt="A parent working on a laptop at the family table while their child, building a small vehicle, holds up a part to show them."
                  width={1122}
                  height={1402}
                  sizes="(max-width: 900px) 80vw, 300px"
                />
              </figure>
            </div>
            <div className="mh-why">
              {WHY_THEMES.map((t) => (
                <article key={t.id} className={`mh-why-col mh-why-${t.id}`} data-reveal>
                  <h3 className="mh-why-h">{t.title}</h3>
                  <p className="mh-why-lead">{t.lead}</p>
                  {t.items.map((it) => (
                    <details key={it.head}>
                      <summary>{it.head}</summary>
                      <p>{it.body}</p>
                    </details>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 13 ─ PEOPLE BEHIND IT */}
        <section id="guides" className="mh-sec mh-sec-warm" aria-labelledby="people-h">
          <div className="mh-wrap">
            <h2 id="people-h" className="mh-h2">
              A real person. A meaningful connection.
            </h2>
            <p className="mh-body-l">
              A guide will be the person at your table, so trust has to come first. This is where we are today,
              honestly: none of the checks below are complete, and no guide has been onboarded yet.
            </p>
            <div id="safety" className="mh-trust">
              <ul className="mh-trust-list">
                {TRUST_MEASURES.map((m) => (
                  <li key={m.label}>
                    <span className="mh-tag mh-tag-dev">Being developed</span>
                    <strong>{m.label}</strong>
                    <span>{m.note}</span>
                  </li>
                ))}
              </ul>
              <div className="mh-guide-ph" role="note">
                <Image
                  src="/mentis/home/A-20-profile-slot.webp"
                  alt=""
                  width={242}
                  height={300}
                  className="mh-guide-ph-img"
                />
                <p className="mh-hand-big">Guide profiles</p>
                <p>
                  Profiles will appear here only when real, verified guides exist. We won&apos;t show illustrative
                  people as if they were employees.
                </p>
              </div>
            </div>
            <p className="mh-note">
              Safety boundary: for activity sessions a parent or responsible adult stays at home. Supervised care
              without a parent present is a separate planned service, not part of activity guiding.
            </p>
          </div>
        </section>

        {/* 14 ─ OPPORTUNITIES */}
        <section id="careers" className="mh-sec" aria-labelledby="car-h">
          <div className="mh-wrap">
            <h2 id="car-h" className="mh-h2">
              Helping young minds grow. Creating opportunities for others to grow too.
            </h2>
            <ol className="mh-stairs" aria-label="Illustrative guide pathway">
              {CAREER_PATH.map((c, i) => (
                <li key={c.title} style={{ ["--lvl" as string]: i }} data-reveal>
                  <Image src={c.icon} alt="" width={56} height={56} className="mh-stair-icon" />
                  <strong>{c.title}</strong>
                  <span>{c.line}</span>
                </li>
              ))}
            </ol>
            <p className="mh-statement mh-statement-sm">
              Every experience can create two opportunities: one for a child to discover something new, and another
              for a person to build a meaningful career.
            </p>
            <p className="mh-note">{CAREER_NOTE}</p>
            <EnquireLink topic="guide-job" className="mh-btn">
              Become a Mentis Guide
            </EnquireLink>
          </div>
        </section>

        {/* 15 ─ FAQ */}
        <section id="faq" className="mh-sec mh-sec-warm" aria-labelledby="faq-h">
          <div className="mh-wrap mh-faq-wrap">
            <h2 id="faq-h" className="mh-h2">
              Questions parents ask
            </h2>
            <p className="mh-body-l">
              Where something isn&apos;t decided, we say so instead of guessing.
            </p>
            <div className="mh-faq">
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                  {f.status === "pending" && <span className="mh-tag mh-tag-prov">Still being confirmed</span>}
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 16 ─ FINAL */}
        <section id="enquire" className="mh-final" aria-labelledby="final-h">
          <div className="mh-wrap mh-final-grid">
            <div>
              <h2 id="final-h" className="mh-h2 mh-on-dark">
                Whatever your day brings, give their curiosity somewhere to go.
              </h2>
              <p className="mh-final-b">Your time back. Their time well spent.</p>
              <p className="mh-body-l mh-on-dark">
                An adventure, a little help or a meaningful way to spend an afternoon. Discover what Mentis can bring to
                your home.
              </p>
              <div className="mh-ctas">
                <a href="#experiences" className="mh-btn mh-btn-light">
                  Explore Experiences
                </a>
                <Link href="/mentis/home-trial#feedback" className="mh-btn mh-btn-ghost-light">
                  Share your area and what would help
                </Link>
              </div>
              <p className="mh-note mh-on-dark">
                Booking isn&apos;t open yet.{" "}
                {hasWhatsapp ? (
                  <>
                    You can also{" "}
                    <EnquireLink topic="area" className="mh-inline-link">
                      message us your area
                    </EnquireLink>
                    .
                  </>
                ) : (
                  "Our direct enquiry channel isn't open yet, so the anonymous feedback form is the way to reach us."
                )}
              </p>
            </div>
            <figure className="mh-final-photo" data-reveal>
              <Image
                src="/mentis/home/A-22-moment.webp"
                alt="A child proudly holds up a finished purple robot rover to their smiling parent, who has just closed their laptop."
                width={1200}
                height={1200}
                sizes="(max-width: 860px) 80vw, 460px"
              />
              <figcaption className="mh-caption">Illustrative image, not a real family.</figcaption>
            </figure>
          </div>
        </section>
      </main>
      <footer className="mh-foot">
        <div className="mh-wrap">
          <p>
            Mentis at home is an early-access idea, not yet an operating service. This page is a concept preview:
            illustrations are stand-ins, and nothing here is a booking, a price or a promise of availability.
          </p>
          <p>
            <Link href="/mentis/home-trial">Trial feedback page</Link> · <Link href="/mentis/fashion">Mentis for fashion retailers</Link>
          </p>
        </div>
      </footer>
      <StickyCta />
    </>
  );
}
