function Hero() {
  const programmeName = 'CodeStart'
  const durationWeeks = 8
  const startDate = '11 January 2027'
  const feeFcfa = 50000
  const seats = 30

  return (
    <section aria-labelledby="hero-title">
      <h1 id="hero-title">
        Start your web development journey with {programmeName}
      </h1>
      <p>
        {programmeName} is a beginner-friendly {durationWeeks}-week programme
        that teaches you to build real websites with HTML, CSS, JavaScript and
        React.
      </p>
      <p>
        Next cohort starts on <strong>{startDate}</strong>. Fee:{' '}
        {feeFcfa.toLocaleString('en-US')} FCFA.{' '}
        {seats > 10
          ? 'Seats are still available.'
          : 'Only a few seats remain!'}
      </p>
      <a href="#signup">Reserve my seat</a>
    </section>
  )
}

export default Hero