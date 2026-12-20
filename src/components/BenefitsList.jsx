import SectionHeading from './SectionHeading.jsx'

function BenefitsList({ programmeName, durationWeeks }) {
  return (
    <section id="benefits" aria-labelledby="benefits-title">
      <SectionHeading
        id="benefits-title"
        title={`Why train with ${programmeName}?`}
      />
      <ul>
        <li>Hands-on projects in every lesson</li>
        <li>Small classes with a dedicated mentor</li>
        <li>{durationWeeks * 2} practical lab sessions</li>
        <li>Evening and weekend sessions for busy learners</li>
        <li>A certificate of completion and a portfolio website</li>
      </ul>
    </section>
  )
}

export default BenefitsList