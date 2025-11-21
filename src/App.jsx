import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Portofolio from "./components/Portofolio";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
const App = () => {
  return(<>
  <Navbar/>
  <Hero/>
  <About/>
  <Skills/>
  <Experience/>
  <Portofolio/>
  {/* <Testimonials/> */}
  <Contact/>
  <Footer/>
  </>
  )
};

export default App