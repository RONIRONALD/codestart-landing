import { useState } from 'react'

function SignupForm() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [submittedName, setSubmittedName] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedName = fullName.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName || !trimmedEmail) {
      setErrorMessage('Please enter both your full name and email address.')
      return
    }

    if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      setErrorMessage('Please enter a valid email address.')
      return
    }

    setErrorMessage('')
    setSubmittedName(trimmedName)
    setFullName('')
    setEmail('')
  }

  function handleReset() {
    setSubmittedName('')
    setErrorMessage('')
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

  return (
    <form
      onSubmit={handleSubmit}
      className="card border-0 shadow-sm"
      noValidate
    >
      <div className="card-body p-4">
        {errorMessage && (
          <div className="alert alert-danger" role="alert">
            {errorMessage}
          </div>
        )}

        <div className="mb-3">
          <label htmlFor="full-name" className="form-label fw-semibold">
            Full name
          </label>
          <input
            id="full-name"
            type="text"
            className="form-control"
            placeholder="e.g. Jean Paul"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email-address" className="form-label fw-semibold">
            Email address
          </label>
          <input
            id="email-address"
            type="email"
            className="form-control"
            placeholder="e.g. jean@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Reserve my seat
        </button>
      </div>
    </form>
  )
}

export default SignupForm