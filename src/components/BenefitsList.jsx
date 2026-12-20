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
        <ul className="row row-cols-1 row-cols-md-2 g-3 list-unstyled mb-0">
          {items.map((benefit) => (
            <li className="col" key={benefit.id}>
              <div className="h-100 bg-white border rounded p-3">
                <span
                  className="text-success fw-bold me-2"
                  aria-hidden="true"
                >
                  ✓
                </span>
                {benefit.text}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default BenefitsList