import About from "../shared/About/About";
import Banner from "../shared/Banner/Banner";
import Blog from "../shared/Blog/Blog";
import Carousel from "../shared/Carousel/Carousel";
import CarSteps from "../shared/CarSteps/CarSteps";
import Fact from "../shared/Fact/Fact";
import Features from "../shared/Features/Features";
import Footer from "../shared/Footer/Footer";
import Header from "../shared/Header/Header";
import Services from "../shared/Services/Services";
import Team from "../shared/Team/Team";
import Testimonial from "../shared/Testimonial/Testimonial";

export default function Layout() {
  return (
    <>
      <Header />
      <Carousel />
      <Features />
      <About />
      <Fact />
      <Services />
      <CarSteps />
      <Blog />
      <Banner />
      <Team />
      <Testimonial />
      <Footer />
    </>
  );
}