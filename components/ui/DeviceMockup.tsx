import { cn } from "@/lib/utils";
import Image from "next/image";

export enum DeviceType {
  WEB = "web",
  MOBILE = "mobile",
}

interface DeviceMockupProps {
  type: DeviceType;
  deviceImage: string;   // laptop or iphone PNG
  screenshot: string;    // app screenshot
  className?: string;
}

export default function DeviceMockup({
  type,
  deviceImage,
  screenshot,
  className,
}: DeviceMockupProps) {
  return (
    <div
      className={cn(
        "relative mx-auto",
        type === "web"
          ? "w-full max-w-[520px]"
          : "w-[220px] sm:w-[260px] md:w-[300px]",
        className
      )}
    >
      {/* App Screenshot */}
      <div
        className={cn(
          "absolute overflow-hidden",
          type === "web"
            ? "top-[8%] left-[7%] w-[86%] h-[72%] rounded-md"
            : "top-[6%] left-[11%] w-[78%] h-[88%] rounded-[1.8rem]"
        )}
      >
        <Image
          src={screenshot}
          alt="App Screenshot"
          fill
          className="object-cover"
        />
      </div>

      {/* Device Frame */}
      <Image
        src={deviceImage}
        alt="Device mockup"
        width={750}
        height={458}
        className="relative z-10 w-full h-auto"
        priority
      />
    </div>
  );
}
