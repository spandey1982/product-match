import { FeedbackForm } from "@/components/home-trial/FeedbackForm";
import Image from "next/image";
import { SessionPhoto } from "@/components/home-trial/SessionPhoto";
import { parseFeedbackSource } from "@/lib/home-trial/feedback";

const FAQS: { q: string; a: string }[] = [
  {
    q: "Is Mentis available now?",
    a: "We’re gathering feedback for a first local trial. Bookings aren’t open yet.",
  },
  {
    q: "What does “on demand” mean?",
    a: "The idea is to request a guide when it would help. We’re learning what notice periods families need before confirming how scheduling will work.",
  },
  {
    q: "Will I need to be at home?",
    a: "Yes. The first trial is designed for a parent or responsible adult to remain at home while the guide leads the activity.",
  },
  {
    q: "Who comes to our home?",
    a: "A creative guide facilitates the activity in person. We’ll share details about guides once they’re confirmed.",
  },
  {
    q: "What ages and activities are you exploring?",
    a: "Ages 6–14. Activities will be matched to age and interest. A simple robotics build is one example.",
  },
  {
    q: "Do I need to buy a kit?",
    a: "The proposed session includes the activity materials. You don’t need to buy a kit to give feedback.",
  },
  {
    q: "Where, when, and how much?",
    a: "Localities, timing, and pricing are still being worked out, so none of them are confirmed.",
  },
];

const SITUATIONS = [
  "A call comes up, and your child is looking for something to do.",
  "It’s been a long day. You’d love for them to make something, but you don’t have the energy to plan it or gather the materials.",
  "It’s your day off. They want to do something fun, and you’d like time to cook, read, or just take a breather.",
];

export default async function HomeTrialPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { src } = await searchParams;
  const source = parseFeedbackSource(src);

  return (
    <div id="top">
      <header className="ht-nav">
        <div className="ht-nav-in">
          <a href="#top" className="ht-brand" aria-label="Mentis, back to the top">
            <Image src="/mentis/logo.svg" width={112} height={40} alt="Mentis" unoptimized priority />
          </a>
          <p className="ht-descriptor">On-Demand Creative Sessions At-Home</p>
          <a href="#feedback" className="ht-btn ht-btn-sm">
            Share feedback
          </a>
        </div>
      </header>

      <main className="ht-page">
        <section className="ht-hero" aria-labelledby="h1">
          <p className="ht-eyebrow">Early feedback, first local trial</p>
          <h1 id="h1">
            Need an hour <span>to focus?</span>
          </h1>
          <p className="ht-lede">
            Mentis is exploring guided creative sessions at home for ages 6–14. A creative guide comes with an
            activity and works alongside your child while you’re home. Your child gets something hands-on to
            explore, and you get time for what you need to do.
          </p>
          <p className="ht-status" role="note">
            We’re gathering feedback to shape our first local trial. Sessions aren’t open for booking yet.
          </p>
          <a href="#feedback" className="ht-btn">
            Share anonymous feedback
          </a>
        </section>

        <section className="ht-section" aria-labelledby="sit-h">
          <h2 id="sit-h">When would an extra pair of hands help?</h2>
          <ul className="ht-situations">
            {SITUATIONS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section className="ht-section" aria-labelledby="ex-h">
          <h2 id="ex-h">What a session could look like</h2>
          <SessionPhoto />
          <p>
            <strong>In person, in your home.</strong> A guide brings the parts for a simple rover and asks
            your child how it could spot an obstacle. Your child fits a part, tries it, and decides what to
            change, with the guide beside them.
          </p>
          <p>
            Mentis plans the activity and brings the materials. The guide helps your child get started, test
            their ideas, and keep going when they get stuck. Your child does the making.
          </p>
          <p className="ht-note">
            The rover is one example. Projects are meant to suit your child’s age and interests, and you’d
            stay at home throughout.
          </p>
        </section>

        <section className="ht-section" aria-labelledby="faq-h">
          <h2 id="faq-h">Questions</h2>
          <div className="ht-faq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="ht-section ht-feedback" id="feedback" aria-labelledby="fb-h">
          <h2 id="fb-h">When would this have helped you?</h2>
          <p>
            Tell us about a real moment when an at-home creative session would have helped. Every question is
            optional.
          </p>
          <FeedbackForm source={source} />
        </section>
      </main>

      <footer className="ht-footer ht-page">
        <Image src="/mentis/logo.svg" width={112} height={40} alt="Mentis" unoptimized />
        <p>On-Demand Creative Sessions At-Home</p>
      </footer>
    </div>
  );
}
