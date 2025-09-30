import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes, Link} from 'react-router-dom'

/**
 * Challenge:
 * Bootstrap the VanLife project by creating the first 2 routes:
 * Home and About.
 * 
 * Also include the navbar that can link between the two routes.
 * For now, you'll either need to copy/paste the navbar code
 * to both Home and About pages, or you'll need to find a place
 * to put it where it can be shared between the two pages.
 * (Don't overthink this part - just do whatever is easiest for
 * you because we'll learn a better approach very soon)
 * 
 * Review challenge: do all the CSS yourself based on the design
 * linked in the slides.
 */

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

function Header() {
  return (
    <header className="header">
      <Link to="/"><span className="logo">#VANLIFE</span></Link>
      <nav>
        <Link to="/about">About</Link>
        <Link to="#">Vans</Link>
      </nav>
      
    </header>
  )
}

function Home() {
  return (
    <section className="home">
      <h1>You got the travel plans, we got the travel vans.</h1>
      <h3>Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.</h3>
      <button className="find-btn">find your van</button>
    </section>
  )
}

function About() {
  return (
    <section className="about">
      <div className="about-img"></div>
      <div className="about-content">
        <h1>Don’t squeeze in a sedan when you could relax in a van.</h1>
        <p>Our mission is to enliven your road trip with the perfect travel van rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.
        (Hitch costs extra 😉)

        <span>Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.</span></p>
        
        <div className="explore-container">
          <h3>Your destination is waiting.</h3>
          <h3>Your van is ready.</h3>
          <button>Explore our vans</button>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return(
    <footer><span className="footer-text">Ⓒ 2022 #VANLIFE</span></footer>
  )
}

ReactDOM
  .createRoot(document.getElementById('root'))
  .render(<App />);