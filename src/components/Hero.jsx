function Hero({ name, durationWeeks, startDate, feeFcfa, seats }) {
  return (
    <section
      className="hero-section text-white py-5"
      aria-labelledby="hero-title"
    >
      <div className="container py-lg-5">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-12 col-lg-7 text-center text-lg-start">
            <p className="badge text-bg-warning fs-6 mb-3">
              New cohort starts {startDate}
            </p>
            <h1 id="hero-title" className="display-5 fw-bold">
              Start your web development journey with {name}
            </h1>
            <p className="lead mb-4">
              {name} is a beginner-friendly {durationWeeks}-week programme that
              teaches you to build real websites with HTML, CSS, JavaScript and
              React. No previous coding experience is required.
            </p>
            <div className="d-grid gap-3 d-sm-flex justify-content-sm-center justify-content-lg-start">
              <a href="#signup" className="btn btn-warning btn-lg px-4">
                Reserve my seat
              </a>
              <a href="#about" className="btn btn-outline-light btn-lg px-4">
                Learn more
              </a>
            </div>
          </div>
          <div className="col-12 col-md-8 col-lg-5 mx-auto">
            <div className="card shadow border-0">
              <div className="card-body p-4">
                <h2 className="h5 card-title mb-3">Programme at a glance</h2>
                <dl className="row mb-0">
                  <dt className="col-6 fw-normal text-body-secondary">
                    Duration
                  </dt>
                  <dd className="col-6 text-end fw-bold">
                    {durationWeeks} weeks
                  </dd>
                  <dt className="col-6 fw-normal text-body-secondary">
                    Start date
                  </dt>
                  <dd className="col-6 text-end fw-bold">{startDate}</dd>
                  <dt className="col-6 fw-normal text-body-secondary">Fee</dt>
                  <dd className="col-6 text-end fw-bold">
                    {feeFcfa.toLocaleString('en-US')} FCFA
                  </dd>
                  <dt className="col-6 fw-normal text-body-secondary">
                    Seats
                  </dt>
                  <dd className="col-6 text-end fw-bold mb-0">
                    {seats > 10 ? `${seats} available` : 'Almost full'}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero