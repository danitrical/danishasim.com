import Container from "@/components/layout/Container";
import GlassCard from "@/components/ui/GlassCard";
import Heading from "@/components/ui/Heading";
import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/ui/Reveal";
import Text from "@/components/ui/Text";
import Link from "next/link";
import {
  getTestimonialsByPriority,
  type Testimonial,
  TestimonialType,
} from "@/data/testimonials";
import { widget_gap } from "@/data/style-config";

const TYPE_META: Record<TestimonialType, { icon: string; label: string; badgeClass: string }> = {
  [TestimonialType.PROFESSIONAL]: {
    icon: "💼",
    label: "Professional",
    badgeClass: "bg-cyan-500/15 border-cyan-300/30 text-cyan-200",
  },
  [TestimonialType.COURSE]: {
    icon: "🎓",
    label: "Course Project",
    badgeClass: "bg-emerald-500/15 border-emerald-300/30 text-emerald-200",
  },
};

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-amber-400 fill-amber-400"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function AvatarPlaceholder({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Deterministic color from name
  const colors = [
    "from-cyan-400 to-blue-500",
    "from-emerald-400 to-teal-500",
    "from-violet-400 to-purple-500",
    "from-rose-400 to-pink-500",
    "from-amber-400 to-orange-500",
  ];
  const colorIndex =
    name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    colors.length;

  return (
    <div
      className={`w-11 h-11 rounded-full bg-gradient-to-br ${colors[colorIndex]} flex items-center justify-center shrink-0`}
    >
      <span className="text-white text-sm font-semibold">{initials}</span>
    </div>
  );
}

interface TestimonialsSectionProps {
  limit?: number;
  showMoreButton?: boolean;
  layout?: "marquee" | "grid";
  showSectionHeader?: boolean;
}

const testimonialCard = (item: Testimonial, idx: number, layout: "marquee" | "grid") => (
  <GlassCard
    key={`${item.name}-${idx}`}
    className={
      layout === "marquee"
        ? "w-[86vw] max-w-xl sm:w-105 md:w-115 shrink-0 p-5 sm:p-6 flex flex-col gap-4 justify-between"
        : "p-5 sm:p-6 flex flex-col gap-4 justify-between h-full"
    }
  >
    {/* Top: Avatar + Name + Role */}
    <div className="flex items-center gap-3">
      {(item as any).avatarUrl ? (
        <img
          src={(item as any).avatarUrl}
          alt={item.name}
          className="w-11 h-11 rounded-full object-cover shrink-0"
        />
      ) : (
        <AvatarPlaceholder name={item.name} />
      )}
      <div className="min-w-0">
        <a
          href={item.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white font-semibold text-sm sm:text-base leading-tight inline-flex items-center gap-1 transition hover:text-cyan-300 truncate"
        >
          {item.name}
        </a>
        <p className="text-xs sm:text-sm text-gray-400 truncate">
          {item.role} •{" "}
          <a
            href={item.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-cyan-300"
          >
            {item.company}
          </a>
        </p>
      </div>
    </div>

    {/* Quote */}
    <Text color="white" format="relaxed" className="text-sm sm:text-base flex-1">
      &ldquo;{item.quote}&rdquo;
    </Text>

    {/* Bottom: Stars + Type badge */}
    <div className="flex items-center justify-between gap-3">
      <StarRating count={(item as any).rating ?? 5} />
      <div
        className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${TYPE_META[item.type].badgeClass}`}
      >
        <span aria-hidden>{TYPE_META[item.type].icon}</span>
        <span>{TYPE_META[item.type].label}</span>
      </div>
    </div>
  </GlassCard>
);

// Split testimonials into two rows for the double-marquee layout
function DoubleMarquee({ testimonials }: { testimonials: Testimonial[] }) {
  const mid = Math.ceil(testimonials.length / 2);
  const row1 = testimonials.slice(0, mid);
  const row2 = testimonials.slice(mid);

  return (
    <div className="flex flex-col gap-5">
      <Marquee>
        {row1.map((item, idx) => testimonialCard(item, idx, "marquee"))}
      </Marquee>
      {row2.length > 0 && (
        <Marquee reverse>
          {row2.map((item, idx) => testimonialCard(item, idx + mid, "marquee"))}
        </Marquee>
      )}
    </div>
  );
}

export default function TestimonialsSection({
  limit,
  showMoreButton = false,
  layout = "marquee",
  showSectionHeader = true,
}: TestimonialsSectionProps) {
  const sortedTestimonials = getTestimonialsByPriority();
  const visibleTestimonials =
    typeof limit === "number"
      ? sortedTestimonials.slice(0, limit)
      : sortedTestimonials;
  const shouldShowMore =
    showMoreButton && typeof limit === "number" && sortedTestimonials.length > limit;

  return (
    <section id="testimonials">
      <Container className={`flex flex-col ${widget_gap}`}>
        {showSectionHeader ? (
          <Reveal className="text-center">
            {/* Pill badge */}
            <div className="inline-flex items-center justify-center mb-4">
              <span className="inline-block rounded-full bg-cyan-500/15 border border-cyan-300/30 text-cyan-300 text-xs font-semibold tracking-widest uppercase px-4 py-1.5">
                Testimonials
              </span>
            </div>

            {/* Mixed-style heading */}
            <Heading size="h4" className="text-white leading-tight">
              What people say{" "}
              <span className="font-normal text-emerald-600">about me</span>
            </Heading>

            <Text color="muted" className="mt-3 mb-5 max-w-md mx-auto">
              Trusted by collaborators who value execution, reliability, and results.
            </Text>
          </Reveal>
        ) : null}

        {layout === "marquee" ? (
          <DoubleMarquee testimonials={visibleTestimonials} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTestimonials.map((item, idx) =>
              testimonialCard(item, idx, "grid")
            )}
          </div>
        )}

        {shouldShowMore ? (
          <div className="mt-8 flex justify-center">
            <Link
              href="/testimonials"
              className="
                inline-flex items-center gap-2
                px-5 py-3
                rounded-full
                bg-white/15 backdrop-blur-lg
                border border-white/20
                text-white font-medium
                shadow-lg
                hover:bg-white/25
                hover:shadow-[0_0_30px_rgba(255,255,255,0.25)]
                transition-all duration-300
              "
            >
              More Testimonials
            </Link>
          </div>
        ) : null}
      </Container>
    </section>
  );
}