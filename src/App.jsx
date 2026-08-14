import './App.css'
import Home from './Pages/Home'
import Technologies from './Componenets/Technologies'
import About from './Pages/About'
import SkillsAndExperties from './Pages/SkillsAndExperties'
import Skills from './Pages/Skills'
import LearningSection from './Pages/LearningSection'
import ProfessionalJourney from './Pages/ProfessionalJourney'
import FrontendProjects from './Pages/FrontendProjects'
import ContactCTA from './Pages/ContactCTA'
import ContactSection from './Pages/ContactSection'
import Footer from './Pages/Footer'
import Navigation from './Componenets/Navigation'

function App() {
  return (
    <div className="portfolio-shell">
      <div className="tech-background" aria-hidden="true">
        <div className="tech-grid" />
        <div className="tech-orb tech-orb-one" />
        <div className="tech-orb tech-orb-two" />
        <div className="tech-orb tech-orb-three" />
        <div className="tech-beam" />
        <div className="tech-vignette" />
      </div>

      <Navigation />
      <main className="portfolio-content">
        <div id="home"><Home/></div>
        <Technologies/>
        <div id="about"><About/></div>
        <SkillsAndExperties/>
        <div id="skills"><Skills/></div>
        <LearningSection/>
        <div id="experience"><ProfessionalJourney/></div>
        <FrontendProjects/>
        <ContactCTA/>
        <div id="contact"><ContactSection/></div>
        <Footer/>
      </main>
    </div>
  )
}

export default App
