// Calculated once when the page loads.
const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="bg-dark text-light py-4">
      <div className="container">
        <p className="mb-1">
          &copy; {currentYear} CodeStart. All rights reserved.
        </p>
        <a href="#home" className="link-light">
          Back to top
        </a>
      </div>
    </footer>
  )
}

export default Footer