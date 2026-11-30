import Home from "./Home"
import ScrollExpand from "../components/SroolExpand"
import Footer from "../components/Footer"
import sekolah from "../assets/sekolah.jpg"
import About from "./About"
import { ArrowUpRight } from "lucide-react"



function Beranda({ bahu, scroll }) {


  return (
    <>
      <main>


        <div className="bg-black">
          <ScrollExpand
            src={sekolah}
            alt="Product hero"
            title="Welcome"
            scrollHint="Scroll to explore"
            useWindowScroll
          >
            <Home apakek={bahu} scrool={scroll} />
          </ScrollExpand>
        </div>




        <div className=" text-black py-10">
          <About />
        </div>
        <div>
          <div className="flex justify-around gap-100 max-md:flex-col max-md:gap-8  items-center">
            <div className="w-full max-w-98 flex items-center justify-center">
              <h1 className="font-bold font-inter text-6xl max-md:text-center">The People Behind Every Success.</h1>
            </div>
            <div className="w-full max-w-90 flex flex-col gap-3.5 justify-center max-md:text-center">
              <p className="font-ptc">Behind every student's journey is a teacher who inspires, guides, and supports them. Get to know the dedicated educators who make learning meaningful and shape the future of our school</p>
              <div>
                <p className="font-semibold font-ptc">Temui Pengajarmu</p>
                <ArrowUpRight size={48} color="#fffcfa" strokeWidth={1.5} className=""/>
              </div>
            </div>
          </div>
        </div>
        <footer>
          <Footer />
        </footer>


      </main>

    </>
  )
}

export default Beranda