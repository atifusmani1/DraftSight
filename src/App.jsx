import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Overview from './components/Overview'
import Team from './components/Team'
import Methodology from './components/Methodology'
import Documents from './components/Documents'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <Overview />
      <Team />
      <Methodology />
      <Documents />
      <Footer />
    </div>
  )
}

export default App
