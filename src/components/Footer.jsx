// Calculated once when the page loads.
const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="bg-dark text-light py-4">
      <div className="container">
        <div className="row gy-2 align-items-center">
          <div className="col-12 col-md-8 text-center text-md-start">
            <p className="mb-0">
              &copy; {currentYear} CodeStart. All rights reserved.
              <span className="d-none d-md-inline">
                {' '}
                Built by Level 3 Software Engineering students.
              </span>
            </p>
          </div>
          <div className="col-12 col-md-4 text-center text-md-end">
            <a href="#home" className="link-light">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer