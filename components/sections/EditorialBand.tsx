'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  BLOG_POSTS,
  FOUNDER_METRICS,
  INDUSTRIES,
  MARKET_CARDS,
  PROBLEMS,
  PROCESS_STEPS,
  PX_URL,
  WHATSAPP_URL,
  WHAT_WE_DO_ITEMS,
  WHY_PRINCIPLES,
} from '@/lib/constants';

// Layout measured from the reference ledger at 1440px: 1080px column, 108px between
// sections, 48px/700 titles, 12px orange mono labels, 339px cards with 32px gutters.
const col = 'mx-auto w-full max-w-[1080px] px-6 lg:px-0';
const label = 'font-mono-tech text-[12px] uppercase tracking-[0.3em] text-[#FF6A1F]';
const title = 'font-display mt-3 max-w-[640px] text-[34px] font-bold leading-[1.08] tracking-[-0.02em] md:text-[48px]';
const lede = 'mt-5 max-w-[680px] text-[15px] leading-[1.8] text-[#A3AEB8]';
const grid3 = 'mt-11 grid grid-cols-1 gap-8 md:grid-cols-3';
const card = 'flex flex-col border border-[rgba(255,255,255,0.22)] p-[27px]';
const cardTitle = 'font-display text-[18px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#F2F5F7]';
const cardText = 'mt-3 text-[16px] leading-[1.7] text-[#A3AEB8]';
const more = 'font-mono-tech mt-auto pt-4 text-[11px] tracking-[0.12em] text-[#2EE6FF]';
const tag = 'font-mono-tech text-[12px] tracking-[0.12em] text-[#74818C]';
const btnGhost =
  'font-mono-tech inline-flex items-center rounded-full border border-[#4E5A65] px-6 py-3.5 text-[12px] tracking-[0.12em] text-[#F2F5F7] transition-colors hover:border-[#F2F5F7]';
const btnHeat =
  'font-mono-tech inline-flex items-center rounded-full border border-[#FF6A1F] bg-[#FF6A1F] px-6 py-3.5 text-[12px] tracking-[0.12em] text-[#05070A] transition-colors hover:bg-[#F2F5F7] hover:border-[#F2F5F7]';
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

const FOOTER_MAIN = [
  [['Home', '/'], ['Packages', '/packages'], ['Blog', '/blog/'], ['Work', '/work'], ['SEO Packages', '/seo']],
  [['About', '/about'], ['Cognexa', '/cognexa'], ['Contact', '/contact'], ['How We Work', '/how-we-work'], ['FAQ', '/faq']],
] as const;
const FOOTER_MARKETS = [
  ['Web Design South Africa', '/web-design-south-africa'],
  ['Web Design Pretoria', '/web-design-pretoria'],
  ['SEO South Africa', '/seo-south-africa'],
  ['Web Design Johannesburg', '/web-design-johannesburg'],
] as const;
const FOOTER_SOCIAL = [
  ['Instagram', 'https://www.instagram.com/positionxero'],
  ['Facebook', 'https://www.facebook.com/profile.php?id=61596318826336'],
  ['TikTok', 'https://www.tiktok.com/@positionxero'],
  ['LinkedIn', 'https://www.linkedin.com/company/position-xero/'],
  ['Sortlist', 'https://www.sortlist.com/agency/position-xero'],
] as const;
const footLink = 'font-mono-tech text-[14px] text-[#F2F5F7] hover:text-[#2EE6FF]';
const footSub = 'font-mono-tech text-[13px] font-light tracking-[0.04em] text-[#74818C] hover:text-[#F2F5F7]';

export function EditorialBand() {
  const outroRef = useRef<HTMLDivElement | null>(null);

  // Outro mark: the X sits alone, then E·R·O draw in as outlines and fill as the page ends.
  useEffect(() => {
    const root = outroRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const letters = root.querySelectorAll('[data-ero]');
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: 'top 60%', end: 'bottom bottom', scrub: 0.6 },
      });
      tl.from(letters, { autoAlpha: 0, x: -24, stagger: 0.15, duration: 0.4, ease: 'power2.out' }).to(
        letters,
        { color: '#F2F5F7', stagger: 0.15, duration: 0.4, ease: 'none' },
        0.35,
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="relative z-[20] bg-[#05070A] pt-[126px]">
      {/* ── WHO YOU'RE WORKING WITH ── */}
      <section id="about" aria-label="Who you are working with" className={col}>
        <p className={label}>Who You’re Working With</p>
        <h2 className={title}>Founder-led, with open-book reporting</h2>

        <dl className="mt-10 grid grid-cols-2 gap-x-7 gap-y-8 border-y border-[rgba(242,245,247,0.14)] py-7 lg:grid-cols-4">
          {FOUNDER_METRICS.map((m) => (
            <div key={m.value}>
              <dt className="font-display text-[38px] font-bold leading-none tracking-[-0.01em] tabular-nums">{m.value}</dt>
              <dd className="mt-3 text-[12px] leading-[1.7] text-[#74818C]">{m.label}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-6 flex flex-wrap gap-2.5">
          {['Month-to-month', 'No lock-in contracts', 'Founder-led'].map((b) => (
            <li key={b} className="font-mono-tech rounded-full border border-[#4E5A65] px-3.5 py-1.5 text-[12px] uppercase tracking-[0.16em] text-[#A3AEB8]">
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-[72px] grid grid-cols-1 gap-12 md:grid-cols-[320px_1fr]">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/founders-portrait.jpg"
              alt="Ronnie James Botes and Keegan Shane Haumann, co-founders of Position Xero"
              className="aspect-[320/573] w-full object-cover"
            />
            <figcaption className="font-mono-tech mt-3 text-[12px] uppercase leading-[1.7] tracking-[0.14em] text-[#74818C]">
              Ronnie James Botes &amp; Keegan Shane Haumann, Co-Founders
            </figcaption>
          </figure>

          <div className="space-y-5 text-[15px] leading-[1.9] text-[#D6DDE3]">
            <p>
              Position Xero is founder-led: Ronnie James Botes and Keegan Shane Haumann started it and still run
              it. Before this, we worked inside an international company whose whole business was what we do now:
              lead generation, web development and SEO. Keegan came from full-stack development, Ronnie from web
              builds and SEO. We set this agency up so you see everything: every rand, every lead, every report.
              Day to day you work with the person who runs your service, and a founder stays close to the account.
            </p>
            <p>
              Our AI edge comes from our second company,{' '}
              <a href="https://www.cognexa.co.za/" {...ext} className="text-[#2EE6FF] underline underline-offset-2">
                Cognexa
              </a>
              , where we build AI solutions for businesses. That’s why optimising for AI search (ChatGPT, Perplexity,
              Google AI Overviews) comes as standard here instead of as an add-on.
            </p>
            <div className="border border-[rgba(255,106,31,0.45)] bg-[rgba(255,106,31,0.06)] p-[27px]">
              <p>
                <strong className="font-bold">Don’t take our word for it. Audit us.</strong> Run positionxero.com
                through any SEO auditor (try{' '}
                <a href="https://www.seoptimer.com" {...ext} className="text-[#2EE6FF] underline underline-offset-2">
                  SEOptimer
                </a>
                ) right now. You’ll find the on-page work in top shape and a weak backlink grade. The domain is young,
                and link authority is the one thing in SEO you can’t buy or rush: it compounds with age, content and
                real citations. We publish that anyway, because an agency that hides its weak spots would be the real
                red flag. Watch it climb.
              </p>
            </div>
            <p>
              Every step is written down before you sign:{' '}
              <a href={`${PX_URL}/how-we-work`} {...ext} className="text-[#2EE6FF] underline underline-offset-2">
                here’s your first 90 days
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-3.5 pt-1">
              <a href={`${PX_URL}/about`} {...ext} className={btnGhost}>Our Full Story →</a>
              <a href={`${PX_URL}/contact`} {...ext} className={btnHeat}>Work With Us →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ── */}
      <section aria-label="The problem" className={`${col} mt-[108px]`}>
        <p className={label}>The Problem</p>
        <h2 className={title}>Where the leads go missing</h2>
        <div className={grid3}>
          {PROBLEMS.map((p) => (
            <article key={p.num} className={card}>
              <span className="font-mono-tech text-[12px] text-[#FF6A1F]">{p.num}</span>
              <h3 className={`${cardTitle} mt-3`}>{p.title}</h3>
              <p className={cardText}>{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section aria-label="What we do" className={`${col} mt-[108px]`}>
        <p className={label}>What We Do</p>
        <h2 className={title}>The website and the search come first</h2>
        <p className={lede}>
          Your leads land on your website and find it through search, so that’s where we start. Lead generation
          runs on both, and Google and Meta Ads add speed when you want leads sooner.
        </p>
        <div className={grid3}>
          {WHAT_WE_DO_ITEMS.map((item) => (
            <a key={item.title} href={item.href} {...ext} className={`${card} transition-colors hover:border-[#F2F5F7]`}>
              <h3 className={cardTitle}>{item.title}</h3>
              <p className={cardText}>{item.body}</p>
              <span className={more}>{item.cta}</span>
            </a>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap gap-3.5">
          <a href={`${PX_URL}/packages`} {...ext} className={btnGhost}>See the packages →</a>
          <a href={WHATSAPP_URL} {...ext} className={btnHeat}>WhatsApp us →</a>
        </div>
      </section>

      {/* ── WHY POSITION XERO ── */}
      <section aria-label="Why Position Xero" className={`${col} mt-[108px]`}>
        <p className={label}>Why Position Xero</p>
        <h2 className={title}>Why businesses work with us</h2>
        <div className={grid3}>
          {WHY_PRINCIPLES.map((w) => (
            <article key={w.title} className={card}>
              <h3 className={cardTitle}>{w.title}</h3>
              <p className={cardText}>{w.body}</p>
              <span className={`${tag} mt-auto pt-4 uppercase`}>{w.label}</span>
            </article>
          ))}
        </div>
      </section>

      {/* ── OUR PROCESS ── */}
      <section aria-label="Our process" className={`${col} mt-[108px]`}>
        <p className={label}>Our Process</p>
        <h2 className={title}>Up and running in 3 steps</h2>
        <p className={lede}>
          There’s no long onboarding. This is what happens between your first message and your site going live.
        </p>
        <div className={grid3}>
          {PROCESS_STEPS.map((s) => (
            <article key={s.num} className={card}>
              <span className="font-mono-tech text-[12px] text-[#FF6A1F]">{s.num}</span>
              <h3 className={`${cardTitle} mt-3`}>{s.title}</h3>
              <p className={cardText}>{s.body}</p>
              <span className={`${tag} mt-auto pt-4 uppercase leading-[1.25]`}>{s.note}</span>
            </article>
          ))}
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section aria-label="Industries" className={`${col} mt-[108px]`}>
        <p className={label}>Industries</p>
        <h2 className={title}>Industries we serve</h2>
        <p className={lede}>The kinds of businesses we already build for, from the sites on our work page.</p>
        <div className="mt-11 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {INDUSTRIES.map((name) => (
            <article key={name} className={`${card} min-h-[108px] justify-center`}>
              <h3 className={cardTitle}>{name}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* ── MARKETS ── */}
      <section aria-label="Markets" className={`${col} mt-[108px]`}>
        <p className={label}>Markets</p>
        <h2 className={title}>Where we work</h2>
        <p className={lede}>
          We work with businesses across South Africa, and we’re based in Centurion. Everything happens online, over
          WhatsApp and video, so where you are in the country makes no difference. The pages below cover each area
          and service.
        </p>
        <div className={grid3}>
          {MARKET_CARDS.map((m) => (
            <a key={m.title} href={m.href} {...ext} className={`${card} transition-colors hover:border-[#F2F5F7]`}>
              <h3 className={cardTitle}>{m.title}</h3>
              <p className={cardText}>{m.body}</p>
              <span className={more}>{m.cta}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── LATEST POSTS ── */}
      <section id="blog" aria-label="Latest posts" className={`${col} mt-[108px]`}>
        <p className={label}>From the Blog</p>
        <h2 className={title}>Latest posts</h2>
        <p className={lede}>Plain answers to the questions businesses ask before they spend on a website or SEO.</p>
        <div className={grid3}>
          {BLOG_POSTS.map((post) => (
            <a key={post.title} href={post.href} {...ext} className="group flex flex-col border border-[rgba(255,255,255,0.22)] transition-colors hover:border-[#F2F5F7]">
              {'image' in post ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={post.image} alt={post.imageAlt} className="aspect-[800/420] w-full object-cover" />
              ) : (
                <div aria-hidden="true" className="flex aspect-[800/420] w-full items-end bg-[#0B0F14] p-5">
                  <span className={tag}>{post.metric}</span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-[27px]">
                <span className={`${tag} uppercase`}>{post.category}</span>
                <h3 className={`${cardTitle} mt-3`}>{post.title}</h3>
                <p className={cardText}>{post.body}</p>
                <span className={more}>{post.cta}</span>
              </div>
            </a>
          ))}
        </div>
        <a href={`${PX_URL}/blog/`} {...ext} className={`${btnGhost} mt-9`}>Read the blog →</a>
      </section>

      {/* ── OUTRO + FOOTER ── */}
      <div ref={outroRef} id="final-cta" className="relative mt-[160px] overflow-hidden">
        {/* soft teal/orange glows and the vertical grid seen behind the outro mark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 45% 35%, rgba(46,230,255,0.12), transparent 30%), radial-gradient(circle at 56% 48%, rgba(255,106,31,0.12), transparent 22%), radial-gradient(circle at 62% 62%, rgba(46,230,255,0.08), transparent 26%), repeating-linear-gradient(90deg, transparent 0 114px, rgba(242,245,247,0.1) 114px 115px)',
          }}
        />

        <div className="relative grid min-h-[100svh] grid-cols-1 lg:grid-cols-[440px_1fr]">
          <section aria-label="Get your free website" className="bg-[#0A0D11]/90 px-6 py-12 lg:px-[72px]">
            <h2 className="font-display text-[40px] font-bold leading-[1.1] tracking-[-0.02em]">
              Your free website, built in code.
            </h2>
            <p className="mt-8 text-[15px] leading-[1.75] text-[#D6DDE3]">
              We build it free, then from R499 a month to host it and look after it. No contract. Bigger projects are
              priced on your brief.
            </p>
            <a href={`${PX_URL}/packages`} {...ext} className={`${btnHeat} mt-8`}>See the packages</a>
            <p className="font-mono-tech mt-8 text-[12px] tracking-[0.1em] text-[#D6DDE3]">
              Or call{' '}
              <a href="tel:+27662412155" className="underline underline-offset-4">+27 66 241 2155</a>
            </p>
            <p className="font-mono-tech mt-6 text-[12px] tracking-[0.1em] text-[#D6DDE3]">
              Just need a website?{' '}
              <a href={`${PX_URL}/packages`} {...ext} className="underline underline-offset-4">See our packages</a>
            </p>
            <p className="font-mono-tech mt-8 text-[10px] uppercase leading-[1.8] tracking-[0.3em] text-[#74818C]">
              Centurion, Gauteng · We reply within 24 hours
            </p>
          </section>

          <div aria-hidden="true" className="flex items-center justify-center py-16">
            <p className="font-display select-none text-[110px] font-bold leading-none tracking-[-0.02em] md:text-[200px]">
              <span className="text-[#F2F5F7]">X</span>
              {['E', 'R', 'O'].map((l) => (
                <span key={l} data-ero className="text-transparent [-webkit-text-stroke:2px_#F2F5F7]">{l}</span>
              ))}
            </p>
          </div>
        </div>

        <footer id="contact" className="relative px-6 pb-8 pt-12 md:px-9">
          <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-10 gap-y-8">
              {FOOTER_MAIN.map((group, i) => (
                <ul key={i} className="space-y-3">
                  {group.map(([text, path]) => (
                    <li key={text}><a href={`${PX_URL}${path}`} {...ext} className={footLink}>{text}</a></li>
                  ))}
                </ul>
              ))}
              <div>
                <p className="font-mono-tech text-[14px]">Markets</p>
                <ul className="mt-3.5 space-y-3">
                  {FOOTER_MARKETS.map(([text, path]) => (
                    <li key={text}><a href={`${PX_URL}${path}`} {...ext} className={footSub}>{text}</a></li>
                  ))}
                  <li><a href="tel:+27662412155" className={footSub}>+27 66 241 2155</a></li>
                </ul>
              </div>
              <div>
                <p className="font-mono-tech text-[14px]">Links ▾</p>
                <ul className="mt-3.5 space-y-3">
                  <li><a href={`${PX_URL}/blog/`} {...ext} className={footSub}>Blog</a></li>
                  <li><a href={`${PX_URL}/web-design-prices-south-africa`} {...ext} className={footSub}>Web Design Prices</a></li>
                  <li className="flex flex-wrap gap-x-5 gap-y-2">
                    {FOOTER_SOCIAL.map(([text, url]) => (
                      <a key={text} href={url} {...ext} className={footSub}>{text}</a>
                    ))}
                  </li>
                </ul>
              </div>
            </nav>

            <div className="flex flex-col gap-5 lg:items-end">
              <div className="flex gap-10">
                {['Contact', 'Contact us'].map((t) => (
                  <a key={t} href={`${PX_URL}/contact`} {...ext} className="font-mono-tech inline-flex items-center gap-2.5 text-[16px] text-[#74818C] hover:text-[#F2F5F7]">
                    {t}
                    <span className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-current">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
              <div className="flex gap-5">
                <a href={`${PX_URL}/privacy`} {...ext} className="font-mono-tech text-[14px] text-[#74818C] hover:text-[#F2F5F7]">Privacy Policy</a>
                <a href={`${PX_URL}/terms`} {...ext} className="font-mono-tech text-[14px] text-[#74818C] hover:text-[#F2F5F7]">Terms</a>
              </div>
            </div>
          </div>
          <p className="font-mono-tech mt-12 text-[13px] uppercase tracking-[0.3em] text-[#74818C]">
            © 2026 Position Xero · Centurion, Gauteng, South Africa
          </p>
        </footer>
      </div>
    </div>
  );
}
