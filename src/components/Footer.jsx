// Calculated once when the page loads.
const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer>
      <p>&copy; {currentYear} CodeStart. All rights reserved.</p>
    </footer>
  )
}

export default Footer