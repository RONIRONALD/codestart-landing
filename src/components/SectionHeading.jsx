function SectionHeading({ id, title, subtitle }) {
  return (
    <div className="text-center mb-4">
      <h2 id={id} className="fw-bold">
        {title}
      </h2>
      {subtitle && <p className="text-body-secondary mb-0">{subtitle}</p>}
    </div>
  )
}

export default SectionHeading