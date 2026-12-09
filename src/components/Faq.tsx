import React from 'react';
import { Plus } from 'lucide-react';
import { Reveal } from './ui';

// One source for the visible answers and the FAQPage JSON-LD, so they can never drift apart.
// Prices mirror Pricing.tsx; keep them in step.
const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is Calypso?',
    a: 'Calypso is a phone app that turns one phone into a sports broadcast: camera, live scoreboard, replays, match graphics and the stream itself to YouTube, Facebook, Twitch or any RTMP server. It is on Google Play, and on the App Store too.',
  },
  {
    q: 'Can I live stream a match from my phone with a scoreboard?',
    a: 'Yes. Put the phone on the touchline, open the camera screen and run the score and the clock from the same screen; they are drawn over the video as it goes out. You do not need a laptop, a capture card or a second person to run the graphics.',
  },
  {
    q: 'Is Calypso free?',
    a: 'Yes. The Free plan streams over RTMP/RTMPS with a live scoreboard, built-in overlays, local recording, 2 teams and 1 stream profile, with no ads and no card. It adds a small Calypso watermark. Pro (5,99 € a month or 49,99 € a year) removes the watermark and adds replays, YouTube Live from the app, 1440p and sponsor logos. Max (12,99 € a month or 109,99 € a year) adds a second phone as another camera angle and unlimited teams.',
  },
  {
    q: 'Which platforms can I stream to?',
    a: 'YouTube, Facebook Live and Twitch, plus any server that accepts RTMP or RTMPS. With Pro, YouTube Live can be created and started from the app without copying stream keys.',
  },
  {
    q: 'Which sports does the scoreboard support?',
    a: 'Football, futsal, basketball, handball, volleyball, tennis, padel and roller hockey, each with its own rules: periods, fouls, sets and games are counted for you.',
  },
  {
    q: 'How does Calypso compare with PRISM Live Studio and CameraFi?',
    a: 'Both are general mobile streaming apps. Calypso is built for matches: a scoreboard per sport, teams with badges and lineups, and replays are in the app, with no ads. The detail is on the Calypso vs PRISM and Calypso vs CameraFi pages.',
  },
];

const Faq = () => (
  <section id="faq" className="py-20 lg:py-28" aria-labelledby="faq-heading">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map(({ q, a }) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        }),
      }}
    />
    <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
      <Reveal>
        <h2
          id="faq-heading"
          className="max-w-[18ch] font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
        >
          Questions, answered.
        </h2>
      </Reveal>
      <div className="mt-10 max-w-3xl divide-y divide-white/[0.07] border-y border-white/[0.07]">
        {FAQS.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading text-lg font-bold tracking-tight [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus size={20} className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-fg-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
