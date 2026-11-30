import Beranda from './page/Beranda'
import { BrowserRouter, Routes, Route } from 'react-router'
import MobileNavMenu from './components/MobileNavMenu'
import { useState } from 'react'
import Kontak from './page/Kontak'
import InfoGuru from './page/InfoGuru'
import Galeri from './page/Galeri'
import NavBar from './components/NavBar'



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
    <NavBar/>
      <BrowserRouter>
        <MobileNavMenu isOpen={a} onClose={ubah} />
        <Routes>
          <Route path='/' element={<Beranda bahu={bahu}/>} />
          <Route path='/galeri' element={<Galeri show={bahu}/>} />
          <Route path='/info-guru' element={<InfoGuru show={bahu}/>} />
          <Route path='/kontak' element={<Kontak show={bahu}/>} />
        </Routes>
      </BrowserRouter>


    </>
  )
}

export default App