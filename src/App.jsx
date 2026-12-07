import Intro from "./components/Intro"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Process from "./components/Process"
import Work from "./components/Work"
import MoreProjects from "./components/MoreProjects"
import Services from "./components/Services"
import About from "./components/About"
import Technologies from "./components/Technologies"
import Faq from "./components/Faq"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

const App = () => {
    return (
        // overflow-x: clip (not hidden) so the sticky horizontal work section keeps working
        <div className="[overflow-x:clip]">
            <Intro />
            <Navbar />
            <main>
                <Hero />
                <Process />
                <Work />
                <MoreProjects />
                <Services />
                <About />
                <Technologies />
                <Faq />
                <Contact />
            </main>
            <Footer />
        </div>
    )
}

export default App
