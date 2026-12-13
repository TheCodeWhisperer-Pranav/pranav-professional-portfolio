import SiteLayout from './components/SiteLayout.jsx'
import AboutSection from './sections/AboutSection.jsx'
import ContactSection from './sections/ContactSection.jsx'
import EducationSection from './sections/EducationSection.jsx'
import ExperienceSection from './sections/ExperienceSection.jsx'
import HeroSection from './sections/HeroSection.jsx'
import ProjectsSection from './sections/ProjectsSection.jsx'
import RecognitionSection from './sections/RecognitionSection.jsx'
import SkillsSection from './sections/SkillsSection.jsx'

export default function App() {
  return (
    <SiteLayout>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ExperienceSection />
      <RecognitionSection />
      <ContactSection />
    </SiteLayout>
  )
}
