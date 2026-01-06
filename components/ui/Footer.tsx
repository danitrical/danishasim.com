// components/layout/Footer.tsx
import HireMeButton from "@/components/ui/HireMeButton";
import DownloadResumeButton from "@/components/ui/DownloadResume";
import Heading from "@/components/ui/Heading";
import { renderSocialLinks } from "./Hero";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 rounded-4xl">
      <div
        className="
          max-w-7xl mx-auto
          px-6 py-12

        "
      >
        <div className="grid grid-cols-1 md:grid-cols-1 gap-10 items-center">
          
          {/* Left: Brand */}
          <div className="text-center md:text-center">
            <Heading size="h5" className="text-white">
              Thanks For Your Visit
            </Heading>
            
          </div>

          {/* Center: Actions */}
          <div className="flex flex-wrap justify-center gap-4">
            <HireMeButton />
            <DownloadResumeButton />
          </div>
          {renderSocialLinks()}
        </div>

        {/* Bottom */}
        <div className="mt-10 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Danish Asim. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
