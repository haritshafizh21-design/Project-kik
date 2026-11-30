import Beranda from './page/Beranda'
import { BrowserRouter, Routes, Route } from 'react-router'
import MobileNavMenu from './components/MobileNavMenu'
import { useState, useEffect } from 'react'
import Kontak from './page/Kontak'
import InfoGuru from './page/InfoGuru'
import Galeri from './page/Galeri'
import NavBar from './components/NavBar'



function App() {


    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
      const handleScroll = () => {
        setScrollY(window.scrollY);
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    console.log(scrollY)

    const [a, b] = useState(null)

    const ubah = () => {
      b(false)
    }
    const bahu = () => {
      b(true)
    }

    return (
      <>
          {scrollY > 900 ? <NavBar click={bahu}/>: null}
        <BrowserRouter>
          <MobileNavMenu isOpen={a} onClose={ubah} />
          <Routes>
            <Route path='/' element={<Beranda bahu={bahu} scroll={scrollY}/>} />
            <Route path='/galeri' element={<Galeri show={bahu} />} />
            <Route path='/info-guru' element={<InfoGuru show={bahu} />} />
            <Route path='/kontak' element={<Kontak show={bahu} />} />
          </Routes>
        </BrowserRouter>


      </>
    )
  }

  export default App