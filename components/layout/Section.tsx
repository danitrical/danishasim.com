import Link from "next/link";
import Container from "./Container";

type SectionProps = {
  id: string;
  title: string;
  as?: "h1" | "h2";
  more?: { href: string; label: string };
  children: React.ReactNode;
};

export default function Section({ id, title, as: Title = "h2", more, children }: SectionProps) {
  return (
    <section id={id} className="py-14 sm:py-20">
      <Container>
        <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-white/15 pb-4">
          <Title className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</Title>
          {more && (
            <Link href={more.href} className="text-sm text-white/60 hover:text-white">
              {more.label} →
            </Link>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
}
