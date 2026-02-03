import { cn } from "@/lib/utils";

type SectionStackProps = {
  children: React.ReactNode;
  className?: string;
};

export default function SectionStack({ children, className }: SectionStackProps) {
  return (
    <div
      className={cn(
        "*:py-5 sm:*:py-6 lg:*:py-7",
        className
      )}
    >
      {children}
    </div>
  );
}
