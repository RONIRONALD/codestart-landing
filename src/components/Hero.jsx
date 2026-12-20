function Hero({ name, durationWeeks, startDate, feeFcfa, seats }) {
  return (
    <section className="bg-light py-5" aria-labelledby="hero-title">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-7 text-center text-lg-start">
            <h1 id="hero-title" className="display-5 fw-bold">
              Start your web development journey with {name}
            </h1>
            <p className="lead">
              {name} is a beginner-friendly {durationWeeks}-week programme that
              teaches you to build real websites with HTML, CSS, JavaScript and
              React.
            </p>
            <a href="#signup" className="btn btn-primary btn-lg">
              Reserve my seat
            </a>
          </div>
          <div className="col-12 col-md-8 col-lg-5 mx-auto">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h2 className="h5 card-title">Next cohort</h2>
                <p className="mb-1">
                  Starts: <strong>{startDate}</strong>
                </p>
                <p className="mb-1">
                  Fee:{' '}
                  <strong>{feeFcfa.toLocaleString('en-US')} FCFA</strong>
                </p>
                <p className="mb-0">
                  {seats > 10
                    ? 'Seats are still available.'
                    : 'Only a few seats remain!'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero