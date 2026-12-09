import SiteLayout from './components/SiteLayout.jsx'
import AboutSection from './sections/AboutSection.jsx'
import HeroSection from './sections/HeroSection.jsx'

export default function App() {
  return (
    <SiteLayout>
      <HeroSection />
      <AboutSection />
    </SiteLayout>
  )
}
