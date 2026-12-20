function BenefitsList() {
  const programmeName = 'CodeStart'
  const durationWeeks = 8

  return (
    <section id="benefits" aria-labelledby="benefits-title">
      <h2 id="benefits-title">Why train with {programmeName}?</h2>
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