function Hero({ name, durationWeeks, startDate, feeFcfa, seats }) {
  return (
    <section className="bg-light py-5" aria-labelledby="hero-title">
      <div className="container">
        <h1 id="hero-title" className="display-5 fw-bold">
          Start your web development journey with {name}
        </h1>
        <p className="lead">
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
        <a href="#signup" className="btn btn-primary btn-lg">
          Reserve my seat
        </a>
      </div>
    </section>
  )
}

export default Hero