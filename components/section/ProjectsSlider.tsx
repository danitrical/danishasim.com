import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import CustomSlider from "@/components/ui/CustomSlider";
import GlassCard from "@/components/ui/GlassCard";
import { GlassCardConfigured } from "../ui/ProjectSliderItem";
import { text } from "stream/consumers";
import { DeviceType } from "../ui/DeviceMockup";
import { PROJECT_LINK_TYPE } from "@/constants/PROJECTS";


const projectSlides: {type: DeviceType, image: string, title: string, desc?: string, link: {link: string, text: PROJECT_LINK_TYPE}[]}[] = [
    {
      type: DeviceType.WEB,
      image: "/projects/makro-web-app-1.webp",
      title: "Makro Pro - 🖥️",
      desc: "A B2C E-commerce web platform 🇹🇭",
      link: [{link: "https://makro.pro", text: PROJECT_LINK_TYPE.WEB}],
    },
    {
      type: DeviceType.WEB,
      image: "/projects/makro-app-transparent-nl.webp",
      title: "Makro Pro - 📱",
      desc: "A B2C E-commerce hybrid mobile app 🇹🇭",
      link: [{link: "https://play.google.com/store/apps/details?id=com.makromangoapp.production&hl=en_US", text: PROJECT_LINK_TYPE.ANDROID }, {link: "https://apps.apple.com/us/app/makro-pro/id1570380497", text: PROJECT_LINK_TYPE.IOS }],
    },
    {
      type: DeviceType.WEB,
      image: "/projects/retailo-go.webp",
      title: "Retailo Go - 📱",
      desc: "Warehouse Agents Operations App",
      link: [{link: "https://play.google.com/store/apps/details?id=com.app.retailogo&hl=en_US", text: PROJECT_LINK_TYPE.ANDROID}],
    },
    {
      type: DeviceType.WEB,
      image: "/company/retailo-new.png",
      title: "Retailo - 📱",
      desc: "A B2B Retail E-commerce Platform",
      link: [{link: "https://play.google.com/store/apps/details?id=com.app.retailerapp&hl=en_US", text: PROJECT_LINK_TYPE.ANDROID}, {link: "https://apps.apple.com/in/app/retailo-b2b-retailer-app/id1607963433", text: PROJECT_LINK_TYPE.IOS}],
    },
    {
      type: DeviceType.WEB,
      image: "/projects/yadgar.webp",
      title: "Yadgar Kebab House - 🖥️",
      desc: "Restaurant E-commerce Platform",
      link: [{link: "https://www.yadgar.co.uk/", text: PROJECT_LINK_TYPE.WEB}],
    },
  ];
export default function ProjectsSlider() {
  return (
    <section className="py-8">
      <Container>
        <Heading size="h2" className="text-white mb-8">
          Projects
        </Heading>

        <CustomSlider slides={projectSlides.map((slide, index) => <GlassCardConfigured key={index} image={slide.image} title={slide.title} desc={slide.desc} link={slide.link} type={slide.type} />)} />
      </Container>
    </section>
  );
}
