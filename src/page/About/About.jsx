import ContactUs from "../../Component/About/ContactUs";
import HeroAbout from "../../Component/About/HeroAbout";
import OurTeam from "../../Component/About/OurTeam";
import OurValues from "../../Component/About/OurValues";
import { useEffect } from "react";

export default function About() {
  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}, [location]);
  return (
    <>
      <HeroAbout />
      <OurValues />
      <OurTeam/>
      <ContactUs/>
    </>
  );
}
