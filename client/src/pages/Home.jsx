import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import FeaturedDoctors from "../components/home/FeaturedDoctors";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedDoctors />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}

export default Home;