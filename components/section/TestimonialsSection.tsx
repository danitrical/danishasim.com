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
    <div>
      <div
        className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${TYPE_META[item.type].badgeClass}`}
      >
        <span aria-hidden>{TYPE_META[item.type].icon}</span>
        <span>{TYPE_META[item.type].label}</span>
      </div>
      <Text color="white" format="relaxed" className="text-sm sm:text-base mt-5">
        &ldquo;{item.quote}&rdquo;
      </Text>
    </div>
    <div>
      <a
        href={item.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white font-medium inline-flex items-center gap-1 transition hover:text-cyan-300"
      >
        {item.name}
      </a>
      <p className="text-sm text-gray-400">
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
  </GlassCard>
);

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
            <Heading size="h3" className="text-white">
              Testimonials
            </Heading>
            <Text color="muted" className="mt-2 mb-5">
              Trusted by collaborators who value execution, reliability, and results.
            </Text>
          </Reveal>
        ) : null}

        {layout === "marquee" ? (
          <Marquee>
            {visibleTestimonials.map((item, idx) =>
              testimonialCard(item, idx, "marquee")
            )}
          </Marquee>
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
