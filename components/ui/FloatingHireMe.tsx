import HireMeButton from "@/components/ui/HireMeButton";
import DownloadResumeButton from "./DownloadResume";
import WhatsAppButton from "./WhatsappButton";
import { phone } from "@/data/personal";

export default function FloatingHireMe() {
  return (
    <div
      className="
        fixed
        bottom-6 right-6
        z-50
      "
    >
      <HireMeButton
        className="
          animate-[glow_3s_ease-in-out_infinite]
        "
      />
      <DownloadResumeButton 
      className="
          animate-[glow_3s_ease-in-out_infinite] mx-2
        "
        />
        <WhatsAppButton phone={phone}/>
    </div>
  );
}
