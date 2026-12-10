import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CATEGORIES_URL } from "./BharatConnect";

// Online backup of each photo (Unsplash, free license) — used only if the local file is missing
const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=70`;

// Colour shown underneath while a photo is still loading (same as before)
const FALLBACK_BG =
  "linear-gradient(180deg, #123468 0%, #785a8c 35%, #fa9646 55%, #ffc86e 62%, #285082 63%, #0a2850 100%)";

// How long each slide stays on screen (in milliseconds)
const SLIDE_TIME = 3500;

// How far (in px) the user must drag to change the slide
const SWIPE_DISTANCE = 50;
// A quick flick also changes the slide (shorter distance, but fast)
const FLICK_DISTANCE = 20;
const FLICK_TIME = 250; // ms

// The 10 hero slides. To change a button's target, edit its "href".
const SLIDES = [
  {
    white: "Travel smarter.",
    yellow: "Pay faster.",
    text: "Flights, buses, bills and recharges — one TwoPay account for every journey.",
    button: "Explore Destinations",
    href: "#destinations",
    local: "/images/slides/01-travel.jpg",
    image: photo("photo-1695453463057-aa5d48d9e3d4"),
    position: "75% center",
  },
  {
    white: "Book flights.",
    yellow: "Save bigger.",
    text: "Domestic and international tickets — best fares on every single booking.",
    button: "Book Flights",
    href: "#services",
    local: "/images/slides/02-flights.jpg",
    image: photo("photo-1436491865332-7a61a109cc05"),
    position: "center",
  },
  {
    white: "Ride easier.",
    yellow: "Go further.",
    text: "Intercity buses, sleeper coaches and volvos — instant seat confirmation.",
    button: "Book Buses",
    href: "#services",
    local: "/images/slides/03-buses.jpg",
    image: photo("photo-1544620347-c4fd4a3d5957"),
    position: "70% center",
  },
  {
    white: "Pay bills.",
    yellow: "Earn rewards.",
    text: "Mobile recharges, electricity and gas — instant payments in one click.",
    button: "Pay Bills",
    href: CATEGORIES_URL,
    local: "/images/slides/04-bills.jpg",
    image: photo("photo-1423784346385-c1d4dac9893a"),
    position: "center",
  },
  {
    white: "Stay comfy.",
    yellow: "Spend less.",
    text: "Budget rooms, luxury resorts and villas — verified stays everywhere.",
    button: "Find Hotels",
    href: "#services",
    local: "/images/slides/05-hotels.jpg",
    image: photo("photo-1520250497591-112f2f40a3f4"),
    position: "center",
  },
  {
    white: "Plan holidays.",
    yellow: "Stress zero.",
    text: "Weekend getaways, family tours and packages — crafted just for you.",
    button: "View Packages",
    href: "#destinations",
    local: "/images/slides/06-holidays.jpg",
    image: photo("photo-1602216056096-3b40cc0c9944"),
    position: "center",
  },
  {
    white: "Recharge fast.",
    yellow: "Stay connected.",
    text: "Prepaid mobile, DTH and broadband — zero downtime, instant cashback.",
    button: "Recharge Now",
    href: `${CATEGORIES_URL}/mobile-prepaid`,
    local: "/images/slides/07-recharge.jpg",
    image: photo("photo-1569169507605-f91e088ce91a"),
    position: "center",
  },
  {
    white: "Book trains.",
    yellow: "Skip queues.",
    text: "Live seat availability, PNR status and tickets — smooth rail journeys.",
    button: "Book Trains",
    href: "#services",
    local: "/images/slides/08-trains.jpg",
    image: photo("photo-1442570468985-f63ed5de9086"),
    position: "center",
  },
  {
    white: "Send money.",
    yellow: "Split easy.",
    text: "Instant wallet transfers, UPI and group bills — secure every time.",
    button: "Send Money",
    href: "#services",
    local: "/images/slides/09-money.jpg",
    image: photo("photo-1608286022625-bc07f7a21154"),
    position: "center",
  },
  {
    white: "Unlock deals.",
    yellow: "Travel more.",
    text: "Exclusive promo codes, festive offers and points — save on every trip.",
    button: "Claim Offers",
    href: "#services",
    local: "/images/slides/10-deals.jpg",
    image: photo("photo-1473625247510-8ceb1760943f"),
    position: "center",
  },
];

export default function Hero() {
  // active = slide on screen, previous = slide that is leaving
  const [slide, setSlide] = useState({ active: 0, previous: SLIDES.length - 1 });
  // 1 = moving forward (out left, in from right), -1 = moving back (out right, in from left)
  const [direction, setDirection] = useState(1);
  const [hovered, setHovered] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);

  const start = useRef(null); // where the finger / mouse went down
  const moved = useRef(false); // true after a real drag, so a button is not clicked by mistake

  // Go to any slide. dir: 1 = forward animation, -1 = backward animation
  const goTo = useCallback((getTarget, dir) => {
    setDirection(dir);
    // Wait two frames so the new slide is placed on the correct side before it slides in
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        setSlide((s) => {
          const target = getTarget(s.active);
          return target === s.active ? s : { active: target, previous: s.active };
        })
      )
    );
  }, []);

  const next = useCallback(() => goTo((a) => (a + 1) % SLIDES.length, 1), [goTo]);
  const prev = useCallback(() => goTo((a) => (a - 1 + SLIDES.length) % SLIDES.length, -1), [goTo]);
  const jumpTo = (i) => goTo(() => i, i > slide.active ? 1 : -1);

  // Auto-change every 3.5 seconds. The timer restarts after every change (also after a swipe or click)
  // and stops while the mouse is over the text or while the user is dragging.
  useEffect(() => {
    if (hovered || dragging) return undefined;
    const timer = setTimeout(next, SLIDE_TIME);
    return () => clearTimeout(timer);
  }, [slide.active, hovered, dragging, next]);

  // ---- Swipe ANYWHERE on the hero: finger (phone/tablet) or mouse drag (laptop) ----
  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    start.current = { x: e.clientX, y: e.clientY, t: performance.now(), locked: false };
    moved.current = false;
  };

  const onPointerMove = (e) => {
    const s = start.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (!s.locked) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      // Mostly vertical movement = the user is scrolling the page, not swiping
      if (Math.abs(dy) > Math.abs(dx)) {
        start.current = null;
        return;
      }
      s.locked = true;
      moved.current = true;
      setDragging(true);
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    setDragX(dx);
  };

  const onPointerEnd = (e) => {
    const s = start.current;
    start.current = null;
    if (!s || !s.locked) return;
    const dx = e.clientX - s.x;
    const quick = performance.now() - s.t < FLICK_TIME;
    const far = Math.abs(dx) >= SWIPE_DISTANCE || (quick && Math.abs(dx) >= FLICK_DISTANCE);
    setDragging(false);
    setDragX(0);
    if (far && dx < 0) next(); // swiped left  -> next slide
    else if (far && dx > 0) prev(); // swiped right -> previous slide
  };

  // Stop links/buttons from firing when the user was only dragging
  const onClickCapture = (e) => {
    if (moved.current) {
      e.preventDefault();
      e.stopPropagation();
      moved.current = false;
    }
  };

  const nextIndex = (slide.active + 1) % SLIDES.length;
  const prevIndex = (slide.active - 1 + SLIDES.length) % SLIDES.length;

  const waitSide = direction === 1 ? "translate-x-12" : "-translate-x-12";
  const leaveSide = direction === 1 ? "-translate-x-12" : "translate-x-12";

  return (
    <section className="relative">
      <div
        className="relative touch-pan-y select-none overflow-hidden bg-navy md:cursor-grab md:active:cursor-grabbing"
        aria-roledescription="carousel"
        aria-label="TwoPay highlights"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={onClickCapture}
      >
        {/* One background photo per slide. They cross-fade with the text. */}
        {SLIDES.map((item, i) => {
          const isActive = i === slide.active;
          // Only load the photos that are on screen, leaving, or next to it (keeps the page fast)
          const load = isActive || i === slide.previous || i === nextIndex || i === prevIndex;
          // 1st: your saved photo in public/images/slides, 2nd: online copy, 3rd: colour
          const layers = load ? `url("${item.local}"), url("${item.image}"), ${FALLBACK_BG}` : FALLBACK_BG;
          return (
            <div
              key={item.image}
              aria-hidden="true"
              className={`absolute inset-0 bg-cover bg-no-repeat transition-[opacity,scale] duration-700 ease-out motion-reduce:transition-none ${
                isActive ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
              style={{ backgroundImage: layers, backgroundPosition: item.position }}
            />
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/60 to-transparent" />
        <div className="absolute inset-0 bg-navy/50 md:hidden" />

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-12 md:pb-28 md:pt-14 lg:pb-32">
          {/*
            All 10 slides sit on top of each other in ONE grid cell.
            The box takes the height of the tallest slide, so the hero
            never jumps up or down when the text changes.
          */}
          <div
            className="grid"
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
          >
            {SLIDES.map((item, i) => {
              const isActive = i === slide.active;
              const isLeaving = i === slide.previous;

              // Active: in the middle | Leaving: slides out | Others: wait on the side it will come in from
              let state = `invisible pointer-events-none ${waitSide} opacity-0 duration-0`;
              if (isActive && dragging) state = "visible opacity-100 duration-0"; // follows the finger
              else if (isActive) state = "visible translate-x-0 opacity-100 delay-150 duration-300";
              else if (isLeaving) state = `invisible pointer-events-none ${leaveSide} opacity-0 duration-200`;

              const Heading = i === 0 ? "h1" : "p";
              return (
                <div
                  key={item.button}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${SLIDES.length}`}
                  aria-hidden={!isActive}
                  style={isActive && dragging ? { translate: `${dragX}px 0` } : undefined}
                  className={`[grid-area:1/1] transition-[opacity,translate,visibility] ease-out motion-reduce:transition-none ${state}`}
                >
                  {/* Tagline */}
                  <Heading className="text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-7xl">
                    {item.white}
                    <br />
                    <span className="relative inline-block text-amber">
                      {item.yellow}
                      <span className="absolute -bottom-1 left-0 h-1.5 w-1/3 rounded-full bg-amber" />
                    </span>
                  </Heading>
                  <p className="mt-4 max-w-md text-base sm:mt-6 text-white/90 sm:text-lg">{item.text}</p>
                  <a
                    href={item.href}
                    draggable={false}
                    tabIndex={isActive ? 0 : -1}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber px-7 sm:mt-8 py-3 font-bold text-navy shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    {item.button} <ArrowRight size={18} />
                  </a>
                </div>
              );
            })}
          </div>

          {/* Carousel controls: ‹ arrow, one dot per slide, › arrow (sits in the empty space under the button) */}
          <div className="absolute bottom-6 left-4 flex items-center gap-2 sm:bottom-8 sm:left-8 sm:gap-3 md:bottom-12 lg:bottom-14">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="grid h-8 w-8 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition hover:border-amber hover:bg-amber hover:text-navy sm:h-9 sm:w-9"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-1.5">
              {SLIDES.map((item, i) => (
                <button
                  key={item.button}
                  type="button"
                  onClick={() => jumpTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === slide.active}
                  className="grid h-6 place-items-center"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      i === slide.active ? "w-6 bg-amber" : "w-2 bg-white/50 hover:bg-white"
                    }`}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="grid h-8 w-8 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition hover:border-amber hover:bg-amber hover:text-navy sm:h-9 sm:w-9"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom curve: kept OUTSIDE the navy box so no line shows at the edge */}
      <svg
        className="pointer-events-none absolute -bottom-1 left-0 block h-10 w-full sm:h-14 md:h-20 lg:h-24"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 96 C 260 120 520 118 780 100 C 1040 82 1260 40 1440 0 L1440 120 L0 120 Z" fill="#eef4fb" />
        <path d="M0 78 C 140 96 260 104 380 104 C 260 112 120 112 0 106 Z" fill="#f7931e" />
      </svg>
    </section>
  );
}