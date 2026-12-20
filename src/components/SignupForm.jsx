import { useState } from 'react'

function validateFields(fullName, email) {
  const errors = {}
  const trimmedName = fullName.trim()
  const trimmedEmail = email.trim()

  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.'
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.'
  } else if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
    errors.email = 'Please enter a valid email address.'
  }

  return errors
}

function SignupForm() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [touched, setTouched] = useState({ fullName: false, email: false })
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [submittedName, setSubmittedName] = useState('')

  const errors = validateFields(fullName, email)

  function handleBlur(field) {
    setTouched((current) => ({ ...current, [field]: true }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitAttempted(true)

    if (Object.keys(errors).length > 0) {
      return
    }

    setSubmittedName(fullName.trim())
    setFullName('')
    setEmail('')
    setTouched({ fullName: false, email: false })
    setSubmitAttempted(false)
  }

  function handleReset() {
    setSubmittedName('')
    setTouched({ fullName: false, email: false })
    setSubmitAttempted(false)
  }

  if (submittedName) {
    return (
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4 text-center">
          <h3 className="h5 text-success fw-bold mb-2">Seat reserved!</h3>
          <p className="mb-3">
            Thank you, <strong>{submittedName}</strong>. We have registered
            your interest in CodeStart and will contact you soon.
          </p>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={handleReset}
          >
            Register another person
          </button>
        </div>
      </div>
    )
  }

  const showFullNameError =
    (touched.fullName || submitAttempted) && Boolean(errors.fullName)
  const showEmailError =
    (touched.email || submitAttempted) && Boolean(errors.email)

  return (
    <form
      onSubmit={handleSubmit}
      className="card border-0 shadow-sm"
      noValidate
    >
      <div className="card-body p-4">
        <div className="mb-3">
          <label htmlFor="full-name" className="form-label fw-semibold">
            Full name
          </label>
          <input
            id="full-name"
            type="text"
            className={`form-control ${showFullNameError ? 'is-invalid' : ''}`}
            placeholder="e.g. Jean Paul"
            value={fullName}
            aria-invalid={showFullNameError}
            aria-describedby={showFullNameError ? 'full-name-error' : undefined}
            onChange={(event) => setFullName(event.target.value)}
            onBlur={() => handleBlur('fullName')}
            required
          />
          {showFullNameError && (
            <div id="full-name-error" className="invalid-feedback">
              {errors.fullName}
            </div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="email-address" className="form-label fw-semibold">
            Email address
          </label>
          <input
            id="email-address"
            type="email"
            className={`form-control ${showEmailError ? 'is-invalid' : ''}`}
            placeholder="e.g. jean@example.com"
            value={email}
            aria-invalid={showEmailError}
            aria-describedby={showEmailError ? 'email-error' : undefined}
            onChange={(event) => setEmail(event.target.value)}
            onBlur={() => handleBlur('email')}
            required
          />
          {showEmailError && (
            <div id="email-error" className="invalid-feedback">
              {errors.email}
            </div>
          )}
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Reserve my seat
        </button>
      </div>
    </form>
  )
}

export default SignupForm