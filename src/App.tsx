import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ScrollToTop } from '@/components/ScrollToTop'
import { Home } from '@/pages/Home'
import { BonTon } from '@/pages/BonTon'
import { BonTonRegola } from '@/pages/BonTonRegola'
import { Quaderni } from '@/pages/Quaderni'
import { QuadernoScheda } from '@/pages/QuadernoScheda'
import { Cucina } from '@/pages/Cucina'
import { CucinaRicetta } from '@/pages/CucinaRicetta'
import { NotFound } from '@/pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bon-ton" element={<BonTon />} />
        <Route path="/bon-ton/:slug" element={<BonTonRegola />} />
        <Route path="/quaderni" element={<Quaderni />} />
        <Route path="/quaderni/:slug" element={<QuadernoScheda />} />
        <Route path="/cucina" element={<Cucina />} />
        <Route path="/cucina/:slug" element={<CucinaRicetta />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
