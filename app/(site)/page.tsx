import Image from "next/image";
import Link from "next/link";
import { getSiteConfig, getServices, getAddons, getReviews, getServiceModes, slugify } from "@/app/lib/content";
import AddonsSection from "@/app/components/AddonsSection";
import { getHomeCampaign } from "@/app/lib/home-campaign";
import styles from "./home.module.css";

export const revalidate = 3600;
import ReviewsSection from "@/app/components/ReviewsSection";

const BOOKING_URL =
  "https://book.squareup.com/appointments/329wktefrjoh21/location/L148MHX709ZSA/services";
const GIFT_URL = "https://app.squareup.com/gift/MLXZ54Y84T053/order";

const conditions = [
  "Lower & upper back pain",
  "Neck pain, headaches & migraines",
  "Frozen shoulder",
  "Ankle & knee pain",
  "Hip pain",
  "Sciatica",
  "Plantar fasciitis",
  "Carpal tunnel syndrome",
  "Knee or hip arthritis",
];

const highlights = [
  {
    title: "800+ hours of training",
    desc: "Graduate of the National Holistic Institute with extensive multi-modality training.",
  },
  {
    title: "Traditional Chinese Medicine",
    desc: "Deep roots in TCM inform every treatment — beyond Western massage techniques.",
  },
  {
    title: "A true solo practitioner",
    desc: "Every session is with Jane directly. No handoffs, no front desk, no surprises.",
  },
];

export default async function HomePage() {
  const { announcement } = await getSiteConfig();
  const services = await getServices();
  const addons = await getAddons();
  const reviews = getReviews();
  const { modes, bookingUrl } = getServiceModes();
  const campaign = getHomeCampaign();

  return (
    <div className={`${styles.home} botanical-home`}>
      <div className={styles.banner}>{campaign.banner}</div>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Massage Therapy · San Jose, CA</p>
          {campaign.year && <div className={styles.yearLabel}><span>{campaign.year}</span></div>}
          <h1 id="home-title" className={styles.title}>
            <span>{campaign.headline}</span>
            <span>A gentler you.</span>
          </h1>
          <p className={styles.heroDescription}>{campaign.description}</p>
          <div className={styles.actions}>
            <Link href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Book an Appointment
            </Link>
            <Link href="/services" className={styles.textLink}>View Services <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className={styles.heroImage}>
          <Image src="/botanical-spa.webp" alt="Ivory towels, olive branches and smooth massage stones in soft morning light"
            fill sizes="(max-width: 767px) 100vw, (max-width: 1280px) 52vw, 650px" className={styles.photo} preload />
          {campaign.year && <span className={styles.imageYear} aria-hidden="true">{campaign.year}</span>}
        </div>
      </section>
      <div className={styles.trustStrip}>
        <span>One-on-one with Jane</span><span>In studio or at your door</span><span>San Jose &amp; Bay Area</span>
      </div>

      <section className={styles.modes} aria-labelledby="care-heading">
        <h2 id="care-heading" className={styles.sectionTitle}>Care that meets you where you are.</h2>
        <div className={styles.modeGrid}>
          {modes.map((mode) => (
            <article key={mode.key} className={styles.modeCard}>
              <div className={styles.modeHeading}>
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {mode.key === "studio" ? <><rect x="5" y="18" width="38" height="12" rx="4"/><path d="M9 30v12m30-12v12M5 25h38M30 18v-5h9v5"/></>
                    : mode.key === "mobile" ? <><path d="m8 20 5-9h22l5 9M6 21h36v16H6zM12 37v4m24-4v4M10 28h5m18 0h5M16 11v-3h16v3"/></>
                    : <><path d="M24 41C9 39 5 30 5 22c9 0 15 5 19 12 4-7 10-12 19-12 0 8-4 17-19 19Z"/><path d="M24 34c-10-9-8-19 0-29 8 10 10 20 0 29Z"/></>}
                </svg>
                <h3>{mode.key === "studio" ? "In Studio" : mode.key === "mobile" ? "Mobile Massage" : "Wellness Events"}</h3>
              </div>
              <p>{mode.description}</p>
              <details className={styles.modeDetails}>
                <summary>{mode.key === "mobile" ? "Service areas & travel fee" : "Visit details"}</summary>
                <p>{mode.meta}</p>
                {mode.areas && <p>{mode.areas.join(" · ")}</p>}
                {mode.highlights && <p>{mode.highlights.join(" · ")}</p>}
                {mode.note && <p>{mode.note}</p>}
              </details>
              <Link href={mode.key === "event" ? "/contact" : bookingUrl}
                {...(mode.key !== "event" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={styles.modeLink}>
                {mode.key === "event" ? "Plan an event" : mode.key === "mobile" ? "Book a mobile visit" : "Book a studio visit"} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.gift} aria-labelledby="gift-heading">
        <svg className={styles.giftLeaf} viewBox="0 0 180 240" fill="none" aria-hidden="true">
          <path d="M5 240C55 165 90 100 150 5" stroke="currentColor" strokeWidth="2"/>
          <g fill="currentColor"><ellipse cx="53" cy="183" rx="12" ry="40" transform="rotate(-55 53 183)"/><ellipse cx="88" cy="144" rx="11" ry="36" transform="rotate(35 88 144)"/><ellipse cx="92" cy="100" rx="12" ry="40" transform="rotate(-52 92 100)"/><ellipse cx="127" cy="62" rx="10" ry="34" transform="rotate(32 127 62)"/><ellipse cx="140" cy="24" rx="8" ry="28" transform="rotate(30 140 24)"/></g>
        </svg>
        <div className={styles.giftCopy}>
          <h2 id="gift-heading">Give a little calm.</h2>
          <p>A thoughtful way to share rest, relaxation, and care.</p>
          <Link href={GIFT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Send a Gift Card</Link>
        </div>
      </section>

      {announcement && <aside className={styles.announcement} aria-label="Studio announcement">{announcement}</aside>}

      <section className={styles.intro}>
        <div>
          <p className={styles.eyebrow}>A sanctuary in Silicon Valley</p>
          <h2>Medical massage in San Jose, made personal.</h2>
          <p>Deep tissue, Swedish, lymphatic drainage, and Traditional Chinese Medicine bodywork — one-on-one with Jane, in her studio or at your door. Each session is tailored to your body and your goals.</p>
        </div>
        <div className={styles.conditions}>
          <h3>Here to help with</h3>
          <ul>{conditions.map((condition) => <li key={condition}>{condition}</li>)}</ul>
        </div>
      </section>

      {/* Why clients choose Jane */}
      <section className="bg-brand-light">
        <div className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
          <div className="text-center mb-14">
            <p className="eyebrow">Why clients choose Jane</p>
            <h2 className="font-display text-3xl sm:text-4xl text-bark mt-3">
              Care you can feel the difference of
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {highlights.map((h, i) => (
              <div key={h.title} className="card-soft p-8 group">
                <span className="font-display text-2xl text-brand/70">
                  0{i + 1}
                </span>
                <h3 className="font-display text-xl text-bark mt-3 mb-2">{h.title}</h3>
                <p className="text-sm text-bark-light leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        <div className="text-center mb-14">
          <p className="eyebrow">Treatments</p>
          <h2 className="font-display text-3xl sm:text-4xl text-bark mt-3 mb-4">
            Massage services at Jane&apos;s Therapy
          </h2>
          <p className="text-bark-light max-w-xl mx-auto">
            All sessions are one-on-one with Jane — in her studio or at your
            place. Add cupping or Gua Sha to any treatment.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {services.map((svc) => (
            <div
              key={svc.name}
              className="card-soft p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="font-display text-xl text-bark">{svc.name}</h3>
                {svc.badge && (
                  <span className="text-[0.65rem] uppercase tracking-wider bg-brand text-white px-2.5 py-1 rounded-full whitespace-nowrap">
                    {svc.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {svc.pricing.map((p) => (
                  <span
                    key={p.duration}
                    className="text-xs bg-brand-light text-bark-light px-3 py-1 rounded-full"
                  >
                    {p.duration} — {p.price}
                  </span>
                ))}
              </div>
              <p className="text-sm text-bark-light leading-relaxed">{svc.description}</p>
              {svc.details && svc.details.length > 0 && (
                <ul className="mt-3 space-y-1">
                  {svc.details.map((d) => (
                    <li key={d} className="text-xs text-bark-light">• {d}</li>
                  ))}
                </ul>
              )}
              <Link
                href={`/services/${slugify(svc.name)}`}
                className="mt-4 inline-flex items-center gap-1 text-brand text-sm font-semibold link-underline"
              >
                Learn more →
              </Link>
            </div>
          ))}
        </div>
        <AddonsSection addons={addons} />
      </section>

      {/* Reviews — anchor target for /#reviews links */}
      <section id="reviews" className="bg-brand-light scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
          <div className="text-center mb-14">
            <p className="eyebrow">In their words</p>
            <h2 className="font-display text-3xl sm:text-4xl text-bark mt-3">
              What clients say
            </h2>
          </div>
          <ReviewsSection content={reviews} />
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-3xl mx-auto px-6 py-16 sm:py-20 text-center">
        <p className="eyebrow">Get in touch</p>
        <h2 className="font-display text-3xl sm:text-4xl text-bark mt-3 mb-6">
          Questions? Jane responds to texts.
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="sms:6692924472" className="btn btn-primary">
            Text 669-292-4472
          </a>
          <a href="mailto:janezhang.therapist@gmail.com" className="btn btn-secondary">
            Email Jane
          </a>
        </div>
      </section>
    </div>
  );
}
