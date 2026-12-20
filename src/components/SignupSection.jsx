function SignupSection() {
  return (
    <section
      id="signup"
      className="bg-light py-5"
      aria-labelledby="signup-title"
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <h2 id="signup-title" className="fw-bold text-center">
              Reserve your seat
            </h2>
            <p className="text-center text-body-secondary">
              Enter your name and email address to register your interest.
            </p>
            <div className="border rounded bg-white p-4 text-center text-body-secondary">
              The signup form will appear here.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SignupSection