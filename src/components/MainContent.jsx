import Hero from './Hero.jsx'
import Features from './Features.jsx'
import BenefitsList from './BenefitsList.jsx'
import About from './About.jsx'
import SignupSection from './SignupSection.jsx'
import { programme, features, benefits } from '../data/programmeData.js'

function MainContent() {
  return (
    <main id="home">
      <Hero
        name={programme.name}
        durationWeeks={programme.durationWeeks}
        startDate={programme.startDate}
        feeFcfa={programme.feeFcfa}
        seats={programme.seats}
      />
      <Features items={features} />
      <BenefitsList programmeName={programme.name} items={benefits} />
      <About name={programme.name} durationWeeks={programme.durationWeeks} />
      <SignupSection />
    </main>
  )
}

export default MainContent