import SectionHeading from './SectionHeading.jsx'

function BenefitsList({ programmeName, items }) {
  return (
    <section
      id="benefits"
      className="bg-light py-5"
      aria-labelledby="benefits-title"
    >
      <div className="container">
        <SectionHeading
          id="benefits-title"
          title={`Why train with ${programmeName}?`}
        />
        <ul className="list-group">
          {items.map((benefit) => (
            <li className="list-group-item" key={benefit.id}>
              <span
                className="text-success fw-bold me-2"
                aria-hidden="true"
              >
                ✓
              </span>
              {benefit.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default BenefitsList