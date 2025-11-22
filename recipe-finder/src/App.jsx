import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Item from './pages/Item'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header>
          <Navbar />
        </header>

        <main className="mt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/item/:id" element={<Item />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="mt-6 text-center text-sm text-gray-500">
          <small>Sample app — data is local JSON for Phase 1</small>
        </footer>
      </div>
    </BrowserRouter>
  )
}
