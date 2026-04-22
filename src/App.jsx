import React from 'react'
import Navbar from './components/Navbar'
import './index.css'
import Hero from './components/Hero'
import About from './components/About'
import Courses from './components/Courses'
import Teachers from './components/Teachers'
import FAQ from './components/FAQ'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Courses />
      <Teachers />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default App