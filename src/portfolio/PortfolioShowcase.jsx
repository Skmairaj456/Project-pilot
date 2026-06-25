import { PortfolioProvider } from './context/PortfolioContext'
import PortfolioHero from './sections/PortfolioHero'
import ProjectUniverse from './sections/ProjectUniverse'
import CaseStudyExperience from './sections/CaseStudyExperience'
import TechWall from './sections/TechWall'
import AILaboratory from './sections/AILaboratory'
import GlobalImpact from './sections/GlobalImpact'
import FounderJourney from './sections/FounderJourney'
import PortfolioCTA from './sections/PortfolioCTA'

export default function PortfolioShowcase() {
  return (
    <PortfolioProvider>
      <div id="work" className="portfolio-showcase relative">
        <PortfolioHero />
        <ProjectUniverse />
        <TechWall />
        <AILaboratory />
        <GlobalImpact />
        <FounderJourney />
        <PortfolioCTA />
        <CaseStudyExperience />
      </div>
    </PortfolioProvider>
  )
}
