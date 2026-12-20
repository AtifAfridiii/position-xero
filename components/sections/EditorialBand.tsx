import {
  BLOG_POSTS,
  FOUNDER_METRICS,
  INDUSTRIES,
  MARKET_CARDS,
  PROBLEMS,
  PROCESS_STEPS,
  WHATSAPP_URL,
  WHAT_WE_DO_ITEMS,
  WHY_PRINCIPLES,
} from '@/lib/constants';

export function EditorialBand() {
  return (
    <div
      id="main-content"
      className="relative z-[20] border-t border-[rgba(242,245,247,0.12)] bg-[#05070A]"
    >
      {/* ── FOUNDER SECTION ── */}
      <section
        id="about"
        aria-label="Who you are working with"
        className="mx-auto max-w-[1440px] px-6 py-24 md:px-14 md:py-32"
      >
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A3AEB8]">
          Who You’re Working With
        </p>
        <h2 className="font-display mt-3 max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#F2F5F7] sm:text-5xl text-balance">
          Founder-led, with open-book reporting
        </h2>

        <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-b border-[rgba(242,245,247,0.12)] py-8 lg:grid-cols-4">
          {FOUNDER_METRICS.map((m) => (
            <div key={m.value}>
              <dt className="font-display text-4xl font-bold tracking-tight tabular-nums text-[#F2F5F7] sm:text-5xl">
                {m.value}
              </dt>
              <dd className="mt-2 text-sm leading-snug text-[#A3AEB8]">{m.label}</dd>
            </div>
          ))}
        </dl>

        <ul className="font-mono-tech mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] tracking-[0.12em] text-[#2EE6FF]">
          <li>Month-to-month</li>
          <li aria-hidden="true" className="text-[#4E5A65]">
            ·
          </li>
          <li>No lock-in contracts</li>
          <li aria-hidden="true" className="text-[#4E5A65]">
            ·
          </li>
          <li>Founder-led</li>
        </ul>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <figure className="lg:col-span-5 flex flex-col">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-[rgba(242,245,247,0.12)] bg-[#0B0F14] lg:h-full">
              <img
                src="/images/founders-portrait.jpg"
                alt="Ronnie James Botes and Keegan Shane Haumann, co-founders of Position Xero"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="font-mono-tech mt-3 text-[11px] tracking-[0.06em] text-[#74818C]">
              Ronnie James Botes &amp; Keegan Shane Haumann, Co-Founders
            </figcaption>
          </figure>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-5 text-[15px] leading-[1.7] text-[#D6DDE3]">
              <p>
                Position Xero is founder-led: Ronnie James Botes and Keegan Shane
                Haumann started it and still run it. Before this, we worked inside an
                international company whose whole business was what we do now: lead
                generation, web development and SEO. Keegan came from full-stack
                development, Ronnie from web builds and SEO. We set this agency up so
                you see everything: every rand, every lead, every report. Day to day
                you work with the person who runs your service, and a founder stays
                close to the account.
              </p>
              <p>
                Our AI edge comes from our second company,{' '}
                <a
                  href="https://www.cognexa.co.za/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F2F5F7] underline decoration-[#2EE6FF]/60 underline-offset-4 hover:text-[#2EE6FF]"
                >
                  Cognexa
                </a>
                , where we build AI solutions for businesses. That’s why optimising for
                AI search (ChatGPT, Perplexity, Google AI Overviews) comes as standard
                here instead of as an add-on.
              </p>
            </div>

            <div className="border border-[rgba(255,106,31,0.28)] bg-[rgba(255,106,31,0.06)] p-6 text-[14px] leading-[1.65] text-[#D6DDE3]">
              <strong className="font-semibold text-[#F2F5F7]">
                Don’t take our word for it. Audit us.
              </strong>{' '}
              Run positionxero.com through any SEO auditor (try SEOptimer) right now.
              You’ll find the on-page work in top shape and a weak backlink grade. The
              domain is young, and link authority is the one thing in SEO you can’t buy
              or rush: it compounds with age, content and real citations. We publish
              that anyway, because an agency that hides its weak spots would be the
              real red flag. Watch it climb.
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
              <a
                href="#act-method"
                className="text-[#F2F5F7] underline decoration-[rgba(242,245,247,0.3)] underline-offset-4 hover:text-[#2EE6FF]"
              >
                Here’s your first 90 days →
              </a>
              <a
                href="#final-cta"
                className="text-[#2EE6FF] hover:underline underline-offset-4"
              >
                Work With Us →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ── */}
      <section className="border-t border-[rgba(242,245,247,0.1)] mx-auto max-w-[1440px] px-6 py-24 md:px-14">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#FF6A1F]">
          The Problem
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.02em] text-[#F2F5F7] sm:text-5xl">
          Where the leads go missing
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {PROBLEMS.map((item) => (
            <article
              key={item.num}
              className="border-t border-[rgba(242,245,247,0.16)] pt-6"
            >
              <span className="font-mono-tech text-xs tabular-nums text-[#74818C]">
                {item.num}
              </span>
              <h3 className="font-display mt-3 text-xl font-semibold leading-snug text-[#F2F5F7]">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#A3AEB8]">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section className="border-t border-[rgba(242,245,247,0.1)] mx-auto max-w-[1440px] px-6 py-24 md:px-14">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A3AEB8]">
          What We Do
        </p>
        <h2 className="font-display mt-3 max-w-2xl text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#F2F5F7] sm:text-5xl text-balance">
          The website and the search come first
        </h2>
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#A3AEB8]">
          Your leads land on your website and find it through search, so that’s where
          we start. Lead generation runs on both, and Google and Meta Ads add speed
          when you want leads sooner.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-px bg-[rgba(242,245,247,0.12)] sm:grid-cols-2 lg:grid-cols-3 border border-[rgba(242,245,247,0.12)]">
          {WHAT_WE_DO_ITEMS.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group flex flex-col justify-between bg-[#05070A] p-7 transition-colors hover:bg-[#0B0F14]"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F2F5F7] group-hover:text-[#2EE6FF] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#A3AEB8]">
                  {item.body}
                </p>
              </div>
              <span className="font-mono-tech mt-6 text-[11px] tracking-[0.06em] text-[#D6DDE3] group-hover:text-[#2EE6FF] transition-colors">
                {item.cta}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ── WHY POSITION XERO ── */}
      <section className="border-t border-[rgba(242,245,247,0.1)] mx-auto max-w-[1440px] px-6 py-24 md:px-14">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A3AEB8]">
          Why Position Xero
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.02em] text-[#F2F5F7] sm:text-5xl">
          Why businesses work with us
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {WHY_PRINCIPLES.map((item) => (
            <article
              key={item.title}
              className="border-t border-[rgba(242,245,247,0.18)] pt-6"
            >
              <p className="font-mono-tech text-[11px] tracking-[0.12em] text-[#2EE6FF]">
                {item.label}
              </p>
              <h3 className="font-display mt-3 text-2xl font-semibold text-[#F2F5F7]">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#A3AEB8]">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ── OUR PROCESS ── */}
      <section className="border-t border-[rgba(242,245,247,0.1)] mx-auto max-w-[1440px] px-6 py-24 md:px-14">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A3AEB8]">
          Our Process
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.02em] text-[#F2F5F7] sm:text-5xl">
          Up and running in 3 steps
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#A3AEB8]">
          There’s no long onboarding. This is what happens between your first message
          and your site going live.
        </p>

        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.num}
              className="border border-[rgba(242,245,247,0.12)] bg-[#080C11] p-7"
            >
              <span className="font-mono-tech text-xs tabular-nums text-[#FF6A1F]">
                {step.num}
              </span>
              <h3 className="font-display mt-3 text-xl font-semibold text-[#F2F5F7]">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#D6DDE3]">
                {step.body}
              </p>
              <p className="mt-5 border-t border-[rgba(242,245,247,0.08)] pt-4 text-[13px] text-[#74818C]">
                {step.note}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── INDUSTRIES ── */}
      <section className="border-t border-[rgba(242,245,247,0.1)] mx-auto max-w-[1440px] px-6 py-24 md:px-14">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A3AEB8]">
          Industries
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.02em] text-[#F2F5F7] sm:text-5xl">
          Industries we serve
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.title}
              className="border-t border-[rgba(242,245,247,0.18)] pt-5"
            >
              <h3 className="font-display text-lg font-semibold text-[#F2F5F7]">
                {ind.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A3AEB8]">
                {ind.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ── WHERE WE WORK ── */}
      <section className="border-t border-[rgba(242,245,247,0.1)] mx-auto max-w-[1440px] px-6 py-24 md:px-14">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A3AEB8]">
          Markets
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.02em] text-[#F2F5F7] sm:text-5xl">
          Where we work
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#A3AEB8]">
          We work with businesses across South Africa, and we’re based in Centurion.
          Everything happens online, over WhatsApp and video, so where you are in the
          country makes no difference.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-px bg-[rgba(242,245,247,0.12)] sm:grid-cols-2 lg:grid-cols-3 border border-[rgba(242,245,247,0.12)]">
          {MARKET_CARDS.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="group flex flex-col justify-between bg-[#05070A] p-7 transition-colors hover:bg-[#0B0F14]"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F2F5F7] group-hover:text-[#2EE6FF] transition-colors">
                  {card.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#A3AEB8]">
                  {card.body}
                </p>
              </div>
              <span className="font-mono-tech mt-6 text-[11px] text-[#D6DDE3] group-hover:text-[#2EE6FF] transition-colors">
                {card.cta}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ── BLOG SECTION ── */}
      <section
        id="blog"
        className="border-t border-[rgba(242,245,247,0.1)] mx-auto max-w-[1440px] px-6 py-24 md:px-14"
      >
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A3AEB8]">
          From the Blog
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.02em] text-[#F2F5F7] sm:text-5xl">
          Latest posts
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#A3AEB8]">
          Plain answers to the questions businesses ask before they spend on a website
          or SEO.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <a
              key={post.title}
              href={post.href}
              className="group flex flex-col justify-between border border-[rgba(242,245,247,0.12)] bg-[#080C11] transition-colors hover:border-[#2EE6FF]/60"
            >
              <div>
                {'image' in post && post.image ? (
                  <div className="aspect-video w-full overflow-hidden border-b border-[rgba(242,245,247,0.08)]">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-video w-full flex-col justify-between border-b border-[rgba(242,245,247,0.08)] bg-[#0B1118] p-6">
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#2EE6FF]">
                      {'metric' in post ? post.metric : ''}
                    </span>
                    <p className="font-display text-2xl font-bold tracking-tight text-[#F2F5F7]/90">
                      {post.category}
                    </p>
                  </div>
                )}

                <div className="p-6">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#74818C]">
                    {post.category}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold leading-snug text-[#F2F5F7] group-hover:text-[#2EE6FF] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#A3AEB8]">
                    {post.body}
                  </p>
                </div>
              </div>
              <span className="font-mono-tech px-6 pb-6 text-[11px] text-[#D6DDE3] group-hover:text-[#2EE6FF] transition-colors">
                {post.cta}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section
        id="final-cta"
        className="border-t border-[rgba(242,245,247,0.14)] px-6 py-28 text-center md:px-14 md:py-36"
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.025em] text-[#F2F5F7] sm:text-6xl text-balance">
            Your free website, built in code.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[16px] leading-relaxed text-[#A3AEB8]">
            We build it free, then from $49.90 a month to host it and look after it. No
            contract. Bigger projects are priced on your brief.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center bg-[#2EE6FF] px-7 text-sm font-semibold text-[#05070A] transition-colors hover:bg-[#F2F5F7]"
            >
              See the packages
            </a>
            <a
              href="tel:+27662412155"
              className="inline-flex min-h-[48px] items-center border border-[rgba(242,245,247,0.24)] px-7 text-sm font-medium text-[#F2F5F7] transition-colors hover:border-[#2EE6FF] hover:text-[#2EE6FF]"
            >
              Or call +27 66 241 2155
            </a>
          </div>
          <p className="font-mono-tech mt-10 text-[11px] tracking-[0.18em] text-[#74818C]">
            CENTURION, GAUTENG · WE REPLY WITHIN 24 HOURS
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        id="contact"
        className="border-t border-[rgba(242,245,247,0.12)] px-6 py-16 md:px-14"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            <div className="space-y-3 text-sm text-[#A3AEB8]">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#74818C]">
                Navigation
              </p>
              <ul className="space-y-2.5">
                <li>
                  <a href="#act-demand" className="hover:text-[#F2F5F7]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#final-cta" className="hover:text-[#F2F5F7]">
                    Packages
                  </a>
                </li>
                <li>
                  <a href="#blog" className="hover:text-[#F2F5F7]">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#act-proof" className="hover:text-[#F2F5F7]">
                    Work
                  </a>
                </li>
                <li>
                  <a href="#act-services" className="hover:text-[#F2F5F7]">
                    SEO Packages
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm text-[#A3AEB8]">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#74818C]">
                Company
              </p>
              <ul className="space-y-2.5">
                <li>
                  <a href="#about" className="hover:text-[#F2F5F7]">
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.cognexa.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F2F5F7]"
                  >
                    Cognexa
                  </a>
                </li>
                <li>
                  <a href="#final-cta" className="hover:text-[#F2F5F7]">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#act-method" className="hover:text-[#F2F5F7]">
                    How We Work
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm text-[#A3AEB8]">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#74818C]">
                Markets
              </p>
              <ul className="space-y-2.5">
                <li>Web Design South Africa</li>
                <li>Web Design Pretoria</li>
                <li>SEO South Africa</li>
                <li>Web Design Johannesburg</li>
                <li>
                  <a href="tel:+27662412155" className="text-[#F2F5F7] hover:text-[#2EE6FF]">
                    +27 66 241 2155
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm text-[#A3AEB8]">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#74818C]">
                Social
              </p>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="https://www.instagram.com/positionxero"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F2F5F7]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/position-xero/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F2F5F7]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2EE6FF]"
                  >
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[rgba(242,245,247,0.1)] pt-8 sm:flex-row sm:items-center">
            <p className="font-mono-tech text-[11px] tracking-[0.12em] text-[#74818C]">
              © 2026 POSITION XERO · CENTURION, GAUTENG, SOUTH AFRICA
            </p>
            <p className="font-mono-tech text-[11px] tracking-[0.08em] text-[#4E5A65]">
              Independent recreation · noindex enabled
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
