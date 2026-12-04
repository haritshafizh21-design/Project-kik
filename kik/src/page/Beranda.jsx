import Home from "./Home"
import ScrollExpand from "../components/SroolExpand"
import Footer from "../components/Footer"
import sekolah from "../assets/sekolah.jpg"
import About from "./About"
import { NavLink, Link } from "react-router"
import { ArrowUpRight } from "lucide-react"
import CardGuru from "../components/CardGuru"
import Jurusan from "./Jurusan"
import { useState, useEffect } from "react"
import NavBar from '../components/NavBar'




function Beranda({ bahu, }) {


  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const ArrGuru = [
    { nama: "john doe", mapel: "Matematika", image: "https://placehold.co/600x400" },
    { nama: "john doe", mapel: "Matematika", image: "https://placehold.co/600x400" },
    { nama: "john doe", mapel: "Matematika", image: "https://placehold.co/600x400" },
    { nama: "john doe", mapel: "Matematika", image: "https://placehold.co/600x400" },
    { nama: "john doe", mapel: "Matematika", image: "https://placehold.co/600x400" },
    { nama: "john doe", mapel: "Matematika", image: "https://placehold.co/600x400" },
  ]


  return (
    <>
      <main>
        {scrollY > 900 ? <NavBar click={bahu} /> : null}

        <div className="bg-black">
          <ScrollExpand
            src={sekolah}
            alt="Product hero"
            title="Welcome"
            scrollHint="Scroll to explore"
            useWindowScroll
          >
            <Home apakek={bahu} scrool={scrollY} />
          </ScrollExpand>
        </div>




        <div className=" text-black py-10">
          <About />
        </div>
        <div className="mt-20">
          <div className="flex justify-around gap-80 max-md:flex-col max-md:gap-8  items-center">
            <div className="w-full max-w-98 flex items-center justify-center">
              <h1 className="font-bold font-inter text-6xl max-md:text-center">The People Behind Every Success.</h1>
            </div>
            <div className="w-full max-w-90 flex flex-col gap-3.5 justify-center max-md:text-center">
              <p className="font-ptc">Behind every student's journey is a teacher who inspires, guides, and supports them. Get to know the dedicated educators who make learning meaningful and shape the future of our school</p>
              <div className="flex items-center gap-2 max-md:justify-center">

                <p className="font-bold text-xl font-ptc">Temui Pengajarmu</p>
                <NavLink>
                  <Link to="/info-guru">
                    <button className="flex items-center gap-2 bg-blue-600 text-white p-2 rounded-2xl   hover:bg-blue-700 transition-all ease-in-out duration-300 cursor-pointer font-semibold font-ptc">
                      <ArrowUpRight className="h-6 w-6" strokeWidth={2.5} />
                    </button>
                  </Link>
                </NavLink>
              </div>
            </div>
          </div>
        </div>


        {/* carousel */}

        <div class="relative w-full overflow-hidden mt-26 py-6 ">


          <div class="animate-marquee flex">

            <div class="flex shrink-0 items-center gap-6 pr-6">
              <CardGuru items={ArrGuru} />
            </div>


            <div class="flex shrink-0 items-center gap-6 pr-6" aria-hidden="true">
              <CardGuru items={ArrGuru} />
            </div>

          </div>
        </div>


        <div>
          <Jurusan />
        </div>
        <footer>
          <Footer />
        </footer>


      </main>

    </>
  )
}

export default Beranda