'use client'
import HireMeButton from "@/components/ui/HireMeButton";
import DownloadResumeButton from "@/components/ui/DownloadResume";
import Heading from "@/components/ui/Heading";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 rounded-4xl mt-25">
      <div
        className="
          max-w-7xl mx-auto
          px-6 py-12

        "
      >
        <div className="grid grid-cols-1 md:grid-cols-1 gap-10 items-center">
          
          <div className="text-center md:text-center">
            <Heading size="h5" className="text-white">
              Thanks For Your Visit
            </Heading>
            
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <HireMeButton />
            <DownloadResumeButton />
          </div>
          <SocialLinks />
        </div>

        <div className="mt-10 text-center text-md text-gray-500">
          © {new Date().getFullYear()} Danish Asim. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
