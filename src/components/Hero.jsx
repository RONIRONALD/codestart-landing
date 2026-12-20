function Hero({ name, durationWeeks, startDate, feeFcfa, seats }) {
  return (
    <section aria-labelledby="hero-title">
      <h1 id="hero-title">Start your web development journey with {name}</h1>
      <p>
        {name} is a beginner-friendly {durationWeeks}-week programme that
        teaches you to build real websites with HTML, CSS, JavaScript and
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