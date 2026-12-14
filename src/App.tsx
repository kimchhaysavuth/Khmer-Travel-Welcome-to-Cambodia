import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Film,
  Globe,
  Heart,
  MapPin,
  Menu,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  Ship,
  Star,
  User,
  Users,
  Wifi,
  Wine,
  X,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Types & Verified Local Cambodia Assets
// ---------------------------------------------------------------------------

interface SlideData {
  id: number;
  photo: string;
  photoPosition: string;
  titleLines: string[];
  isExploreLayout?: boolean;
  captionTitle: string;
  captionDesc: string;
}

interface Property {
  id: number;
  name: string;
  area: string;
  category: "Villa" | "Teak House" | "Suite" | "Residence";
  priceUsd: number;
  rating: string;
  reviews: number;
  photo: string;
  objectPosition: string;
  description: string;
}

interface FlightState {
  property: Property;
  startRect: { top: number; left: number; width: number; height: number };
  endRect: { top: number; left: number; width: number; height: number } | null;
  moving: boolean;
  landed: boolean;
}

const IMG_ANGKOR = "/src/assets/images/cambodia_hero_angkor_wat_1797217387023.jpg";
const IMG_PHNOM_PENH = "/src/assets/images/cambodia_hero_phnom_penh_1797217389027.jpg";
const IMG_KOH_RONG = "/src/assets/images/cambodia_hero_koh_rong_1797217388089.jpg";
const IMG_SIEM_REAP_VILLA = "/src/assets/images/cambodia_stay_siem_reap_villa_1797217388741.jpg";
const IMG_KAMPOT_RIVER = "/src/assets/images/cambodia_stay_kampot_riverside_1797217388793.jpg";
const IMG_KOH_RONG_STAY = "/src/assets/images/cambodia_stay_koh_rong_resort_1797217388703.jpg";

const SLIDES: SlideData[] = [
  {
    id: 0,
    photo: IMG_ANGKOR,
    photoPosition: "center 52%",
    titleLines: ["WELCOME TO CAMBODIA"],
    captionTitle: "Discover Angkor",
    captionDesc:
      "Discover Cambodia's timeless temples and serene sanctuaries. Find suitable ones for you and your family",
  },
  {
    id: 1,
    photo: IMG_PHNOM_PENH,
    photoPosition: "center 55%",
    titleLines: ["FIND PLACE TO STAY"],
    captionTitle: "Places to stay",
    captionDesc:
      "Phnom Penh riverfront suites, Khmer teak villas and quiet Kampot bungalows picked for you",
  },
  {
    id: 2,
    photo: IMG_KOH_RONG,
    photoPosition: "center 58%",
    titleLines: ["EXPLORE", "CAMBODIA"],
    isExploreLayout: true,
    captionTitle: "Places to go",
    captionDesc:
      "Explore through the eyes of Cambodia's islands, Mekong sunsets and temple trails",
  },
];

// Rail order: Top = Koh Rong (lit on slide 3), Middle = Phnom Penh (lit on slide 2), Bottom = Angkor Wat (lit on slide 1)
const RAIL_THUMBNAILS = [
  {
    slideIndex: 2,
    label: "Koh Rong island pier at sunset",
    image: IMG_KOH_RONG,
  },
  {
    slideIndex: 1,
    label: "Phnom Penh Mekong riverfront",
    image: IMG_PHNOM_PENH,
  },
  {
    slideIndex: 0,
    label: "Angkor Wat lotus reflection",
    image: IMG_ANGKOR,
  },
];

const PROPERTIES: Property[] = [
  {
    id: 1,
    name: "Angkor Heritage Villa",
    area: "Wat Bo, Siem Reap",
    category: "Villa",
    priceUsd: 1300,
    rating: "4,8",
    reviews: 128,
    photo: IMG_SIEM_REAP_VILLA,
    objectPosition: "center center",
    description:
      "Set along leafy Wat Bo lanes minutes from Angkor Wat and the Siem Reap River, this restored Khmer teakwood residence pairs carved wooden eaves with a tranquil reflection pool. Cycle to sunrise temple moats and Old Market spice stalls, then return to a lantern-lit timber terrace.",
  },
  {
    id: 2,
    name: "Kampot River Bungalow",
    area: "Tuek Chhou, Kampot",
    category: "Teak House",
    priceUsd: 1200,
    rating: "4,8",
    reviews: 128,
    photo: IMG_KAMPOT_RIVER,
    objectPosition: "center center",
    description:
      "Perched above calm emerald waters facing misty Bokor hills in Kampot, this boutique stilt house offers slow river mornings and warm hanging lanterns. Take longtail boats past pepper plantations and unwind each dusk on your private wooden deck.",
  },
  {
    id: 3,
    name: "Phnom Penh River Suite",
    area: "Sisowath Quay, Phnom Penh",
    category: "Suite",
    priceUsd: 170,
    rating: "4,8",
    reviews: 128,
    photo: IMG_PHNOM_PENH,
    objectPosition: "75% 45%",
    description:
      "Overlooking the Mekong and Tonle Sap confluence beside Phnom Penh's golden Royal Palace spires, this elevated sanctuary connects heritage promenades with contemporary Khmer design. Watch river ferries glide past at sunset from a breezy timber balcony.",
  },
  {
    id: 4,
    name: "Koh Rong Cove Pavilion",
    area: "Sok San Beach, Koh Rong",
    category: "Villa",
    priceUsd: 120,
    rating: "4,8",
    reviews: 128,
    photo: IMG_KOH_RONG_STAY,
    objectPosition: "center center",
    description:
      "Opening directly onto powdery white sand on Koh Rong, this open-air timber pavilion frames glowing Gulf of Thailand sunsets behind sheer linen drapes. Swim over bioluminescent reefs after dusk and gather beneath warm woven lanterns.",
  },
  {
    id: 5,
    name: "Lotus Moat Sanctuary",
    area: "Charles de Gaulle, Siem Reap",
    category: "Residence",
    priceUsd: 95,
    rating: "4,8",
    reviews: 128,
    photo: IMG_ANGKOR,
    objectPosition: "30% 52%",
    description:
      "Tucked near the royal avenues leading to Angkor Thom and Angkor Wat, this quiet garden residence surrounds fragrant lotus ponds with shaded stone galleries. Spend mornings exploring sandstone reliefs before relaxing on a lantern-lit teak terrace.",
  },
  {
    id: 6,
    name: "Lantern Pier Retreat",
    area: "Long Set Bay, Koh Rong",
    category: "Villa",
    priceUsd: 105,
    rating: "4,8",
    reviews: 128,
    photo: IMG_KOH_RONG,
    objectPosition: "76% 62%",
    description:
      "Set beside a serene wooden pier stretching into clear turquoise water on Koh Rong, this coastal hideaway offers effortless island living. Board wooden boats to neighboring coves and close the evening beside warm pier lanterns.",
  },
  {
    id: 7,
    name: "Teak Pavilion Residence",
    area: "Sala Kamreuk, Siem Reap",
    category: "Residence",
    priceUsd: 1300,
    rating: "4,8",
    reviews: 128,
    photo: IMG_SIEM_REAP_VILLA,
    objectPosition: "center 22%",
    description:
      "Framed by blossoming frangipani trees in tranquil Sala Kamreuk, this two-story Khmer heritage residence pairs gallery-grade craftsmanship with private pool serenity. Minutes from Siem Reap's artisan markets and Angkor's grand gates.",
  },
  {
    id: 8,
    name: "Mekong Sunset Deck",
    area: "Kep Coast, Kep",
    category: "Teak House",
    priceUsd: 1200,
    rating: "4,8",
    reviews: 128,
    photo: IMG_KAMPOT_RIVER,
    objectPosition: "center 72%",
    description:
      "Surrounded by coastal palms and calm inlets along southern Cambodia's Kep shoreline, this quiet timber retreat invites unhurried afternoons with fresh Kampot pepper dining and golden dusk views across the water.",
  },
];

const INTERIOR_THUMBS = [
  IMG_SIEM_REAP_VILLA,
  IMG_KAMPOT_RIVER,
  IMG_KOH_RONG_STAY,
];

const REVIEWER_AVATARS = [
  { initials: "SM", bg: "#e89f71", ring: "#f7d9c6" },
  { initials: "CK", bg: "#c97b84", ring: "#f3c7c0" },
  { initials: "DN", bg: "#8d6b7c", ring: "#e9d2d8" },
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS_MON = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function formatShortDate(d: Date): string {
  const m = MONTHS[d.getMonth()].slice(0, 3);
  return `${m} ${d.getDate()}`;
}

function formatFullDate(d: Date): string {
  const m = MONTHS[d.getMonth()].slice(0, 3);
  return `${m} ${d.getDate()}, ${d.getFullYear()}`;
}

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function stripTime(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

function formatPrice(usd: number, currency: "USD" | "KHR"): string {
  if (currency === "KHR") {
    return `៛${(usd * 4100).toLocaleString()}`;
  }
  return `$${usd.toLocaleString()}`;
}

// ---------------------------------------------------------------------------
// Inline SVG Avatar Medallion (Zero external image dependency)
// ---------------------------------------------------------------------------

function AvatarBadge({
  initials,
  bg,
  size,
  className = "",
  style,
}: {
  initials: string;
  bg: string;
  size: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={`shrink-0 rounded-full ${className}`}
      style={style}
    >
      <circle cx="20" cy="20" r="20" fill={bg} />
      <text
        x="20"
        y="24"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="13"
        fontWeight="600"
        fontFamily="Urbanist, sans-serif"
      >
        {initials}
      </text>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Pure CSS Volumetric Cloud Layers (Screen-blended, zero rectangular edges)
// ---------------------------------------------------------------------------

function VolumetricCloudLayers({
  mirrored = false,
}: {
  mirrored?: boolean;
}) {
  return (
    <div
      className="relative h-full w-full"
      style={{
        backgroundColor: "#000000",
        transform: mirrored ? "scaleX(-1)" : undefined,
      }}
    >
      {/* Broad luminous cloud base */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(48% 58% at 18% 82%, rgba(255,248,244,.88) 0%, rgba(255,240,232,.42) 48%, transparent 78%)",
            "radial-gradient(54% 62% at 50% 76%, rgba(255,252,249,.94) 0%, rgba(255,243,236,.52) 52%, transparent 80%)",
            "radial-gradient(46% 56% at 84% 80%, rgba(255,247,242,.86) 0%, rgba(255,238,229,.4) 48%, transparent 78%)",
          ].join(", "),
          filter: "blur(26px)",
        }}
      />
      {/* Billowing mid-layer puffs */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(28% 36% at 8% 72%, rgba(255,255,255,.78) 0%, transparent 72%)",
            "radial-gradient(32% 42% at 33% 64%, rgba(255,251,248,.85) 0%, transparent 74%)",
            "radial-gradient(30% 38% at 66% 66%, rgba(255,250,247,.82) 0%, transparent 72%)",
            "radial-gradient(28% 34% at 92% 74%, rgba(255,252,250,.76) 0%, transparent 72%)",
          ].join(", "),
          filter: "blur(18px)",
        }}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Custom Dot Cursor
// ---------------------------------------------------------------------------

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const isRecMode = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.location.search.includes("rec");
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        setVisible(false);
        return;
      }
      setVisible(true);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      const target = e.target as HTMLElement | null;
      const clickable = target?.closest(
        'a, button, [role="button"], [data-clickable="true"], input, select, textarea'
      );
      setHovering(Boolean(clickable));
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      setPressed(true);
    };
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const size = isRecMode
    ? pressed
      ? 62
      : hovering
        ? 58
        : 50
    : pressed
      ? 44
      : hovering
        ? 38
        : 26;

  const borderWidth = pressed ? (isRecMode ? 7 : 5) : 0;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="khmer-cursor"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        marginLeft: `${-size / 2}px`,
        marginTop: `${-size / 2}px`,
        opacity: visible ? 1 : 0,
        backgroundColor: pressed
          ? "transparent"
          : hovering
            ? "rgba(72,62,68,.35)"
            : "rgba(72,62,68,.55)",
        borderStyle: "solid",
        borderWidth: `${borderWidth}px`,
        borderColor: pressed ? "rgba(20,16,18,.9)" : "transparent",
      }}
    />
  );
}

// ---------------------------------------------------------------------------
// Property Card
// ---------------------------------------------------------------------------

interface StayCardProps {
  property: Property;
  index: number;
  isLiked: boolean;
  onToggleLike: (id: number) => void;
  onSelect: (property: Property, rect: DOMRect) => void;
  currency: "USD" | "KHR";
  skipScrollReveal?: boolean;
}

function StayCard({
  property,
  index,
  isLiked,
  onToggleLike,
  onSelect,
  currency,
  skipScrollReveal = false,
}: StayCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const photoBoxRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(skipScrollReveal);
  const [popping, setPopping] = useState(false);

  useEffect(() => {
    if (skipScrollReveal) {
      setRevealed(true);
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [skipScrollReveal]);

  const colDelay = (index % 4) * 90;

  return (
    <article
      ref={cardRef}
      data-clickable="true"
      onClick={() => {
        if (photoBoxRef.current) {
          onSelect(property, photoBoxRef.current.getBoundingClientRect());
        }
      }}
      style={{
        transitionDelay: revealed && !skipScrollReveal ? `${colDelay}ms` : "0ms",
        transitionTimingFunction: "var(--out)",
      }}
      className={`group relative transition-all duration-700 ${
        revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[40px]"
      }`}
    >
      <div
        ref={photoBoxRef}
        style={{
          aspectRatio: "203 / 268",
          borderRadius: "12px",
          boxShadow: "0 12px 30px rgba(110,60,50,.16)",
        }}
        className="relative w-full overflow-hidden bg-[#edd3c2] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-[6px] group-hover:shadow-[0_22px_44px_rgba(95,48,38,.26)]"
      >
        <img
          src={property.photo}
          alt={property.name}
          referrerPolicy="no-referrer"
          style={{ objectPosition: property.objectPosition }}
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.07]"
        />

        {/* Bottom darkening gradient */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(18,12,15,0) 40%, rgba(18,12,15,.42) 72%, rgba(18,12,15,.78) 100%)",
          }}
        />

        {/* Top-left price pill */}
        <div
          className="absolute left-3 top-3 px-2.5 py-1 text-[11.5px] font-semibold text-[#1d1a1c] tabular-nums"
          style={{
            backgroundColor: "rgba(255,255,255,.82)",
            backdropFilter: "blur(6px)",
            borderRadius: "6px",
          }}
        >
          <span>{formatPrice(property.priceUsd, currency)}</span>
          <span className="font-normal opacity-60">/night</span>
        </div>

        {/* Top-right 30px heart button */}
        <button
          type="button"
          aria-label={isLiked ? "Remove from saved" : "Save property"}
          onClick={(e) => {
            e.stopPropagation();
            setPopping(true);
            onToggleLike(property.id);
            window.setTimeout(() => setPopping(false), 360);
          }}
          className={`absolute right-3 top-3 flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-200 hover:scale-105 ${
            popping ? "heart-pop" : ""
          }`}
        >
          <Heart
            size={15}
            strokeWidth={2}
            className={
              isLiked ? "fill-[#ff4d5e] text-[#ff4d5e]" : "text-[#1d1a1c]"
            }
          />
        </button>

        {/* Bottom-left metadata */}
        <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 text-white">
          <h3 className="truncate text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-white">
            {property.name}
          </h3>
          <div className="mt-1 flex items-center gap-1 text-[12px] text-white/85">
            <MapPin size={12} strokeWidth={1.75} className="shrink-0" />
            <span className="truncate">{property.area}</span>
          </div>
          <div className="mt-1.5 flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star
                  key={s}
                  size={11}
                  className="fill-[#f7c325] text-[#f7c325]"
                />
              ))}
            </div>
            <span className="text-[11.5px] font-medium text-white/95 tabular-nums">
              {property.rating}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Main Application
// ---------------------------------------------------------------------------

export default function App() {
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== "undefined" ? window.innerWidth : 1440,
    h: typeof window !== "undefined" ? window.innerHeight : 900,
  }));

  useEffect(() => {
    const onResize = () =>
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Intro state
  const [introWordsIn, setIntroWordsIn] = useState(false);
  const [introRailIn, setIntroRailIn] = useState(false);
  const [introSearchIn, setIntroSearchIn] = useState(false);
  const [introCaptionIn, setIntroCaptionIn] = useState(false);

  useEffect(() => {
    const tSearch = window.setTimeout(() => setIntroSearchIn(true), 60);
    const tWords = window.setTimeout(() => setIntroWordsIn(true), 250);
    const tRail = window.setTimeout(() => setIntroRailIn(true), 350);
    const tCap = window.setTimeout(() => setIntroCaptionIn(true), 900);
    return () => {
      window.clearTimeout(tSearch);
      window.clearTimeout(tWords);
      window.clearTimeout(tRail);
      window.clearTimeout(tCap);
    };
  }, []);

  // Scroll state for solid nav + parallax refs
  const [navSolid, setNavSolid] = useState(false);
  const slideStackRef = useRef<HTMLDivElement | null>(null);
  const bottomCloudRef = useRef<HTMLDivElement | null>(null);
  const topCloudRef = useRef<HTMLDivElement | null>(null);
  const railParallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const syncScroll = () => {
      const y = window.scrollY || 0;
      const vh = window.innerHeight || 900;
      setNavSolid(y > vh * 0.3);

      if (slideStackRef.current) {
        slideStackRef.current.style.transform = `translate3d(0, ${y * 0.42}px, 0)`;
      }
      if (bottomCloudRef.current) {
        const s = 1 + (0.35 * y) / vh;
        bottomCloudRef.current.style.transform = `translate3d(0, ${
          -0.38 * y
        }px, 0) scale(${s})`;
      }
      if (topCloudRef.current) {
        const op = Math.min(1, Math.max(0, y / (0.45 * vh)));
        topCloudRef.current.style.opacity = String(op);
        topCloudRef.current.style.transform = `translate3d(0, ${
          -0.2 * y
        }px, 0)`;
      }
      if (railParallaxRef.current) {
        const railOp = Math.max(0, 1 - y / (0.5 * vh));
        railParallaxRef.current.style.transform = `translate3d(0, ${
          0.2 * y
        }px, 0)`;
        railParallaxRef.current.style.opacity = String(railOp);
      }
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncScroll);
    };

    syncScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // -------------------------------------------------------------------------
  // Hero Slide State & Signature Misty Wipe + Ken Burns + Pointer Parallax
  // -------------------------------------------------------------------------
  const [activeSlide, setActiveSlide] = useState(0);
  const [outgoingSlide, setOutgoingSlide] = useState<number | null>(null);
  const [isWiping, setIsWiping] = useState(false);

  const [captionSlide, setCaptionSlide] = useState(0);
  const [captionVisible, setCaptionVisible] = useState(true);

  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mistRef = useRef<HTMLDivElement | null>(null);

  const wipeRef = useRef<{
    from: number;
    to: number;
    startTime: number;
  } | null>(null);
  const liveStartRef = useRef<number>(
    typeof performance !== "undefined" ? performance.now() : 0
  );
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrRef = useRef({ x: 0, y: 0 });
  const activeSlideRef = useRef(0);
  activeSlideRef.current = activeSlide;

  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null
  );
  const [detailFadingOut, setDetailFadingOut] = useState(false);
  const selectedRef = useRef<Property | null>(null);
  selectedRef.current = selectedProperty;

  const captionTimerRef = useRef<number | null>(null);
  const autoTimerRef = useRef<number | null>(null);

  const triggerSlideChange = useCallback((nextIndex: number) => {
    if (nextIndex === activeSlideRef.current || wipeRef.current) return;
    const fromIndex = activeSlideRef.current;

    setOutgoingSlide(fromIndex);
    setActiveSlide(nextIndex);
    setIsWiping(true);

    setCaptionVisible(false);
    if (captionTimerRef.current) window.clearTimeout(captionTimerRef.current);
    captionTimerRef.current = window.setTimeout(() => {
      setCaptionSlide(nextIndex);
      requestAnimationFrame(() => {
        setCaptionVisible(true);
      });
    }, 650);

    const inSlideEl = slideRefs.current[nextIndex];
    if (inSlideEl) {
      const initMask =
        "linear-gradient(to left, rgba(0,0,0,1) -35%, rgba(0,0,0,0.6) -17.5%, rgba(0,0,0,0) 0%)";
      inSlideEl.style.maskImage = initMask;
      inSlideEl.style.webkitMaskImage = initMask;
    }

    wipeRef.current = {
      from: fromIndex,
      to: nextIndex,
      startTime: performance.now(),
    };
  }, []);

  const resetAutoAdvance = useCallback(() => {
    if (autoTimerRef.current) window.clearInterval(autoTimerRef.current);
    autoTimerRef.current = window.setInterval(() => {
      if (selectedRef.current || wipeRef.current) return;
      const next = (activeSlideRef.current + 1) % SLIDES.length;
      triggerSlideChange(next);
    }, 5200);
  }, [triggerSlideChange]);

  useEffect(() => {
    resetAutoAdvance();
    return () => {
      if (autoTimerRef.current) window.clearInterval(autoTimerRef.current);
    };
  }, [resetAutoAdvance]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const nx = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
      const ny = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
      pointerTargetRef.current = { x: -nx * 0.6, y: -ny * 0.5 };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const tick = (now: number) => {
      pointerCurrRef.current.x +=
        (pointerTargetRef.current.x - pointerCurrRef.current.x) * 0.06;
      pointerCurrRef.current.y +=
        (pointerTargetRef.current.y - pointerCurrRef.current.y) * 0.06;

      const px = pointerCurrRef.current.x;
      const py = pointerCurrRef.current.y;

      const w = wipeRef.current;
      if (w) {
        const rawT = Math.min(1, (now - w.startTime) / 1250);
        const p = easeInOutCubic(rawT);

        const solidStop = p * 135 - 35;
        const midStop = p * 135 - 17.5;
        const clearStop = p * 135;

        const mask = `linear-gradient(to left, rgba(0,0,0,1) ${solidStop}%, rgba(0,0,0,0.6) ${midStop}%, rgba(0,0,0,0) ${clearStop}%)`;

        const inSlideEl = slideRefs.current[w.to];
        if (inSlideEl) {
          inSlideEl.style.maskImage = mask;
          inSlideEl.style.webkitMaskImage = mask;
        }

        const inPhotoEl = photoRefs.current[w.to];
        if (inPhotoEl) {
          const scale = 1.12 - 0.08 * p;
          const tx = 2 * (1 - p) + px * 0.4;
          inPhotoEl.style.transform = `translate3d(${tx}%, ${
            py * 0.4
          }%, 0) scale(${scale})`;
        }

        const outPhotoEl = photoRefs.current[w.from];
        if (outPhotoEl) {
          const scale = 1.04 + 0.05 * p;
          const tx = -2 * p + px * 0.4;
          outPhotoEl.style.transform = `translate3d(${tx}%, ${
            py * 0.4
          }%, 0) scale(${scale})`;
        }

        if (mistRef.current) {
          mistRef.current.style.opacity = String(
            Math.sin(Math.PI * rawT) * 0.95
          );
          mistRef.current.style.left = `calc(${100 - midStop}% - 17vw)`;
        }

        if (rawT >= 1) {
          if (inSlideEl) {
            inSlideEl.style.maskImage = "none";
            inSlideEl.style.webkitMaskImage = "none";
          }
          if (mistRef.current) {
            mistRef.current.style.opacity = "0";
          }
          wipeRef.current = null;
          liveStartRef.current = now;
          setOutgoingSlide(null);
          setIsWiping(false);
        }
      } else {
        const elapsed = Math.min(
          12,
          Math.max(0, (now - liveStartRef.current) / 1000)
        );
        const kbScale = 1.04 + elapsed * 0.0035;
        const activePhotoEl = photoRefs.current[activeSlideRef.current];
        if (activePhotoEl) {
          activePhotoEl.style.transform = `translate3d(${px}%, ${py}%, 0) scale(${kbScale})`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // -------------------------------------------------------------------------
  // Right Rail Geometry
  // -------------------------------------------------------------------------
  const railGeo = useMemo(() => {
    const vw = viewport.w;
    const vh = Math.max(viewport.h, 680);
    const centerX = vw * 0.855;
    const startY = 74 + vh * 0.085;
    const activeSize = Math.min(190, Math.max(96, vw * 0.113));
    const inactiveSize = Math.min(92, Math.max(46, vw * 0.054));
    const gap = Math.max(8, vw * 0.009);

    let yCursor = startY;
    let activeCenterY = startY + activeSize / 2;

    const items = RAIL_THUMBNAILS.map((thumb) => {
      const isActive = thumb.slideIndex === activeSlide;
      const size = isActive ? activeSize : inactiveSize;
      const top = yCursor;
      const left = centerX - size / 2;
      if (isActive) {
        activeCenterY = top + size / 2;
      }
      yCursor += size + gap;
      return { ...thumb, isActive, size, top, left };
    });

    const innerRadius = activeSize / 2 + vw * 0.05;
    const outerRadius = activeSize / 2 + vw * 0.108;

    const connLength = Math.max(40, vw * 0.047);
    const connGap = vw * 0.008;
    const activeLeft = centerX - activeSize / 2;
    const connRight = activeLeft - connGap;
    const connLeft = connRight - connLength;

    const captionRightGap = Math.max(16, vw * 0.015);
    const captionRightPos = vw - (connLeft - captionRightGap);
    const barHeight = Math.max(84, vw * 0.065);

    return {
      centerX,
      activeCenterY,
      items,
      innerRadius,
      outerRadius,
      connLength,
      connLeft,
      captionRightPos,
      barHeight,
    };
  }, [viewport, activeSlide]);

  // -------------------------------------------------------------------------
  // Search Bar & Popovers State
  // -------------------------------------------------------------------------
  const [activeField, setActiveField] = useState<
    "location" | "checkin" | "checkout" | "visitors"
  >("checkin");
  const [openPopover, setOpenPopover] = useState<
    "calendar" | "visitors" | "location" | null
  >(null);
  const [destination, setDestination] = useState("Cambodia");
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [calMonth, setCalMonth] = useState(() => new Date(2026, 11, 1));
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [guestsTouched, setGuestsTouched] = useState(false);

  const searchBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocDown = (e: MouseEvent) => {
      if (
        searchBarRef.current &&
        !searchBarRef.current.contains(e.target as Node)
      ) {
        setOpenPopover(null);
      }
    };
    document.addEventListener("mousedown", onDocDown);
    return () => document.removeEventListener("mousedown", onDocDown);
  }, []);

  const totalGuests = adults + childrenCount;

  const calendarDays = useMemo(() => {
    const year = calMonth.getFullYear();
    const month = calMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(year, month, d));
    }
    return cells;
  }, [calMonth]);

  const handleDayClick = (day: Date) => {
    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(day);
      setCheckOut(null);
      setActiveField("checkout");
    } else {
      if (stripTime(day) < stripTime(checkIn)) {
        return;
      }
      if (isSameDay(day, checkIn)) {
        const nextDay = new Date(
          day.getFullYear(),
          day.getMonth(),
          day.getDate() + 1
        );
        setCheckOut(nextDay);
      } else {
        setCheckOut(day);
      }
      setActiveField("visitors");
      setOpenPopover("visitors");
    }
  };

  // -------------------------------------------------------------------------
  // Stays Section & Likes / Filters / Nav Popovers
  // -------------------------------------------------------------------------
  const staysSectionRef = useRef<HTMLElement | null>(null);
  const [likedIds, setLikedIds] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [stayFilter, setStayFilter] = useState<
    "All" | "Villa" | "Teak House" | "Suite" | "Residence"
  >("All");
  const [currency, setCurrency] = useState<"USD" | "KHR">("USD");
  const [navMenuOpen, setNavMenuOpen] = useState<
    "visitors" | "globe" | "account" | null
  >(null);
  const [modalKind, setModalKind] = useState<"contact" | "host" | null>(null);
  const [modalSubmitted, setModalSubmitted] = useState(false);

  const toggleLike = (id: number) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filteredProperties = useMemo(() => {
    if (stayFilter === "All") return PROPERTIES;
    return PROPERTIES.filter((p) => p.category === stayFilter);
  }, [stayFilter]);

  const scrollToStays = () => {
    staysSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // -------------------------------------------------------------------------
  // Card -> Detail Page (Shared-Element Flight)
  // -------------------------------------------------------------------------
  const [flight, setFlight] = useState<FlightState | null>(null);
  const [bookedIds, setBookedIds] = useState<number[]>([]);
  const [detailGuests, setDetailGuests] = useState(2);
  const [activeGalleryPhoto, setActiveGalleryPhoto] = useState<string | null>(
    null
  );
  const [ratingOpen, setRatingOpen] = useState(false);
  const [userRating, setUserRating] = useState<number | null>(null);

  const detailContainerRef = useRef<HTMLDivElement | null>(null);
  const detailMainPhotoRef = useRef<HTMLDivElement | null>(null);

  const openPropertyDetail = useCallback(
    (property: Property, startRect: DOMRect) => {
      setDetailFadingOut(false);
      setActiveGalleryPhoto(null);
      setRatingOpen(false);
      setUserRating(null);
      setDetailGuests(guestsTouched ? totalGuests : 2);
      setSelectedProperty(property);
      setFlight({
        property,
        startRect: {
          top: startRect.top,
          left: startRect.left,
          width: startRect.width,
          height: startRect.height,
        },
        endRect: null,
        moving: false,
        landed: false,
      });
    },
    [guestsTouched, totalGuests]
  );

  useEffect(() => {
    if (!flight || flight.moving || flight.landed) return;

    const raf1 = requestAnimationFrame(() => {
      if (detailContainerRef.current) {
        detailContainerRef.current.scrollTop = 0;
      }
      const targetEl = detailMainPhotoRef.current;
      if (!targetEl) return;
      const targetRect = targetEl.getBoundingClientRect();

      setFlight((prev) =>
        prev
          ? {
              ...prev,
              endRect: {
                top: targetRect.top,
                left: targetRect.left,
                width: targetRect.width,
                height: targetRect.height,
              },
              moving: false,
            }
          : null
      );

      requestAnimationFrame(() => {
        setFlight((prev) => (prev ? { ...prev, moving: true } : null));
      });
    });

    const landTimer = window.setTimeout(() => {
      setFlight((prev) => (prev ? { ...prev, landed: true } : null));
    }, 920);

    return () => {
      cancelAnimationFrame(raf1);
      window.clearTimeout(landTimer);
    };
  }, [flight?.property.id]);

  useEffect(() => {
    if (selectedProperty) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProperty]);

  const closePropertyDetail = useCallback(() => {
    if (!selectedProperty) return;
    setDetailFadingOut(true);
    setFlight(null);
    window.setTimeout(() => {
      setSelectedProperty(null);
      setDetailFadingOut(false);
    }, 450);
  }, [selectedProperty]);

  const goHome = () => {
    setNavMenuOpen(null);
    if (selectedProperty) {
      closePropertyDetail();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const similarProperties = useMemo(() => {
    if (!selectedProperty) return [];
    return PROPERTIES.filter((p) => p.id !== selectedProperty.id).slice(0, 4);
  }, [selectedProperty]);

  const isNavSolid = navSolid || Boolean(selectedProperty);
  const currentCaption = SLIDES[captionSlide];
  const isMobile = viewport.w <= 640;

  const detailCheckInText = checkIn ? formatShortDate(checkIn) : "Dec 22";
  const detailCheckOutText = checkOut
    ? formatFullDate(checkOut)
    : "Dec 27, 2026";

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden selection:bg-[#f39419]/25">
      <CustomCursor />

      {/* =================================================================== */}
      {/* NAVIGATION BAR                                                      */}
      {/* =================================================================== */}
      <header
        style={{
          height: "74px",
          paddingLeft: "clamp(20px, 9.5vw, 170px)",
          paddingRight: "clamp(20px, 9.5vw, 170px)",
          backgroundColor: isNavSolid
            ? "rgba(247,217,198,.86)"
            : "transparent",
          backdropFilter: isNavSolid ? "blur(14px)" : "none",
          WebkitBackdropFilter: isNavSolid ? "blur(14px)" : "none",
          color: isNavSolid ? "#1d1a1c" : "rgba(255,255,255,.92)",
          borderBottom: isNavSolid
            ? "1px solid rgba(29,26,28,.08)"
            : "1px solid rgba(255,255,255,.28)",
          transition:
            "background-color .5s ease, color .5s ease, border-color .5s ease",
        }}
        className="fixed inset-x-0 top-0 z-[60] flex items-center justify-between"
      >
        {/* Left side: Logo + divider + Visitors */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={goHome}
            className="whitespace-nowrap shrink-0 text-[26px] font-light tracking-[-0.02em] focus:outline-none"
          >
            Khmer Travel
          </button>

          <div
            aria-hidden="true"
            className="hidden sm:block shrink-0"
            style={{
              width: "1px",
              height: "42px",
              marginLeft: "28px",
              marginRight: "28px",
              backgroundColor: "currentColor",
              opacity: 0.45,
            }}
          />

          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() =>
                setNavMenuOpen((v) => (v === "visitors" ? null : "visitors"))
              }
              className="flex items-center gap-1 whitespace-nowrap shrink-0 text-[12.5px] font-normal opacity-90 hover:opacity-100"
            >
              <span>Visitors</span>
              <ChevronDown size={12} strokeWidth={1.75} />
            </button>

            {navMenuOpen === "visitors" && (
              <div className="popover-drop absolute left-0 top-10 z-50 w-56 rounded-2xl bg-white p-3.5 text-[#1d1a1c] shadow-[0_18px_48px_rgba(75,40,35,.22)]">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a7f83]">
                  Traveller Mode
                </p>
                <div className="mt-2 space-y-1 text-[13.5px]">
                  <button
                    type="button"
                    onClick={() => {
                      setNavMenuOpen(null);
                      if (selectedProperty) closePropertyDetail();
                      window.setTimeout(() => {
                        setOpenPopover("visitors");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }, 120);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#fdf0e7]"
                  >
                    <span>Group size</span>
                    <span className="font-medium text-[#5c5156]">
                      {totalGuests} guests
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNavMenuOpen(null);
                      if (selectedProperty) closePropertyDetail();
                      window.setTimeout(scrollToStays, 120);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#fdf0e7]"
                  >
                    <span>Saved stays</span>
                    <span className="font-medium text-[#f39419]">
                      {likedIds.length}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center links (hidden <= 1000px) */}
        <nav className="hidden min-[1001px]:flex items-center gap-[44px] text-[14.5px] font-normal">
          <button
            type="button"
            onClick={() => {
              if (selectedProperty) closePropertyDetail();
              window.setTimeout(scrollToStays, selectedProperty ? 380 : 0);
            }}
            className="nav-wipe-link whitespace-nowrap shrink-0"
          >
            Apartments
          </button>
          <button
            type="button"
            onClick={() => {
              if (selectedProperty) closePropertyDetail();
              window.scrollTo({ top: 0, behavior: "smooth" });
              window.setTimeout(() => {
                triggerSlideChange(2);
                resetAutoAdvance();
              }, 240);
            }}
            className="nav-wipe-link whitespace-nowrap shrink-0"
          >
            Where to go
          </button>
          <button
            type="button"
            onClick={() => {
              setModalSubmitted(false);
              setModalKind("contact");
            }}
            className="nav-wipe-link whitespace-nowrap shrink-0"
          >
            Contact Us
          </button>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => {
              setModalSubmitted(false);
              setModalKind("host");
            }}
            className="hidden min-[1001px]:inline-block whitespace-nowrap shrink-0 text-[14px] font-normal opacity-95 hover:opacity-100"
          >
            Become a host
          </button>

          {/* Thin-line globe */}
          <div className="relative">
            <button
              type="button"
              aria-label="Currency and language"
              onClick={() =>
                setNavMenuOpen((v) => (v === "globe" ? null : "globe"))
              }
              className="flex h-8 w-8 items-center justify-center rounded-full transition-opacity hover:opacity-75"
            >
              <Globe size={18} strokeWidth={1.45} />
            </button>

            {navMenuOpen === "globe" && (
              <div className="popover-drop absolute right-0 top-11 z-50 w-48 rounded-2xl bg-white p-2 text-[#1d1a1c] shadow-[0_18px_48px_rgba(75,40,35,.22)]">
                <button
                  type="button"
                  onClick={() => {
                    setCurrency("USD");
                    setNavMenuOpen(null);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-[13px] ${
                    currency === "USD"
                      ? "bg-[#f7d9c6]/60 font-semibold"
                      : "hover:bg-[#fdf0e7]"
                  }`}
                >
                  <span>English (USD)</span>
                  <span>$</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrency("KHR");
                    setNavMenuOpen(null);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-[13px] ${
                    currency === "KHR"
                      ? "bg-[#f7d9c6]/60 font-semibold"
                      : "hover:bg-[#fdf0e7]"
                  }`}
                >
                  <span>Cambodia (KHR)</span>
                  <span>៛</span>
                </button>
              </div>
            )}
          </div>

          {/* Pill button: 1.5px border, 9px radius, hamburger + 22px filled circle with user silhouette */}
          <div className="relative">
            <button
              type="button"
              aria-label="Account menu"
              onClick={() =>
                setNavMenuOpen((v) => (v === "account" ? null : "account"))
              }
              style={{
                borderWidth: "1.5px",
                borderStyle: "solid",
                borderColor: "currentColor",
                borderRadius: "9px",
              }}
              className="flex items-center gap-2 px-2.5 py-1.5 transition-opacity hover:opacity-85"
            >
              <Menu size={15} strokeWidth={1.75} />
              <span
                style={{ backgroundColor: "currentColor" }}
                className="flex h-[22px] w-[22px] items-center justify-center rounded-full"
              >
                <User
                  size={13}
                  strokeWidth={2}
                  style={{
                    color: isNavSolid ? "#f7d9c6" : "#4b3b43",
                    fill: isNavSolid ? "#f7d9c6" : "#4b3b43",
                  }}
                />
              </span>
            </button>

            {navMenuOpen === "account" && (
              <div className="popover-drop absolute right-0 top-12 z-50 w-56 rounded-2xl bg-white p-2.5 text-[#1d1a1c] shadow-[0_18px_48px_rgba(75,40,35,.22)]">
                <div className="border-b border-[#1d1a1c]/10 px-3 py-2">
                  <p className="text-[13px] font-semibold">Cambodia Guest</p>
                  <p className="text-[11.5px] text-[#8a7f83]">
                    {bookedIds.length} booked · {likedIds.length} saved
                  </p>
                </div>
                <div className="mt-1 space-y-0.5 text-[13.5px]">
                  <button
                    type="button"
                    onClick={() => {
                      setNavMenuOpen(null);
                      if (selectedProperty) closePropertyDetail();
                      window.setTimeout(scrollToStays, 150);
                    }}
                    className="block w-full rounded-xl px-3 py-2 text-left hover:bg-[#fdf0e7]"
                  >
                    Explore Apartments
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNavMenuOpen(null);
                      setModalSubmitted(false);
                      setModalKind("host");
                    }}
                    className="block w-full rounded-xl px-3 py-2 text-left hover:bg-[#fdf0e7]"
                  >
                    Become a host
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNavMenuOpen(null);
                      setModalSubmitted(false);
                      setModalKind("contact");
                    }}
                    className="block w-full rounded-xl px-3 py-2 text-left hover:bg-[#fdf0e7]"
                  >
                    Concierge Contact
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* =================================================================== */}
      {/* HERO SECTION (100vh, min-height 680px)                              */}
      {/* =================================================================== */}
      <section
        aria-label="Welcome to Cambodia"
        className="relative h-screen min-h-[680px] w-full overflow-hidden"
      >
        {/* Parallax Slide Stack */}
        <div
          ref={slideStackRef}
          className="absolute inset-0 will-change-transform"
        >
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            const isOut = idx === outgoingSlide;
            const zIndex = isActive ? 3 : isOut ? 2 : 1;
            const visible = isActive || isOut;

            return (
              <div
                key={slide.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                style={{
                  zIndex,
                  opacity: visible ? 1 : 0,
                  pointerEvents: isActive ? "auto" : "none",
                }}
                className="absolute inset-0 overflow-hidden"
              >
                <div
                  ref={(el) => {
                    photoRefs.current[idx] = el;
                  }}
                  style={{
                    position: "absolute",
                    inset: "-3%",
                    backgroundImage: `url("${slide.photo}")`,
                    backgroundSize: "cover",
                    backgroundPosition: slide.photoPosition,
                    transform: "scale(1.04)",
                    willChange: "transform",
                  }}
                />

                {/* Top tint for mauve band behind nav */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(84,64,74,.42) 0%, rgba(84,64,74,.08) 26%, transparent 46%)",
                  }}
                />

                {/* Giant Title inside the slide so the wipe reveals title + photo together */}
                <h1
                  className="hero-title-wrap pointer-events-none absolute select-none font-bold uppercase"
                  style={{
                    fontSize: slide.isExploreLayout ? "9.6vw" : "8.25vw",
                    left: slide.isExploreLayout ? "7vw" : "2.6vw",
                    top: slide.isExploreLayout
                      ? "calc(74px + 5vh)"
                      : "calc(74px + 3.2vh)",
                    lineHeight: slide.isExploreLayout ? 0.95 : 0.9,
                    whiteSpace: "nowrap",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {slide.titleLines.map((line, lineIdx) => {
                    const words = line.split(" ");
                    return (
                      <span key={lineIdx} className="block">
                        {words.map((word, wIdx) => {
                          const globalWordIndex = lineIdx * 3 + wIdx;
                          return (
                            <span
                              key={`${lineIdx}-${wIdx}`}
                              className="mr-[0.26em] inline-block overflow-hidden align-top last:mr-0"
                            >
                              <span
                                className="hero-word-text"
                                style={{
                                  transform: introWordsIn
                                    ? "translateY(0)"
                                    : "translateY(105%)",
                                  transition: `transform 1.15s var(--out) ${
                                    globalWordIndex * 90
                                  }ms`,
                                }}
                              >
                                {word}
                              </span>
                            </span>
                          );
                        })}
                      </span>
                    );
                  })}
                </h1>
              </div>
            );
          })}

          {/* Mist band riding along the wipe edge */}
          <div
            ref={mistRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 top-0 z-[4]"
            style={{
              width: "34vw",
              opacity: isWiping ? 0.5 : 0,
              background:
                "radial-gradient(ellipse at center, rgba(255,236,226,.75) 0%, rgba(255,236,226,.35) 45%, transparent 74%)",
              filter: "blur(10px)",
              willChange: "left, opacity",
            }}
          />
        </div>

        {/* ================================================================= */}
        {/* VOLUMETRIC DRIFTING CLOUDS (PURE CSS SCREEN-BLENDED + MASKED)     */}
        {/* ================================================================= */}

        {/* Top cloud layer: flipped vertically, -30% to 50% height, fades in on scroll */}
        <div
          ref={topCloudRef}
          aria-hidden="true"
          className="pointer-events-none absolute z-[7]"
          style={{
            left: "-4%",
            right: "-4%",
            top: "-30%",
            height: "80%",
            opacity: 0,
            mixBlendMode: "screen",
            willChange: "transform, opacity",
            WebkitMaskImage:
              "linear-gradient(to top, transparent 0%, black 40%)",
            maskImage: "linear-gradient(to top, transparent 0%, black 40%)",
          }}
        >
          <div
            className="h-full w-full"
            style={{
              transform: "scaleY(-1)",
            }}
          >
            <VolumetricCloudLayers />
          </div>
        </div>

        {/* Bottom cloud bank: left/right -4%, bottom -6%, 78% hero height, z-index 7 */}
        <div
          ref={bottomCloudRef}
          aria-hidden="true"
          className="pointer-events-none absolute z-[7]"
          style={{
            left: "-4%",
            right: "-4%",
            bottom: "-6%",
            height: "78%",
            mixBlendMode: "screen",
            willChange: "transform",
          }}
        >
          <div
            className="cloud-back-drift absolute inset-0"
            style={{
              opacity: 0.85,
              mixBlendMode: "screen",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 38%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 38%)",
            }}
          >
            <VolumetricCloudLayers mirrored />
          </div>
          <div
            className="cloud-front-drift absolute inset-0"
            style={{
              mixBlendMode: "screen",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 38%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 38%)",
            }}
          >
            <VolumetricCloudLayers />
          </div>
        </div>

        {/* Bottom fade into solid #f7d9c6 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[8] h-[46%]"
          style={{
            background:
              "linear-gradient(180deg, rgba(247,217,198,0) 0%, rgba(247,217,198,.45) 45%, rgba(247,217,198,.92) 82%, #f7d9c6 100%)",
          }}
        />

        {/* ================================================================= */}
        {/* RIGHT RAIL: THUMBNAILS ON CONCENTRIC RINGS + CAPTION              */}
        {/* ================================================================= */}
        <div
          ref={railParallaxRef}
          className="pointer-events-none absolute inset-0 z-[10]"
          style={{ willChange: "transform, opacity" }}
        >
          {/* Concentric Rings */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: `${railGeo.activeCenterY - railGeo.innerRadius}px`,
              left: `${railGeo.centerX - railGeo.innerRadius}px`,
              width: `${railGeo.innerRadius * 2}px`,
              height: `${railGeo.innerRadius * 2}px`,
              borderRadius: "9999px",
              border: "1.6px solid rgba(255,255,255,.5)",
              opacity: introRailIn ? 1 : 0,
              transition:
                "top .9s var(--ease), left .9s var(--ease), width .9s var(--ease), height .9s var(--ease), opacity .9s ease",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: `${railGeo.activeCenterY - railGeo.outerRadius}px`,
              left: `${railGeo.centerX - railGeo.outerRadius}px`,
              width: `${railGeo.outerRadius * 2}px`,
              height: `${railGeo.outerRadius * 2}px`,
              borderRadius: "9999px",
              border: "1.6px solid rgba(255,255,255,.5)",
              opacity: introRailIn ? 1 : 0,
              transition:
                "top .9s var(--ease), left .9s var(--ease), width .9s var(--ease), height .9s var(--ease), opacity 1.1s ease",
            }}
          />

          {/* Thumbnails */}
          {railGeo.items.map((item, idx) => (
            <button
              key={item.slideIndex}
              type="button"
              aria-label={`View ${item.label}`}
              onClick={() => {
                triggerSlideChange(item.slideIndex);
                resetAutoAdvance();
              }}
              style={{
                position: "absolute",
                top: `${item.top}px`,
                left: `${item.left}px`,
                width: `${item.size}px`,
                height: `${item.size}px`,
                borderRadius: "9999px",
                border: "3px solid rgba(255,255,255,.92)",
                boxShadow: "0 10px 26px rgba(60,30,30,.28)",
                transform: introRailIn ? "scale(1)" : "scale(0)",
                transition: `top .9s var(--ease), left .9s var(--ease), width .9s var(--ease), height .9s var(--ease), transform .75s var(--out) ${
                  introRailIn ? idx * 140 : 0
                }ms, box-shadow .3s ease`,
                pointerEvents: "auto",
              }}
              className="group focus:outline-none hover:!scale-[1.07] hover:!shadow-[0_16px_36px_rgba(40,18,18,.38)]"
            >
              {item.isActive && (
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: "-12px",
                    borderRadius: "9999px",
                    border: "1.5px solid rgba(255,255,255,.55)",
                    pointerEvents: "none",
                  }}
                />
              )}
              <img
                src={item.image}
                alt={item.label}
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-full object-cover"
              />
            </button>
          ))}

          {/* Connector Line (hidden <= 640px) */}
          {!isMobile && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: `${railGeo.activeCenterY - 1.5}px`,
                left: `${railGeo.connLeft}px`,
                width: `${railGeo.connLength}px`,
                height: "3px",
                borderRadius: "3px",
                backgroundColor: "rgba(255,255,255,.92)",
                transformOrigin: "right center",
                transform:
                  introCaptionIn && captionVisible ? "scaleX(1)" : "scaleX(0)",
                transition:
                  "top .9s var(--ease), left .9s var(--ease), width .9s var(--ease), transform .45s var(--ease)",
              }}
            />
          )}

          {/* Caption Block (hidden <= 640px) */}
          {!isMobile && (
            <div
              style={{
                position: "absolute",
                top: `${railGeo.activeCenterY}px`,
                right: `${railGeo.captionRightPos}px`,
                transform: "translateY(-50%)",
                transition: "top .9s var(--ease), right .9s var(--ease)",
              }}
              className="flex items-center gap-4"
            >
              <div
                aria-hidden="true"
                style={{
                  width: "3px",
                  height: `${railGeo.barHeight}px`,
                  borderRadius: "3px",
                  backgroundColor: "rgba(255,255,255,.95)",
                  transformOrigin: "top center",
                  transform:
                    introCaptionIn && captionVisible
                      ? "scaleY(1)"
                      : "scaleY(0)",
                  transition: "transform .6s var(--out)",
                }}
              />

              <div
                style={{
                  clipPath:
                    introCaptionIn && captionVisible
                      ? "inset(0 0% 0 0)"
                      : "inset(0 100% 0 0)",
                  transition: "clip-path .9s var(--out)",
                }}
              >
                <h2
                  className="font-light text-white"
                  style={{
                    fontSize: "clamp(26px, 2.75vw, 40px)",
                    lineHeight: 1.08,
                    textShadow: "0 4px 20px rgba(45,22,28,.35)",
                  }}
                >
                  {currentCaption.captionTitle}
                </h2>
                <p
                  className="mt-2 max-w-[250px] text-white/88"
                  style={{
                    fontSize: "clamp(12px, 1vw, 14.5px)",
                    lineHeight: 1.45,
                    textShadow: "0 2px 12px rgba(45,22,28,.3)",
                  }}
                >
                  {currentCaption.captionDesc}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ================================================================= */}
        {/* SEARCH BAR                                                        */}
        {/* ================================================================= */}
        <div
          ref={searchBarRef}
          style={{
            position: "absolute",
            left: "50%",
            bottom: isMobile ? "16vh" : "calc(20vh + 2px)",
            width: "min(900px, calc(100% - 40px))",
            minHeight: isMobile ? "auto" : "90px",
            borderRadius: "26px",
            backgroundColor: "rgba(255,255,255,.93)",
            boxShadow: "0 18px 60px rgba(120,70,60,.16)",
            backdropFilter: "blur(8px)",
            zIndex: 15,
            transform: introSearchIn
              ? "translate(-50%, 0)"
              : "translate(-50%, 30px)",
            opacity: introSearchIn ? 1 : 0,
            transition: "transform 1s var(--out), opacity 1s var(--out)",
          }}
          className={
            isMobile ? "p-3" : "flex items-center justify-between px-3 py-2"
          }
        >
          <div
            className={
              isMobile
                ? "grid grid-cols-2 gap-1.5"
                : "flex flex-1 items-center gap-1"
            }
          >
            {/* 1. Location */}
            <button
              type="button"
              onMouseEnter={() => setActiveField("location")}
              onClick={() => {
                setActiveField("location");
                setOpenPopover((v) => (v === "location" ? null : "location"));
              }}
              style={{
                flex: isMobile ? undefined : 1.35,
                height: isMobile ? "62px" : "72px",
                borderRadius: "14px",
                backgroundColor:
                  activeField === "location" || openPopover === "location"
                    ? "#ffffff"
                    : "transparent",
                boxShadow:
                  activeField === "location" || openPopover === "location"
                    ? "0 8px 24px rgba(120,80,70,.14)"
                    : "none",
              }}
              className="flex items-start gap-2.5 px-4 py-2.5 text-left transition-all duration-200"
            >
              <MapPin
                size={16}
                strokeWidth={1.5}
                className="mt-1.5 shrink-0 text-[#5c5156]"
              />
              <div className="min-w-0">
                <div className="truncate text-[18px] sm:text-[21px] font-medium leading-tight text-[#1d1a1c]">
                  {destination}
                </div>
                <div className="truncate text-[12px] sm:text-[13px] text-[#8a7f83]">
                  Choose the destination
                </div>
              </div>
            </button>

            {/* 2. Check in */}
            <button
              type="button"
              onMouseEnter={() => setActiveField("checkin")}
              onClick={() => {
                setActiveField("checkin");
                setOpenPopover("calendar");
              }}
              style={{
                flex: isMobile ? undefined : 1,
                height: isMobile ? "62px" : "72px",
                borderRadius: "14px",
                backgroundColor:
                  activeField === "checkin" || openPopover === "calendar"
                    ? "#ffffff"
                    : "transparent",
                boxShadow:
                  activeField === "checkin" || openPopover === "calendar"
                    ? "0 8px 24px rgba(120,80,70,.14)"
                    : "none",
              }}
              className="flex items-start gap-2.5 px-4 py-2.5 text-left transition-all duration-200"
            >
              <Calendar
                size={16}
                strokeWidth={1.5}
                className="mt-1.5 shrink-0 text-[#5c5156]"
              />
              <div className="min-w-0">
                <div className="truncate text-[18px] sm:text-[21px] font-medium leading-tight text-[#1d1a1c]">
                  Check in
                </div>
                <div className="truncate text-[12px] sm:text-[13px] text-[#8a7f83]">
                  {checkIn ? formatShortDate(checkIn) : "Add date"}
                </div>
              </div>
            </button>

            {/* 3. Check out */}
            <button
              type="button"
              onMouseEnter={() => setActiveField("checkout")}
              onClick={() => {
                setActiveField("checkout");
                setOpenPopover("calendar");
              }}
              style={{
                flex: isMobile ? undefined : 1,
                height: isMobile ? "62px" : "72px",
                borderRadius: "14px",
                backgroundColor:
                  activeField === "checkout" ? "#ffffff" : "transparent",
                boxShadow:
                  activeField === "checkout"
                    ? "0 8px 24px rgba(120,80,70,.14)"
                    : "none",
              }}
              className="flex items-start gap-2.5 px-4 py-2.5 text-left transition-all duration-200"
            >
              <Calendar
                size={16}
                strokeWidth={1.5}
                className="mt-1.5 shrink-0 text-[#5c5156]"
              />
              <div className="min-w-0">
                <div className="truncate text-[18px] sm:text-[21px] font-medium leading-tight text-[#1d1a1c]">
                  Check out
                </div>
                <div className="truncate text-[12px] sm:text-[13px] text-[#8a7f83]">
                  {checkOut ? formatShortDate(checkOut) : "Add date"}
                </div>
              </div>
            </button>

            {/* 4. Visitors */}
            <button
              type="button"
              onMouseEnter={() => setActiveField("visitors")}
              onClick={() => {
                setActiveField("visitors");
                setOpenPopover((v) => (v === "visitors" ? null : "visitors"));
              }}
              style={{
                flex: isMobile ? undefined : 1,
                height: isMobile ? "62px" : "72px",
                borderRadius: "14px",
                backgroundColor:
                  activeField === "visitors" || openPopover === "visitors"
                    ? "#ffffff"
                    : "transparent",
                boxShadow:
                  activeField === "visitors" || openPopover === "visitors"
                    ? "0 8px 24px rgba(120,80,70,.14)"
                    : "none",
              }}
              className="flex items-start gap-2.5 px-4 py-2.5 text-left transition-all duration-200"
            >
              <Users
                size={16}
                strokeWidth={1.5}
                className="mt-1.5 shrink-0 text-[#5c5156]"
              />
              <div className="min-w-0">
                <div className="truncate text-[18px] sm:text-[21px] font-medium leading-tight text-[#1d1a1c]">
                  Visitors
                </div>
                <div className="truncate text-[12px] sm:text-[13px] text-[#8a7f83]">
                  {guestsTouched
                    ? `${totalGuests} ${totalGuests === 1 ? "guest" : "guests"}`
                    : "Add guests"}
                </div>
              </div>
            </button>
          </div>

          {/* Send button */}
          <button
            type="button"
            aria-label="Search stays"
            onClick={() => {
              setOpenPopover(null);
              scrollToStays();
            }}
            className={
              isMobile
                ? "mt-2 flex h-11 w-full items-center justify-center rounded-[11px] bg-[#1d1a1c] text-white transition-transform duration-200 active:scale-[0.98]"
                : "ml-2 mr-3 flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[11px] bg-[#1d1a1c] text-white transition-transform duration-200 hover:scale-110 hover:-rotate-[8deg]"
            }
          >
            <Send size={16} strokeWidth={1.75} />
          </button>

          {/* --------------------------------------------------------------- */}
          {/* POPOVERS                                                        */}
          {/* --------------------------------------------------------------- */}

          {/* Location Popover */}
          {openPopover === "location" && (
            <div className="popover-drop absolute left-3 top-[calc(100%+12px)] z-30 w-[260px] rounded-[18px] bg-white p-3 shadow-[0_24px_60px_rgba(80,45,40,.2)]">
              <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8a7f83]">
                Cambodia Regions
              </p>
              {[
                "Cambodia",
                "Siem Reap",
                "Phnom Penh Riverfront",
                "Koh Rong",
                "Kampot & Kep",
              ].map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    setDestination(loc);
                    setActiveField("checkin");
                    setOpenPopover("calendar");
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13.5px] transition-colors ${
                    destination === loc
                      ? "bg-[#f7d9c6]/60 font-semibold text-[#1d1a1c]"
                      : "text-[#5c5156] hover:bg-[#fdf0e7]"
                  }`}
                >
                  <MapPin size={14} className="shrink-0 text-[#f39419]" />
                  <span>{loc}</span>
                </button>
              ))}
            </div>
          )}

          {/* Calendar Popover */}
          {openPopover === "calendar" && (
            <div
              className="popover-drop absolute top-[calc(100%+12px)] z-30 rounded-[18px] bg-white p-5 shadow-[0_24px_64px_rgba(80,45,40,.22)]"
              style={{
                left: isMobile ? "50%" : "29%",
                transform: isMobile ? "translateX(-50%)" : undefined,
                width: "294px",
              }}
            >
              <div className="mb-3 flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() =>
                    setCalMonth(
                      new Date(calMonth.getFullYear(), calMonth.getMonth() - 1, 1)
                    )
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#1d1a1c] hover:bg-[#fdf0e7]"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-[14.5px] font-semibold text-[#1d1a1c]">
                  {MONTHS[calMonth.getMonth()]} {calMonth.getFullYear()}
                </span>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() =>
                    setCalMonth(
                      new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 1)
                    )
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#1d1a1c] hover:bg-[#fdf0e7]"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="mb-1 grid grid-cols-7 gap-0.5 text-center">
                {WEEKDAYS_MON.map((w) => (
                  <div
                    key={w}
                    className="flex h-7 w-[34px] items-center justify-center text-[11.5px] font-medium text-[#8a7f83]"
                  >
                    {w}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-y-1">
                {calendarDays.map((day, idx) => {
                  if (!day) {
                    return <div key={`empty-${idx}`} className="h-[34px] w-[34px]" />;
                  }
                  const isStart = isSameDay(day, checkIn);
                  const isEnd = isSameDay(day, checkOut);
                  const inBand =
                    checkIn &&
                    checkOut &&
                    stripTime(day) > stripTime(checkIn) &&
                    stripTime(day) < stripTime(checkOut);
                  const isDisabled =
                    Boolean(checkIn && !checkOut) &&
                    stripTime(day) < stripTime(checkIn!);

                  return (
                    <button
                      key={day.toISOString()}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleDayClick(day)}
                      style={{
                        width: "34px",
                        height: "34px",
                      }}
                      className={`flex items-center justify-center text-[13px] tabular-nums transition-colors ${
                        isStart || isEnd
                          ? "rounded-[9px] bg-[#1d1a1c] font-semibold text-white"
                          : inBand
                            ? "bg-[#fbe7da] font-medium text-[#1d1a1c]"
                            : isDisabled
                              ? "text-[#8a7f83]/40"
                              : "rounded-[9px] text-[#1d1a1c] hover:bg-[#f7d9c6]/60"
                      }`}
                    >
                      {day.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Visitors Popover */}
          {openPopover === "visitors" && (
            <div className="popover-drop absolute right-3 top-[calc(100%+12px)] z-30 w-[276px] rounded-[18px] bg-white p-5 shadow-[0_24px_64px_rgba(80,45,40,.22)]">
              <div className="flex items-center justify-between border-b border-[#1d1a1c]/10 pb-3.5">
                <div>
                  <div className="text-[14.5px] font-semibold text-[#1d1a1c]">
                    Adults
                  </div>
                  <div className="text-[12px] text-[#8a7f83]">Ages 13+</div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease adults"
                    onClick={() => {
                      setAdults((a) => Math.max(1, a - 1));
                      setGuestsTouched(true);
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1d1a1c]/20 text-[#1d1a1c] hover:border-[#1d1a1c]"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="w-4 text-center text-[14px] font-semibold tabular-nums">
                    {adults}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase adults"
                    onClick={() => {
                      setAdults((a) => Math.min(10, a + 1));
                      setGuestsTouched(true);
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1d1a1c]/20 text-[#1d1a1c] hover:border-[#1d1a1c]"
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3.5">
                <div>
                  <div className="text-[14.5px] font-semibold text-[#1d1a1c]">
                    Children
                  </div>
                  <div className="text-[12px] text-[#8a7f83]">Ages 2–12</div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease children"
                    onClick={() => {
                      setChildrenCount((c) => Math.max(0, c - 1));
                      setGuestsTouched(true);
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1d1a1c]/20 text-[#1d1a1c] hover:border-[#1d1a1c]"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="w-4 text-center text-[14px] font-semibold tabular-nums">
                    {childrenCount}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase children"
                    onClick={() => {
                      setChildrenCount((c) => Math.min(8, c + 1));
                      setGuestsTouched(true);
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1d1a1c]/20 text-[#1d1a1c] hover:border-[#1d1a1c]"
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =================================================================== */}
      {/* "RECOMENDED PLACES TO STAY" SECTION                                 */}
      {/* =================================================================== */}
      <section
        id="stays-section"
        ref={staysSectionRef}
        style={{
          marginTop: isMobile ? "-8vh" : "-17vh",
          paddingLeft: "clamp(20px, 9.5vw, 170px)",
          paddingRight: "clamp(20px, 9.5vw, 170px)",
        }}
        className="relative z-[12] pb-24"
      >
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <h2
            className="font-display font-normal text-[#1d1a1c]"
            style={{ fontSize: "clamp(26px, 2.45vw, 36px)" }}
          >
            Recomended Places to Stay
          </h2>

          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            style={{
              border: "1.4px solid #1d1a1c",
              borderRadius: "20px",
            }}
            className="px-6 py-2 text-[13.5px] font-medium text-[#1d1a1c] transition-colors duration-200 hover:bg-[#1d1a1c] hover:text-white"
          >
            {showFilters ? "Show All" : "See All"}
          </button>
        </div>

        {showFilters && (
          <div className="mb-7 flex flex-wrap items-center gap-2">
            {(["All", "Villa", "Teak House", "Suite", "Residence"] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setStayFilter(cat)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                    stayFilter === cat
                      ? "bg-[#1d1a1c] text-white"
                      : "bg-white/75 text-[#5c5156] hover:bg-white"
                  }`}
                >
                  {cat === "All" ? "All Cambodia Stays" : cat}
                </button>
              )
            )}
          </div>
        )}

        <div
          className="grid grid-cols-2 min-[1001px]:grid-cols-4"
          style={{ gap: "clamp(14px, 2.2vw, 30px)" }}
        >
          {filteredProperties.map((prop, idx) => (
            <StayCard
              key={prop.id}
              property={prop}
              index={idx}
              isLiked={likedIds.includes(prop.id)}
              onToggleLike={toggleLike}
              onSelect={openPropertyDetail}
              currency={currency}
            />
          ))}
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#1d1a1c]/10 pt-7 text-[13px] text-[#5c5156]">
          <span className="font-light tracking-tight text-[#1d1a1c]">
            Khmer Travel · Cambodia
          </span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => {
                setModalSubmitted(false);
                setModalKind("host");
              }}
              className="hover:text-[#1d1a1c]"
            >
              Become a host
            </button>
            <button
              type="button"
              onClick={() => {
                setModalSubmitted(false);
                setModalKind("contact");
              }}
              className="hover:text-[#1d1a1c]"
            >
              Contact Us
            </button>
          </div>
        </footer>
      </section>

      {/* =================================================================== */}
      {/* DETAIL PAGE OVERLAY + SHARED-ELEMENT FLIGHT                         */}
      {/* =================================================================== */}
      {selectedProperty && (
        <div
          ref={detailContainerRef}
          style={{
            opacity: detailFadingOut ? 0 : 1,
            transition: "opacity .55s ease",
          }}
          className="fixed inset-0 z-[45] overflow-y-auto bg-white"
        >
          {/* 290px tall peach band at top */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[290px] bg-[#f7d9c6]"
          />

          <div
            className="relative z-10 pb-20 pt-[100px]"
            style={{
              paddingLeft: "clamp(20px, 9.5vw, 170px)",
              paddingRight: "clamp(20px, 9.5vw, 170px)",
            }}
          >
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="detail-stagger mb-7 flex flex-wrap items-center gap-2 text-[12.5px] text-[#1d1a1c]"
              style={{ animationDelay: "250ms" }}
            >
              <button
                type="button"
                onClick={closePropertyDetail}
                className="font-medium hover:underline"
              >
                Home
              </button>
              <span aria-hidden="true">›</span>
              <span className="text-[#5c5156]">Type of places to stay</span>
              <span aria-hidden="true">›</span>
              <span className="text-[#5c5156]">Villas</span>
              <span aria-hidden="true">›</span>
              <span className="text-[#8a7f83]">
                {selectedProperty.name}, {selectedProperty.area}
              </span>
            </nav>

            <div
              className="grid grid-cols-1 min-[1001px]:grid-cols-[1.18fr_1fr]"
              style={{ gap: "clamp(28px, 4vw, 56px)" }}
            >
              {/* LEFT COLUMN */}
              <div>
                <div
                  ref={detailMainPhotoRef}
                  style={{
                    aspectRatio: "512 / 445",
                    borderRadius: "10px",
                    opacity: flight && !flight.landed ? 0 : 1,
                  }}
                  className="relative w-full overflow-hidden bg-[#edd3c2] shadow-[0_14px_38px_rgba(90,50,40,.14)]"
                >
                  <img
                    src={activeGalleryPhoto || selectedProperty.photo}
                    alt={selectedProperty.name}
                    referrerPolicy="no-referrer"
                    style={{
                      objectPosition: activeGalleryPhoto
                        ? "center center"
                        : selectedProperty.objectPosition,
                    }}
                    className="h-full w-full object-cover"
                  />

                  <button
                    type="button"
                    aria-label="Toggle favourite"
                    onClick={() => toggleLike(selectedProperty.id)}
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition-transform hover:scale-105"
                  >
                    <Heart
                      size={17}
                      strokeWidth={2}
                      className={
                        likedIds.includes(selectedProperty.id)
                          ? "fill-[#ff4d5e] text-[#ff4d5e]"
                          : "text-[#1d1a1c]"
                      }
                    />
                  </button>

                  {activeGalleryPhoto && (
                    <button
                      type="button"
                      onClick={() => setActiveGalleryPhoto(null)}
                      className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-1.5 text-[12px] font-medium text-[#1d1a1c] backdrop-blur-sm hover:bg-white"
                    >
                      Back to main view
                    </button>
                  )}
                </div>

                {/* Three square interior thumbnails */}
                <div
                  className="detail-stagger mt-4 grid grid-cols-3 gap-[16px]"
                  style={{ animationDelay: "320ms" }}
                >
                  {INTERIOR_THUMBS.map((thumbUrl, i) => {
                    const isThird = i === 2;
                    const isSelectedThumb = activeGalleryPhoto === thumbUrl;
                    return (
                      <button
                        key={thumbUrl}
                        type="button"
                        onClick={() =>
                          setActiveGalleryPhoto((curr) =>
                            curr === thumbUrl ? null : thumbUrl
                          )
                        }
                        style={{
                          aspectRatio: "1 / 1",
                          borderRadius: "10px",
                        }}
                        className={`relative overflow-hidden transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 ${
                          isSelectedThumb ? "ring-2 ring-[#f39419]" : ""
                        }`}
                      >
                        <img
                          src={thumbUrl}
                          alt={`${selectedProperty.name} Cambodia gallery ${i + 1}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                        {isThird && (
                          <div className="absolute inset-0 flex items-center justify-center bg-[#140e10]/55 text-[20px] font-semibold text-white">
                            +9
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div>
                <div
                  className="detail-stagger"
                  style={{ animationDelay: "320ms" }}
                >
                  <h1 className="font-display text-[34px] sm:text-[38px] font-normal leading-[1.12] text-[#1d1a1c]">
                    {selectedProperty.name}
                  </h1>

                  <div className="mt-3 flex items-center gap-2 text-[13.5px] text-[#5c5156]">
                    <span>Hosted by</span>
                    <AvatarBadge
                      initials={REVIEWER_AVATARS[0].initials}
                      bg={REVIEWER_AVATARS[0].bg}
                      size={20}
                    />
                    <span className="font-medium text-[#1d1a1c]">
                      Sophea Meas
                    </span>
                  </div>
                </div>

                {/* About */}
                <div
                  className="detail-stagger mt-6"
                  style={{ animationDelay: "390ms" }}
                >
                  <h2 className="font-display text-[22px] font-normal text-[#1d1a1c]">
                    About {selectedProperty.name}
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#5c5156]">
                    {selectedProperty.description}
                  </p>
                </div>

                {/* Booking Card */}
                <div
                  className="detail-stagger mt-6 rounded-[18px] bg-white p-6 shadow-[0_16px_48px_rgba(100,60,50,.12)]"
                  style={{ animationDelay: "460ms" }}
                >
                  <div className="flex items-baseline gap-1">
                    <span className="text-[26px] font-semibold text-[#1d1a1c] tabular-nums">
                      {formatPrice(selectedProperty.priceUsd, currency)}
                    </span>
                    <span className="text-[14px] text-[#8a7f83]">/night</span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 divide-x divide-[#1d1a1c]/10 rounded-[12px] bg-[#f6f4f5] p-3">
                    <div className="pr-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-[#8a7f83]">
                        Check In
                      </div>
                      <div className="mt-0.5 text-[14px] font-medium text-[#1d1a1c]">
                        {detailCheckInText}
                      </div>
                    </div>
                    <div className="pl-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-[#8a7f83]">
                        Check Out
                      </div>
                      <div className="mt-0.5 text-[14px] font-medium text-[#1d1a1c]">
                        {detailCheckOutText}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-[12px] bg-[#f6f4f5] px-3.5 py-2.5">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-[#8a7f83]">
                        Guests
                      </div>
                      <div className="text-[14px] font-medium text-[#1d1a1c]">
                        {detailGuests}{" "}
                        {detailGuests === 1 ? "guest" : "guests"}
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        aria-label="Decrease booking guests"
                        onClick={() =>
                          setDetailGuests((g) => Math.max(1, g - 1))
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#1d1a1c]/20 bg-white text-[#1d1a1c] hover:border-[#1d1a1c]"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-4 text-center text-[13.5px] font-semibold tabular-nums">
                        {detailGuests}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase booking guests"
                        onClick={() =>
                          setDetailGuests((g) => Math.min(12, g + 1))
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#1d1a1c]/20 bg-white text-[#1d1a1c] hover:border-[#1d1a1c]"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {(() => {
                    const isBooked = bookedIds.includes(selectedProperty.id);
                    return (
                      <button
                        type="button"
                        onClick={() => {
                          if (!isBooked) {
                            setBookedIds((prev) => [
                              ...prev,
                              selectedProperty.id,
                            ]);
                          }
                        }}
                        style={{
                          backgroundColor: isBooked ? "#1e9e5a" : "#f39419",
                        }}
                        className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold text-white transition-all duration-300 hover:brightness-95"
                      >
                        {isBooked ? (
                          <>
                            <span>Booked</span>
                            <Check size={16} strokeWidth={2.5} />
                          </>
                        ) : (
                          <span>Book Now</span>
                        )}
                      </button>
                    );
                  })()}
                </div>

                {/* Rating row between hairlines */}
                <div
                  className="detail-stagger mt-7 border-y border-[#1d1a1c]/10 py-4"
                  style={{ animationDelay: "530ms" }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-[20px] font-semibold text-[#1d1a1c] tabular-nums">
                          {userRating ? `${userRating}.0` : "4.8"}
                        </span>
                        <span className="text-[13px] text-[#8a7f83]">
                          ({selectedProperty.reviews + (userRating ? 1 : 0)}{" "}
                          reviews)
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-0.5">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star
                            key={s}
                            size={12}
                            className="fill-[#ff4d5e] text-[#ff4d5e]"
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center">
                      {REVIEWER_AVATARS.map((av, idx) => (
                        <AvatarBadge
                          key={av.initials}
                          initials={av.initials}
                          bg={av.bg}
                          size={38}
                          className="border-2 border-white"
                          style={{
                            marginLeft: idx === 0 ? 0 : "-10px",
                          }}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setRatingOpen((v) => !v)}
                      className="rounded-full border border-[#1d1a1c] px-4 py-1.5 text-[12.5px] font-medium text-[#1d1a1c] transition-colors hover:bg-[#1d1a1c] hover:text-white"
                    >
                      {userRating ? "Rated ✓" : "Rate Now"}
                    </button>
                  </div>

                  {ratingOpen && (
                    <div className="mt-3 flex items-center justify-between rounded-xl bg-[#fdf0e7] px-3.5 py-2.5 text-[13px]">
                      <span className="text-[#5c5156]">
                        Share your stay rating:
                      </span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((starVal) => (
                          <button
                            key={starVal}
                            type="button"
                            aria-label={`Rate ${starVal} stars`}
                            onClick={() => {
                              setUserRating(starVal);
                              setRatingOpen(false);
                            }}
                            className="p-0.5 transition-transform hover:scale-110"
                          >
                            <Star
                              size={16}
                              className={
                                (userRating || 0) >= starVal
                                  ? "fill-[#ff4d5e] text-[#ff4d5e]"
                                  : "text-[#8a7f83]"
                              }
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Amenities 3 x 2 grid */}
                <div
                  className="detail-stagger mt-7"
                  style={{ animationDelay: "600ms" }}
                >
                  <h3 className="font-display text-[20px] font-normal text-[#1d1a1c]">
                    Amenities
                  </h3>
                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-4 text-[13.5px] text-[#5c5156]">
                    <div className="flex items-center gap-2.5">
                      <Wifi size={18} strokeWidth={1.5} className="text-[#1d1a1c]" />
                      <span>Wi-Fi</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Wine size={18} strokeWidth={1.5} className="text-[#1d1a1c]" />
                      <span>Personal Bar</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Ship size={18} strokeWidth={1.5} className="text-[#1d1a1c]" />
                      <span>Private Pier</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck
                        size={18}
                        strokeWidth={1.5}
                        className="text-[#1d1a1c]"
                      />
                      <span>Superhost</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Film size={18} strokeWidth={1.5} className="text-[#1d1a1c]" />
                      <span>Own Cinema</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Coffee
                        size={18}
                        strokeWidth={1.5}
                        className="text-[#1d1a1c]"
                      />
                      <span>Room Service</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Similar Places to Stay */}
            <div
              className="detail-stagger mt-20"
              style={{ animationDelay: "670ms" }}
            >
              <h2
                className="font-display mb-7 font-normal text-[#1d1a1c]"
                style={{ fontSize: "clamp(24px, 2.2vw, 32px)" }}
              >
                Similar Places to Stay
              </h2>
              <div
                className="grid grid-cols-2 min-[1001px]:grid-cols-4"
                style={{ gap: "clamp(14px, 2.2vw, 30px)" }}
              >
                {similarProperties.map((prop, idx) => (
                  <StayCard
                    key={prop.id}
                    property={prop}
                    index={idx}
                    isLiked={likedIds.includes(prop.id)}
                    onToggleLike={toggleLike}
                    onSelect={openPropertyDetail}
                    currency={currency}
                    skipScrollReveal
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Shared-Element Flight Image */}
      {flight && !flight.landed && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            zIndex: 55,
            pointerEvents: "none",
            overflow: "hidden",
            top: `${
              flight.moving && flight.endRect
                ? flight.endRect.top
                : flight.startRect.top
            }px`,
            left: `${
              flight.moving && flight.endRect
                ? flight.endRect.left
                : flight.startRect.left
            }px`,
            width: `${
              flight.moving && flight.endRect
                ? flight.endRect.width
                : flight.startRect.width
            }px`,
            height: `${
              flight.moving && flight.endRect
                ? flight.endRect.height
                : flight.startRect.height
            }px`,
            borderRadius: flight.moving ? "10px" : "12px",
            boxShadow: "0 18px 46px rgba(90,50,40,.22)",
            transition:
              "top 900ms cubic-bezier(0.65, 0, 0.35, 1), left 900ms cubic-bezier(0.65, 0, 0.35, 1), width 900ms cubic-bezier(0.65, 0, 0.35, 1), height 900ms cubic-bezier(0.65, 0, 0.35, 1), border-radius 900ms cubic-bezier(0.65, 0, 0.35, 1)",
          }}
        >
          <img
            src={flight.property.photo}
            alt=""
            referrerPolicy="no-referrer"
            style={{ objectPosition: flight.property.objectPosition }}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CONTACT / HOST INQUIRY MODAL                                        */}
      {/* =================================================================== */}
      {modalKind && (
        <div
          onClick={() => setModalKind(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1d1a1c]/45 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="popover-drop relative w-full max-w-md rounded-[22px] bg-[#fdf0e7] p-7 text-[#1d1a1c] shadow-[0_28px_80px_rgba(40,20,20,.28)]"
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setModalKind(null)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#1d1a1c]/10"
            >
              <X size={17} />
            </button>

            <h3 className="font-display text-[28px] leading-tight">
              {modalKind === "host"
                ? "Host with Khmer Travel"
                : "Cambodia Concierge"}
            </h3>
            <p className="mt-1.5 text-[13.5px] text-[#5c5156]">
              {modalKind === "host"
                ? "Share your Khmer teak villa, riverside bungalow, or coastal pavilion with curated travellers."
                : "Questions about Angkor temple passes, island boats, or bespoke stays? Send us a note."}
            </p>

            {modalSubmitted ? (
              <div className="mt-6 rounded-2xl bg-white p-5 text-center shadow-sm">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#1e9e5a]/15 text-[#1e9e5a]">
                  <Check size={20} />
                </div>
                <p className="mt-3 text-[15px] font-semibold">
                  Thank you — we received your note
                </p>
                <p className="mt-1 text-[13px] text-[#5c5156]">
                  Our Siem Reap & Phnom Penh team will respond within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setModalSubmitted(true);
                }}
                className="mt-5 space-y-3"
              >
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl bg-white px-4 py-2.5 text-[14px] text-[#1d1a1c] outline-none ring-1 ring-[#1d1a1c]/10 focus:ring-[#f39419]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  className="w-full rounded-xl bg-white px-4 py-2.5 text-[14px] text-[#1d1a1c] outline-none ring-1 ring-[#1d1a1c]/10 focus:ring-[#f39419]"
                />
                <textarea
                  rows={3}
                  required
                  placeholder={
                    modalKind === "host"
                      ? "Tell us about your property province & style..."
                      : "How can we help plan your stay in Cambodia?"
                  }
                  className="w-full rounded-xl bg-white px-4 py-2.5 text-[14px] text-[#1d1a1c] outline-none ring-1 ring-[#1d1a1c]/10 focus:ring-[#f39419]"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#f39419] py-2.5 text-[14px] font-semibold text-white transition-all hover:brightness-95"
                >
                  {modalKind === "host" ? "Submit Property" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
