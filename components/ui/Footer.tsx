import Container from "@/components/layout/Container";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 py-10">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white/55">© {new Date().getFullYear()} Danish Asim</p>
        <SocialLinks />
      </Container>
    </footer>
  );
}
