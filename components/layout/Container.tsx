import { cn } from "@/lib/utils";

export default function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        `
        mx-auto 
        w-full
        px-4
        sm:px-6
        lg:px-8
        xl:px-10
       
        2xl:max-w-7xl
        `,
        className
      )}
    >
      {children}
    </div>
  );
}
