import Beranda from './page/Beranda'
import { BrowserRouter, Routes, Route } from 'react-router'
import MobileNavMenu from './components/MobileNavMenu'
import { useState,  } from 'react'
import KontakSekolah from './page/Kontak'
import InfoGuru from './page/InfoGuru'
import Galeri from './page/Galeri'
import ScrollToTop from './components/ScrolToTop'




function App() {



    const [a, b] = useState(null)

    const ubah = () => {
      b(false)
    }
    const bahu = () => {
      b(true)
    }

    return (
      <>
         
        <BrowserRouter>
        <ScrollToTop />
          <MobileNavMenu isOpen={a} onClose={ubah} />
          <Routes>
            <Route path='/' element={<Beranda bahu={bahu}/>} />
            <Route path='/galeri' element={<Galeri show={bahu} />} />
            <Route path='/info-guru' element={<InfoGuru show={bahu} />} />
            <Route path='/kontak' element={<KontakSekolah show={bahu} />} />
          </Routes>
        </BrowserRouter>


      </>
    )
  }

  export default App