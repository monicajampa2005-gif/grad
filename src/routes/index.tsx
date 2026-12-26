import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Calendar,
  Clock,
  MapPin,
  Building2,
  Sparkles,
  Ticket,
  Shield,
  type LucideIcon,
} from "lucide-react";
import logoImg from "@/assets/logo.png";
import chatgptLogo from "@/assets/ai-tools/chatgpt.svg";
import claudeLogo from "@/assets/ai-tools/claude.svg";
import geminiLogo from "@/assets/ai-tools/gemini.svg";
import perplexityLogo from "@/assets/ai-tools/perplexity.svg";
import grokLogo from "@/assets/ai-tools/grok.svg";
import deepseekLogo from "@/assets/ai-tools/deepseek.svg";
import copilotLogo from "@/assets/ai-tools/copilot.svg";
import metaAiLogo from "@/assets/ai-tools/meta-ai.svg";
import notebooklmLogo from "@/assets/ai-tools/notebooklm.svg";
import googleAiStudioLogo from "@/assets/ai-tools/google-ai-studio.svg";
import canvaLogo from "@/assets/ai-tools/canva.svg";
import googleFlowLogo from "@/assets/ai-tools/google-flow.png";
import elevenlabsLogo from "@/assets/ai-tools/elevenlabs.svg";
import sunoLogo from "@/assets/ai-tools/suno.svg";
import lovableLogo from "@/assets/ai-tools/lovable.svg";
import { Certificate } from "@/components/grad/Certificate";
import { CityMap } from "@/components/grad/CityMap";
import { DaysLeft } from "@/components/grad/DaysLeft";
import { EventTimeline, type EventDetail } from "@/components/grad/EventTimeline";
import { Footer } from "@/components/grad/Footer";
import { Journey } from "@/components/grad/Journey";
import { Navbar } from "@/components/grad/Navbar";
import { PassTicket } from "@/components/grad/PassTicket";

// Event details. An empty date, time or venue shows "Announcing soon"; `address` (street) and `location`
// (area or city) are optional: without them the page links to the map instead.
const EVENT = {
  startsAt: "2027-01-03T10:00:00+05:30", // the "days to go" count uses this: change it together with date and time
  date: "Sunday, 3rd\u00a0January 2027",
  time: "10 AM to 6 PM",
  venue: "Shilpakala Vedika",
  address: "",
  location: "Madhapur, Hyderabad",
  mapsLink: "https://maps.app.goo.gl/4SLKw3A5QxNwG3Tm9?g_st=ac",
};
// Opened by "Register & Pay" and by "Login/Register" in the navbar.
const REGISTER_LINK = "https://graduation-day-two.vercel.app";
const TBA = "Announcing soon";
const show = (v: string) => v || TBA;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Telugu AI Bootcamp 2.0 – Mega Graduation Event 2027 | Super AI Academy" },
      {
        name: "description",
        content:
          "Join the Telugu AI Bootcamp 2.0 Mega Graduation Event 2027 by Super AI Academy — celebrating our graduates and their AI journey.",
      },
      { property: "og:title", content: "Telugu AI Bootcamp 2.0 – Mega Graduation Event 2027" },
      {
        property: "og:description",
        content:
          "Celebrating Innovation. Recognizing Excellence. Empowering the Next Generation of AI Creators.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV_LINKS = [
  ["Home", "#home"],
  ["The Journey", "#about"],
  ["Event Details", "#event"],
  ["Registration", "#registration"],
  ["Location", "#location"],
] as const;

function Particles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 30 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-floaty"
          style={{
            width: `${(i % 3) + 2}px`,
            height: `${(i % 3) + 2}px`,
            background:
              i % 3 === 0
                ? "oklch(0.82 0.16 82)" /* warm gold */
                : i % 3 === 1
                  ? "oklch(0.92 0.12 92)" /* bright gold-white */
                  : "oklch(0.55 0.18 245)" /* blue spotlight */,
            boxShadow:
              i % 3 === 2
                ? "0 0 6px 2px oklch(0.55 0.18 245 / 60%)"
                : "0 0 6px 2px oklch(0.82 0.16 82 / 60%)",
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            animationDelay: `${(i % 7) * 0.8}s`,
          }}
        />
      ))}
    </div>
  );
}

// AI tool logos on the hero orbit, in order. To add a tool, put its logo in
// src/assets/ai-tools and add a line here: the icons space themselves out evenly.
const ORBIT_TOOLS = [
  { name: "ChatGPT", logo: chatgptLogo },
  { name: "Claude", logo: claudeLogo },
  { name: "Google Gemini", logo: geminiLogo },
  { name: "Perplexity", logo: perplexityLogo },
  { name: "Grok", logo: grokLogo },
  { name: "DeepSeek", logo: deepseekLogo },
  { name: "Microsoft Copilot", logo: copilotLogo },
  { name: "Meta AI", logo: metaAiLogo },
  { name: "NotebookLM", logo: notebooklmLogo },
  { name: "Google AI Studio", logo: googleAiStudioLogo },
  { name: "Canva", logo: canvaLogo },
  { name: "Google Flow", logo: googleFlowLogo },
  { name: "ElevenLabs", logo: elevenlabsLogo },
  { name: "Suno", logo: sunoLogo },
  { name: "Lovable", logo: lovableLogo },
];

// Pure CSS animation, so the orbit is already spinning at first paint, before any script loads.
// Its size and speed are the --orbit-* values in styles.css.
function HeroOrbit() {
  return (
    <div className="hero-art">
      <Certificate className="hero-certificate" />
      <div className="hero-light">
        <div className="hero-half">
          <div className="hero-disc" />
          <div className="hero-orbit">
            {/* White reflection thrown outward by each icon, turning with it */}
            <div aria-hidden className="hero-orbit-ring">
              {ORBIT_TOOLS.map(({ name }, i) => (
                <span
                  key={name}
                  className="hero-reflection"
                  style={
                    {
                      "--angle": `${((i * 360) / ORBIT_TOOLS.length).toFixed(2)}deg`,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
            <ul aria-label="AI tools" className="hero-orbit-ring">
              {ORBIT_TOOLS.map(({ name, logo }, i) => (
                <li
                  key={name}
                  style={
                    {
                      "--angle": `${((i * 360) / ORBIT_TOOLS.length).toFixed(2)}deg`,
                    } as CSSProperties
                  }
                >
                  <div className="hero-orbit-upright">
                    <div className="hero-tool-place">
                      <span className="hero-tool flex h-full w-full items-center justify-center rounded-full bg-white">
                        <img src={logo} alt={name} className="h-[56%] w-[56%]" />
                      </span>
                      <span
                        aria-hidden
                        className="hero-tool-name pointer-events-none absolute left-1/2 top-full whitespace-nowrap rounded-full bg-gold-gradient px-3 py-1 text-xs font-semibold text-background"
                      >
                        {name}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
      <h2 className="text-3xl font-bold md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

// Crystal shapes drifting behind the Event Details cards: position and size in % of the section,
// blur in px, turn in degrees. Colours are the site's blue, pale blue and gold (see styles.css).
const CRYSTAL_FACETS = {
  gem: ["50,0 12,42 56,50", "50,0 88,42 56,50", "12,42 50,100 56,50", "88,42 50,100 56,50"],
  slab: ["20,30 80,8 62,48", "80,8 95,62 62,48", "20,30 35,92 62,48", "95,62 35,92 62,48"],
  shard: ["40,0 22,64 52,45", "40,0 78,30 52,45", "22,64 60,100 52,45", "78,30 60,100 52,45"],
} as const;
const CRYSTALS = [
  { shape: "gem", tone: "ice", x: 1, y: 14, size: 150, blur: 7, turn: -12 },
  { shape: "slab", tone: "blue", x: 72, y: 9, size: 130, blur: 5, turn: 18 },
  { shape: "shard", tone: "gold", x: 23, y: 25, size: 58, blur: 2, turn: 24 },
  { shape: "gem", tone: "blue", x: 88, y: 27, size: 74, blur: 0, turn: 32 },
  { shape: "slab", tone: "ice", x: 47, y: 24, size: 44, blur: 4, turn: -30 },
  { shape: "gem", tone: "gold", x: 90, y: 55, size: 140, blur: 8, turn: 14 },
  { shape: "shard", tone: "blue", x: 3, y: 52, size: 92, blur: 0, turn: -16 },
  { shape: "slab", tone: "ice", x: 60, y: 62, size: 96, blur: 6, turn: 40 },
  { shape: "gem", tone: "ice", x: 34, y: 80, size: 50, blur: 1, turn: 10 },
  { shape: "slab", tone: "blue", x: 14, y: 84, size: 120, blur: 7, turn: -22 },
  { shape: "shard", tone: "gold", x: 53, y: 88, size: 40, blur: 0, turn: -34 },
  { shape: "shard", tone: "ice", x: 82, y: 86, size: 70, blur: 3, turn: 28 },
] as const;

function Crystals() {
  return (
    <div aria-hidden className="crystals">
      {CRYSTALS.map(({ shape, tone, x, y, size, blur, turn }, i) => (
        <svg
          key={i}
          viewBox="0 0 100 100"
          className={`crystal crystal-${tone}`}
          style={
            {
              left: `${x}%`,
              top: `${y}%`,
              "--size": `${size}px`,
              "--turn": `${turn}deg`,
              filter: blur ? `blur(${blur}px)` : undefined,
              animationDuration: `${15 + (i % 5) * 3}s`,
              animationDelay: `${-i * 4}s`,
            } as CSSProperties
          }
        >
          {CRYSTAL_FACETS[shape].map((points, f) => (
            <polygon key={points} points={points} className={`facet-${f}`} />
          ))}
        </svg>
      ))}
    </div>
  );
}

type EventCard = {
  slot: "main" | "date" | "time" | "venue" | "location" | "passes";
  icon: LucideIcon;
  title: string;
  text: string;
  /** The announced detail. Leave empty to show "Announcing soon". */
  value?: string | undefined;
  link?: [label: string, href: string] | undefined;
};

function GlassCard({ slot, icon: Icon, title, text, value, link }: EventCard) {
  const external = link?.[1].startsWith("http");
  return (
    <div className={`event-slot event-${slot}`}>
      <article className="event-card">
        <Icon aria-hidden className="event-icon" />
        <h3 className="event-title">{title}</h3>
        {value && <p className="mt-2 text-balance text-lg font-semibold text-gold">{value}</p>}
        <p className="event-text">{text}</p>
        {value === "" && <span className="event-pill">{TBA}</span>}
        {link && (
          <a
            href={link[1]}
            className="event-pill event-pill-link"
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {link[0]}
          </a>
        )}
      </article>
    </div>
  );
}

function Index() {
  // Cards in the Event Details section. `slot` places the card on wide screens (see styles.css).
  const eventCards: EventCard[] = [
    {
      slot: "main",
      icon: Sparkles,
      title: "Mega Graduation Event 2027",
      text: "Telugu AI Bootcamp 2.0 by Super AI Academy. Celebrating our graduates and their AI journey.",
      link: ["About the bootcamp", "#about"],
    },
    {
      slot: "date",
      icon: Calendar,
      title: "Date",
      value: EVENT.date,
      text: "The day we celebrate together.",
    },
    {
      slot: "time",
      icon: Clock,
      title: "Time",
      value: EVENT.time,
      text: "A full day of celebration.",
    },
    {
      slot: "venue",
      icon: Building2,
      title: "Venue",
      value: EVENT.venue,
      text: "The hall where it all happens.",
    },
    {
      slot: "location",
      icon: MapPin,
      title: "Location",
      value: EVENT.location || (EVENT.mapsLink ? undefined : ""),
      text: "How to find us on the day.",
      link: EVENT.mapsLink ? ["Get directions", EVENT.mapsLink] : undefined,
    },
    {
      slot: "passes",
      icon: Ticket,
      title: "Passes",
      text: "Normal Entry ₹1,500 or VIP Pass ₹2,499 per person.",
      link: ["Book your pass", "#registration"],
    },
  ];

  // The maps link if there is one, otherwise a Google Maps search for the venue once it is announced
  const place = [EVENT.venue, EVENT.address, EVENT.location].filter(Boolean).join(", ");
  const directions =
    EVENT.mapsLink ||
    (place && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`);

  const heroDetails: EventDetail[] = [
    { icon: Calendar, label: "Date", value: show(EVENT.date), tone: "blue" },
    { icon: Clock, label: "Time", value: show(EVENT.time), tone: "ice" },
    { icon: Building2, label: "Venue", value: show(EVENT.venue), tone: "violet" },
    {
      icon: MapPin,
      label: "Location",
      value: EVENT.location || (EVENT.mapsLink ? "Open in Google Maps" : TBA),
      href: EVENT.mapsLink,
      tone: "gold",
    },
  ];
  const ticketDetails = [
    ["Date", show(EVENT.date)],
    ["Time", show(EVENT.time)],
    ["Venue", show(EVENT.venue)],
  ] as const;

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar
        links={NAV_LINKS}
        login={["Login/Register", REGISTER_LINK]}
        cta={["Discover the Event", "#event"]}
      />

      {/* Hero */}
      <section id="home" className="hero relative overflow-hidden">
        <Particles />
        <div className="hero-content">
          <div className="hero-intro">
            <h1 className="hero-title font-bold leading-tight tracking-tight">
              TELUGU AI BOOTCAMP 2.0
              <br />
              <span className="hero-title-gold font-display">MEGA GRADUATION EVENT 2027</span>
            </h1>
            {EVENT.date && (
              <div className="hero-when">
                <p className="hero-facts">
                  {[EVENT.date, EVENT.time, EVENT.venue].filter(Boolean).map((fact) => (
                    <span key={fact}>{fact}</span>
                  ))}
                </p>
                <DaysLeft startsAt={EVENT.startsAt} />
              </div>
            )}
            <p className="mt-4 max-w-lg text-[clamp(.9rem,2.6vw,1.125rem)] font-medium text-foreground/85 lg:mt-6 lg:text-lg">
              Celebrating Innovation. Recognizing Excellence. Empowering the Next Generation of AI
              Creators.
            </p>
          </div>
          <EventTimeline details={heroDetails} />
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#event"
              className="flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 font-bold text-sm uppercase tracking-wider text-background shadow-gold transition-transform hover:scale-105"
            >
              <Calendar className="h-4 w-4" /> Discover the Event &#8594;
            </a>
            <a
              href="#about"
              className="flex items-center gap-2 rounded-full border-2 border-primary/60 bg-card px-6 py-3.5 font-bold text-sm uppercase tracking-wider backdrop-blur-md transition-transform hover:scale-105"
            >
              <Sparkles className="h-4 w-4 text-gold" /> About the Bootcamp
            </a>
          </div>
        </div>
        <HeroOrbit />
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-4 section-gap">
        <SectionTitle eyebrow="The Journey" title="From First Prompt to Graduation" />
        <Journey />
      </section>

      {/* Event */}
      <section id="event" className="relative isolate mx-auto max-w-7xl px-4 section-gap">
        <Crystals />
        <SectionTitle eyebrow="Event Details" title="Join the Celebration" />
        <div className="event-cards">
          {eventCards.map((card) => (
            <GlassCard key={card.slot} {...card} />
          ))}
        </div>
      </section>

      {/* Registration */}
      <section id="registration" className="mx-auto max-w-5xl px-4 section-gap">
        <SectionTitle
          eyebrow="Registration"
          title="Book Your Graduation Day Pass"
          sub="Reserve your seat at the Telugu AI Bootcamp 2.0 Mega Graduation Event 2027. Two passes are available — pick the one you want on the payment page."
        />

        <div className="grid gap-7">
          <PassTicket
            kind="vip"
            name="VIP Pass"
            tagline="The premium graduation experience"
            price="₹2,499"
            badge="Most Popular"
            perks={[
              "Everything in Normal Entry",
              "Priority front-row VIP seating",
              "Fast-track VIP check-in",
              "Exclusive photo opportunities",
              "Special VIP access during the event",
            ]}
            details={ticketDetails}
          />
          <PassTicket
            kind="normal"
            name="Normal Entry"
            tagline="Be part of the celebration"
            price="₹1,500"
            perks={[
              "Entry to the Graduation Day ceremony",
              "Watch the award presentations live",
              "General seating",
              "Networking with fellow learners",
            ]}
            details={ticketDetails}
          />
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center gap-4">
          {EVENT.date && (
            <p className="text-balance text-center text-xl font-semibold sm:text-2xl">
              Join us on <span className="whitespace-nowrap text-gold">{EVENT.date}</span>
              {EVENT.time && `, ${EVENT.time}`}
            </p>
          )}
          <a
            href={REGISTER_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-gold-gradient px-10 py-4 text-base font-bold text-background shadow-gold transition-transform hover:scale-105"
          >
            Register &amp; Pay &#8594;
          </a>
          <p className="text-center text-sm text-muted-foreground">
            You'll choose <span className="font-semibold text-gold">VIP</span> or{" "}
            <span className="font-semibold text-foreground">Normal</span> on the secure payment
            page.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Shield className="h-3.5 w-3.5 text-gold" />
            Payments are processed securely by Razorpay (UPI, cards, net banking &amp; wallets).
          </p>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="location">
        <CityMap />
        <div className="location-info">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">Location</p>
          <h2 className="text-3xl font-bold md:text-5xl">Find Us in the City</h2>
          <div className="location-card">
            <dl>
              <dt className="location-label">Venue</dt>
              <dd className="mb-4 mt-1 text-2xl font-bold text-gold">{show(EVENT.venue)}</dd>
              {(EVENT.address || EVENT.location || !directions) && (
                <>
                  <dt className="location-label">Address</dt>
                  <dd className="mt-1 text-lg font-semibold">
                    {show(EVENT.address || EVENT.location)}
                  </dd>
                </>
              )}
            </dl>
            {directions ? (
              <a
                href={directions}
                target="_blank"
                rel="noreferrer"
                className="location-button transition-transform hover:scale-105"
              >
                Get Directions &#8594;
              </a>
            ) : (
              <>
                <span aria-disabled="true" className="location-button cursor-not-allowed">
                  Get Directions &#8594;
                </span>
                <p className="mt-3 text-sm text-muted-foreground">
                  Opens in Google Maps once the venue is announced.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <Footer links={NAV_LINKS} />
    </div>
  );
}
