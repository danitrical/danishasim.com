import Section from "@/components/layout/Section";
import { getTestimonialsByPriority } from "@/data/testimonials";

export default function TestimonialsSection({ limit, page = false }: { limit?: number; page?: boolean }) {
  const testimonials = getTestimonialsByPriority().slice(0, limit);

  return (
    <Section
      id="testimonials"
      title={page ? "Testimonials" : "What people say"}
      as={page ? "h1" : "h2"}
      more={page ? undefined : { href: "/testimonials", label: "All testimonials" }}
    >
      <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
        {testimonials.map((item) => (
          <figure key={item.name} className="flex flex-col gap-4">
            <blockquote className="flex-1 leading-relaxed text-white/75">&ldquo;{item.quote}&rdquo;</blockquote>
            <figcaption className="text-sm text-white/55">
              <a href={item.profileUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:underline">
                {item.name}
              </a>
              <br />
              {item.role},{" "}
              <a href={item.companyUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {item.company}
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
