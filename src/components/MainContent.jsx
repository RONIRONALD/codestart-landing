import Hero from './Hero.jsx'
import Features from './Features.jsx'
import BenefitsList from './BenefitsList.jsx'

const programme = {
  name: 'CodeStart',
  durationWeeks: 8,
  startDate: '11 January 2027',
  feeFcfa: 50000,
  seats: 30,
}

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
      <Features />
      <BenefitsList
        programmeName={programme.name}
        durationWeeks={programme.durationWeeks}
      />
    </main>
  )
}

export default MainContent